/**
 * Verificações de alvo compartilhadas pelos scripts de captura do Playwright.
 *
 * Ambos executam o Chromium com `--no-sandbox` como root e recebem a URL e o caminho de
 * saída de argv; sem checagem, eles renderizam `file:///root/.grok/auth.json`
 * num PNG que o agente consegue ler, e gravam em qualquer lugar.
 */
import { resolve, sep } from "node:path";

const LOOPBACK_HOSTNAMES = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);

/** Somente loopback http/https; senão, sai com 1. `BROWSER_ALLOW_EXTERNAL_HOST=1` desativa a restrição. */
export function checkedUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    fail(`not a valid URL: ${url}`);
  }
  // Descarta file:, data:, chrome:, view-source:.
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    fail(`only http/https URLs are allowed, got ${parsed.protocol} in ${url}`);
  }
  if (!LOOPBACK_HOSTNAMES.has(parsed.hostname) && process.env.BROWSER_ALLOW_EXTERNAL_HOST !== "1") {
    fail(
      `${parsed.hostname} is not a loopback host; these scripts screenshot the ` +
        `local dev server. Set BROWSER_ALLOW_EXTERNAL_HOST=1 to override.`,
    );
  }
  return url;
}

/** `target` absoluto se estiver estritamente dentro de `allowedDirs`; senão, sai com 1. */
export function checkedOutputPath(target, allowedDirs, label = "screenshot") {
  // Resolve primeiro para que `..` não escape da checagem de prefixo.
  const abs = resolve(target);
  const allowed = allowedDirs.some((dir) => abs.startsWith(dir.endsWith(sep) ? dir : dir + sep));
  if (!allowed) {
    fail(`${label} path must be under ${allowedDirs.join(" or ")}, got ${abs}`);
  }
  return abs;
}

function fail(message) {
  console.error(JSON.stringify({ ok: false, error: message }, null, 2));
  process.exit(1);
}
