#!/usr/bin/env node
/**
 * Entrega um arquivo preparado a um caminho que outro agente lê, num único passo.
 *
 *   node scripts/write-atomic.mjs /workspace/.grok/og.jpg.tmp public/og.jpg
 *
 * A tarefa de ativos de marca grava public/og.jpg e src/lib/og/site.json enquanto o
 * pai pode estar no meio de `npm run build`, então uma escrita no lugar pode ser lida
 * pela metade. rename(2) é atômico dentro de um sistema de arquivos: quem lê vê os
 * bytes antigos ou os novos. /workspace é um só sistema de arquivos, então um arquivo
 * preparado vindo de outro lugar (/tmp é uma montagem separada) é recusado em vez de copiado:
 * copiar teria de gravar o temporário no diretório do destino, que é a
 * única coisa que um caminho preparado não pode fazer.
 */
import { existsSync, mkdirSync, renameSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function parseWriteAtomicArgs(argv) {
  const [staged, target, ...rest] = argv;
  if (!staged || !target) {
    return { error: "usage: node scripts/write-atomic.mjs <staged-file> <target>" };
  }
  if (rest.length > 0) return { error: `unexpected argument: ${rest[0]}` };
  return { staged, target };
}

function isInside(dir, file) {
  const rel = relative(dir, file);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}

/**
 * Por que um caminho preparado pode ser recusado: `vite build` copia public/ literalmente no
 * app publicado, então um temporário que caia ali vai junto (e uma execução interrompida
 * o deixa para trás).
 */
export function stagingError({ staged, target, publicDir }) {
  if (staged === target) return `staged file and target are the same path: ${target}`;
  if (isInside(publicDir, staged)) {
    return `stage outside ${publicDir} (vite build ships that directory verbatim): ${staged}`;
  }
  return null;
}

/**
 * Move `staged` para `target`, deixando `target` intocado se algo falhar.
 * `rename` é injetável porque EXDEV — a recusa em que se apoia o contrato de "preparar em
 * /workspace/.grok/" — não pode ser provocada de forma portátil.
 */
export function handOver(staged, target, { rename = renameSync } = {}) {
  if (!existsSync(staged)) {
    throw Object.assign(new Error(`staged file is missing: ${staged}`), { code: "ENOENT" });
  }
  mkdirSync(dirname(target), { recursive: true });
  try {
    rename(staged, target);
  } catch (err) {
    if (err?.code === "EXDEV") {
      throw new Error(
        `${staged} is on another filesystem than ${target}, so the hand-over cannot be a `
          + "rename — stage under /workspace/.grok/ instead",
      );
    }
    throw err;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = parseWriteAtomicArgs(process.argv.slice(2));
  if (args.error) {
    console.error(`[write-atomic] ${args.error}`);
    process.exit(1);
  }
  // Caminhos relativos seguem a raiz deste script, não o cwd de quem chama: a passagem
  // de marca roda de onde o subshell a deixou, e a recusa de public/
  // abaixo é definida contra essa mesma raiz.
  const staged = resolve(ROOT, args.staged);
  const target = resolve(ROOT, args.target);
  const problem = stagingError({ staged, target, publicDir: join(ROOT, "public") });
  if (problem) {
    console.error(`[write-atomic] ${problem}`);
    process.exit(1);
  }
  try {
    handOver(staged, target);
  } catch (err) {
    console.error(`[write-atomic] ${staged} → ${target} failed: ${err?.message || err}`);
    process.exit(1);
  }
  console.log(`[write-atomic] wrote ${target}`);
}
