/**
 * Endpoint `/__app-env` só de desenvolvimento: o env do cliente que o servidor Vite
 * em execução resolveu, em JSON.
 *
 * `scripts/check-auth-invariant.mjs` o lê para comparar o `VITE_AUTH_ENABLED` do
 * servidor de desenvolvimento ao vivo com o valor que o próximo build vai resolver. A
 * config é carregada mesmo quando o Vite é iniciado fora de `scripts/with-app-env.mjs`
 * — o caso que essa checagem existe para pegar. São os mesmos valores que o Vite embute
 * no bundle do cliente, e `apply: "serve"` mantém a rota fora dos apps
 * publicados.
 */
export const APP_ENV_ROUTE = "/__app-env";

export function appEnvPlugin() {
  return {
    name: "app-builder:app-env",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathOnly = (req.url ?? "").split("?", 1)[0];
        if (pathOnly !== APP_ENV_ROUTE || (req.method ?? "GET").toUpperCase() !== "GET") {
          next();
          return;
        }
        const body = Buffer.from(JSON.stringify(server.config.env), "utf8");
        res.statusCode = 200;
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.setHeader("cache-control", "no-cache");
        res.setHeader("content-length", String(body.byteLength));
        res.end(body);
      });
    },
  };
}
