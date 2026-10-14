#!/usr/bin/env node
/**
 * Falha alto quando o servidor de desenvolvimento em execução e o próximo build discordam sobre
 * `VITE_AUTH_ENABLED`.
 *
 * `npm run dev`, `npm run build` e `npm run preview` recebem a flag de
 * `scripts/with-app-env.mjs`, então concordam por construção — mas um servidor de
 * desenvolvimento iniciado fora do npm (`npx vite dev`) não, e o resultado é o login
 * visível no preview ao vivo e ausente da saída do build, ou o contrário.
 *
 * Os dois lados comparados:
 *  - **dev**: o que o servidor em execução resolveu, lido do endpoint `/__app-env`
 *    que o `appEnvPlugin` só de desenvolvimento do template serve.
 *  - **build**: o que o invólucro entrega a `vite build` / `vite preview`.
 *
 * O bundle compilado não é lido: o Vite embute a flag e o minificador elimina
 * `"false" !== "false"`, então o JS do cliente compilado não carrega marcador para
 * comparar, a menos que o app seja feito para emitir um.
 *
 * `scripts/browser-smoke.mjs` roda a comparação em toda execução; rode-o
 * sozinho contra um servidor de desenvolvimento ao vivo com `npm run check:auth` (saída 0 concorda,
 * 1 divergiu, 2 não pôde observar). Quem compara a flag deve usar
 * `compareAuthInvariant()` em vez de rederivá-la.
 */
import { APP_ENV_ROUTE } from "./app-env-plugin.mjs";
import { isMainModule, mergeAppEnv, projectRoot, readAppEnv } from "./with-app-env.mjs";

const DEFAULT_DEV_URL = "http://127.0.0.1:8080";

/** O predicado que `src/lib/auth/{client,server}.ts` aplica à flag. */
export function authEnabledFromEnvValue(value) {
  return value !== "false";
}

/**
 * Compara os dois valores resolvidos. `null` significa "não pôde observar" — reportado
 * como indeterminado, e não como concordância.
 */
export function compareAuthInvariant({ devAuthEnabled, buildAuthEnabled }) {
  const label = (value) => (value ? "on" : "off");
  if (devAuthEnabled === null || devAuthEnabled === undefined) {
    return {
      status: "indeterminate",
      message: "[auth-invariant] could not read the dev server's resolved VITE_AUTH_ENABLED",
    };
  }
  if (devAuthEnabled === buildAuthEnabled) {
    return {
      status: "ok",
      message: `[auth-invariant] dev and build agree: sign-in ${label(devAuthEnabled)}`,
    };
  }
  return {
    status: "diverged",
    message:
      `[auth-invariant] dev server has sign-in ${label(devAuthEnabled)} but the next ` +
      `build has it ${label(buildAuthEnabled)}. Start the app with \`npm run dev\` — ` +
      "invoking vite directly skips scripts/with-app-env.mjs, so the dev server and " +
      "the built output resolve .grok/app-env.json differently.",
  };
}

/**
 * Pergunta ao servidor de desenvolvimento qual env ele resolveu. Qualquer coisa que não seja um objeto JSON de
 * `/__app-env` (sem servidor, um preview da saída do build, uma área de trabalho mais antiga sem
 * o plugin) é "não pôde observar".
 */
export async function probeDevAuthEnabled(devUrl, fetchImpl = fetch) {
  let env;
  try {
    const response = await fetchImpl(new URL(APP_ENV_ROUTE, devUrl).href);
    if (!response.ok) return null;
    env = JSON.parse(await response.text());
  } catch {
    return null;
  }
  if (env === null || typeof env !== "object") return null;
  return authEnabledFromEnvValue(env.VITE_AUTH_ENABLED);
}

/** Os avisos do veredito do teste de fumaça para uma comparação: somente uma divergência real. */
export function authInvariantWarnings(result) {
  return result.status === "diverged" ? [result.message] : [];
}

/** O que `vite build` / `vite preview` vão resolver, pelo mesmo invólucro. */
export function buildAuthEnabled(root = projectRoot(), processEnv = process.env) {
  const env = mergeAppEnv(readAppEnv(root), processEnv);
  return authEnabledFromEnvValue(env.VITE_AUTH_ENABLED);
}

async function main(argv) {
  const devUrlFlag = argv.indexOf("--dev-url");
  const devUrl = devUrlFlag === -1 ? DEFAULT_DEV_URL : argv[devUrlFlag + 1];
  const result = compareAuthInvariant({
    devAuthEnabled: await probeDevAuthEnabled(devUrl),
    buildAuthEnabled: buildAuthEnabled(),
  });
  if (result.status === "ok") {
    console.log(result.message);
    process.exit(0);
  }
  console.error(result.message);
  process.exit(result.status === "diverged" ? 1 : 2);
}

if (isMainModule(import.meta.url)) {
  await main(process.argv.slice(2));
}
