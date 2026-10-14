import { pendingMigrations } from "../../scripts/migration-plan.mjs";

/** Qual backend de banco está ativo. */
export type DbSource = "neon" | "pglite";

// Um DATABASE_URL vazio/só com espaço (erro fácil nas UIs de deploy) precisa significar
// "ausente" — senão produção rodaria em silêncio no fallback do PGLite.
const rawDatabaseUrl =
  typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
const databaseUrl =
  rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : undefined;

/**
 * Backend ativo: Neon de verdade quando `DATABASE_URL` está definido (sandbox
 * implantado / configurado); senão, um **PGLite** local embutido (Postgres compilado para WASM) para
 * o app ter um banco funcionando mesmo sem nada configurado — inclusive o preview
 * ao vivo. Troque para o Neon depois só definindo `DATABASE_URL`; sem mudar código.
 */
export const dbSource: DbSource = databaseUrl ? "neon" : "pglite";

/**
 * Superfície SQL mínima compartilhada, satisfeita tanto pelo Neon quanto pelo PGLite. Tanto o
 * tagged template quanto a forma `.query()` resolvem para um array de objetos de linha:
 *
 *   const sql = await getSql();
 *   const rows = await sql`select * from todos where id = ${id}`; // parametrizado
 *   const rows2 = await sql.query("select * from todos where id = $1", [id]);
 */
export interface Sql {
  <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]>;
  query<T = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ): Promise<T[]>;
}

/**
 * O estado de init vive no globalThis como promises: o HMR de dev cria novas instâncias
 * deste módulo, e duas instâncias disputando estado no nível do módulo abririam um segundo
 * pool ou rodariam duas passagens concorrentes de migração do PGLite (cujo insert
 * duplicado em `_migrations` rejeita — e ficaria memoizado, envenenando todo
 * `getSql()` seguinte). Um init que falha limpa o próprio slot para a próxima chamada tentar de novo.
 */
const globalRef = globalThis as typeof globalThis & {
  __pgSqlPromise__?: Promise<Sql>;
  __pgliteInstance__?: Promise<import("@electric-sql/pglite").PGlite>;
  __pgliteMigrateChain__?: Promise<void>;
};

/**
 * Paridade de tipo do resultado: o Postgres manda todo valor como texto mais um OID de tipo — o
 * valor em JS é escolha de interpretação do DRIVER, e pg e PGLite discordam (pg:
 * int8 -> string, date -> Date à meia-noite local; PGLite: int8 -> BigInt, que
 * JSON.stringify rejeita, date -> Date em UTC). Normaliza os dois para o preview e
 * a produção devolverem formatos idênticos e seguros para JSON:
 *   int8/bigint (incl. count(*)) -> number (acima de 2^53 perde precisão — faça cast
 *                                   `::text` se um dia precisar de inteiros enormes)
 *   date                         -> string 'YYYY-MM-DD'
 *   interval                     -> texto de interval do Postgres
 * numeric já volta como string nos dois (precisão arbitrária).
 */
const OID_INT8 = 20;
const OID_DATE = 1082;
const OID_INTERVAL = 1186;
const identity = (v: string) => v;

type Run = <T>(text: string, params: unknown[]) => Promise<T[]>;

/** Envolve um executor de query na superfície `Sql` de tagged template + `.query()`. */
function toSql(run: Run): Sql {
  const sql = (async <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]> => {
    // Remonta com placeholders $1, $2, … para os valores continuarem parametrizados.
    let text = strings[0];
    for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
    return run<T>(text, values);
  }) as unknown as Sql;
  sql.query = <T = Record<string, unknown>>(text: string, params: unknown[] = []) =>
    run<T>(text, params);
  return sql;
}

function createNeonSql(): Promise<Sql> {
  globalRef.__pgSqlPromise__ ??= (async () => {
    // Driver Postgres comum: node-postgres (`pg`) — funciona direto com o endpoint
    // em pool do Neon. Um pool por processo; instâncias serverless quentes reutilizam.
    const { Pool, types } = await import("pg");
    types.setTypeParser(OID_INT8, Number);
    types.setTypeParser(OID_DATE, identity);
    types.setTypeParser(OID_INTERVAL, identity);
    const pool = new Pool({ connectionString: databaseUrl });
    return toSql(async <T>(text: string, params: unknown[]) => {
      const res = await pool.query(text, params);
      return res.rows as T[];
    });
  })().catch((err) => {
    globalRef.__pgSqlPromise__ = undefined;
    throw err;
  });
  return globalRef.__pgSqlPromise__;
}

async function createPgliteSql(): Promise<Sql> {
  // Postgres embutido, importado sob demanda para nunca carregar no caminho do Neon.
  // Uma instância em memória por processo, compartilhada entre instâncias de módulo do HMR, então
  // os dados sobrevivem a edições de código (zeram ao reiniciar o servidor de dev).
  globalRef.__pgliteInstance__ ??= (async () => {
    const { PGlite } = await import("@electric-sql/pglite");
    const pg = new PGlite({
      parsers: {
        [OID_INT8]: Number,
        [OID_DATE]: identity,
        [OID_INTERVAL]: identity,
      },
    });
    await pg.waitReady;
    await pg.exec(
      "create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    return pg;
  })().catch((err) => {
    globalRef.__pgliteInstance__ = undefined;
    throw err;
  });
  const pg = await globalRef.__pgliteInstance__;

  // Aplica migrations/ (a única fonte de schema) para o preview bater com produção.
  // O SQL é embutido pelo bundler via import.meta.glob (sem fs em runtime); os arquivos
  // aplicados ficam em _migrations. O glob não desce diretórios, então o schema
  // opcional de auth em migrations/auth/ fica de fora. Roda uma vez por instância de módulo
  // — então um reload de HMR depois de adicionar um arquivo de migração aplica na hora — com
  // as passagens serializadas numa cadeia global para chamadas concorrentes nunca
  // aplicarem em dobro.
  const migrate = async (): Promise<void> => {
    const migrations = import.meta.glob("/migrations/*.sql", {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>;
    const doneRows = await pg.query<{ name: string }>(
      "select name from _migrations",
    );
    const done = doneRows.rows.map((r) => r.name);
    for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) {
      // Aplica + registra de forma atômica (paridade com scripts/migrate.mjs) para um
      // comando que falhe não deixar um arquivo pela metade e sem rastreio.
      await pg.transaction(async (tx) => {
        await tx.exec(migrations[path]);
        await tx.query("insert into _migrations (name) values ($1)", [name]);
      });
    }
  };
  const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve())
    .catch(() => undefined) // uma passagem anterior que falhou não pode travar a cadeia
    .then(migrate);
  globalRef.__pgliteMigrateChain__ = pass;
  await pass;

  return toSql(async <T>(text: string, params: unknown[]) => {
    const result = await pg.query<T>(text, params);
    return result.rows;
  });
}

let sqlPromise: Promise<Sql> | null = null;

async function createSql(): Promise<Sql> {
  if (typeof window !== "undefined") {
    throw new Error(
      "@/lib/db is server-only — call getSql() from a createServerFn handler " +
        "or a server route loader, never from client code.",
    );
  }
  return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}

/**
 * Obtém o cliente SQL compartilhado, **somente servidor**. Neon quando `DATABASE_URL` está definido,
 * senão o fallback local do PGLite. Em cache — seguro chamar a cada requisição.
 *
 * O schema vem de `migrations/*.sql`, aplicado automaticamente antes da primeira query nos
 * dois backends — defina as tabelas lá, nunca direto nas server functions.
 */
export function getSql(): Promise<Sql> {
  sqlPromise ??= createSql().catch((err) => {
    sqlPromise = null; // não memorize falhas — deixe a próxima chamada tentar de novo
    throw err;
  });
  return sqlPromise;
}

/**
 * A instância compartilhada do PGLite (só no preview), com `migrations/*.sql` já aplicado.
 * Permite ao Better Auth persistir no MESMO banco embutido dos dados do app no preview (via um
 * dialeto Kysely). Lança quando `DATABASE_URL` está definido (esse caminho usa o Neon).
 */
export async function getPglite(): Promise<import("@electric-sql/pglite").PGlite> {
  if (dbSource !== "pglite") {
    throw new Error("getPglite() is only available on the PGLite fallback (no DATABASE_URL)");
  }
  await getSql();
  const pg = await globalRef.__pgliteInstance__;
  if (!pg) throw new Error("PGLite instance failed to initialize");
  return pg;
}

/**
 * Termina o bootstrap do banco antes de o servidor atender tráfego.
 *
 * - **PGLite** (preview / sem `DATABASE_URL`): abre o banco em memória e aplica
 *   `migrations/*.sql`. Idempotente — chamadas concorrentes compartilham uma promise.
 * - **Neon**: não faz nada (o pool é criado sob demanda na primeira query).
 *
 * O `configureServer` do Vite espera isto na subida do dev; imports de produção deste
 * módulo disparam na hora (veja o final do arquivo).
 */
export function ensureDbReady(): Promise<void> {
  if (dbSource !== "pglite") return Promise.resolve();
  return getSql().then(() => undefined);
}

// Início imediato só no servidor: dispara o bootstrap do PGLite assim que este módulo carrega no
// Node. Bundles de cliente nunca passam por aqui (`getSql` lança no navegador).
const globalBoot = globalThis as typeof globalThis & {
  __pgBootstrapPromise__?: Promise<void>;
};
if (typeof window === "undefined" && dbSource === "pglite") {
  globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
    globalBoot.__pgBootstrapPromise__ = undefined;
    console.error("[db] PGLite bootstrap failed:", err);
    throw err;
  });
}
