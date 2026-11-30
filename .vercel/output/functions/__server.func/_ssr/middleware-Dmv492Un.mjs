import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/middleware-Dmv492Un.js
/**
* Middleware de auth para server functions — a forma padrão de obter o id do
* usuário verificado de quem chama. Quando publicado, o cookie de sessão é
* same-origin e vai junto automaticamente. No preview ao vivo o cliente também
* encaminha o bearer token (cookies particionados) pelo hook `.client` abaixo —
* os pontos de chamada não passam ele por conta própria.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Deslogado com auth ligada (preview ao vivo incluso) -> lança `UnauthorizedError`
* (veja `verify.server.ts`). Com auth desligada (`VITE_AUTH_ENABLED=false`, o
* padrão enviado) resolve o usuário de desenvolvimento compartilhado — mas lança
* em vez disso quando um `DATABASE_URL` também está definido, então um app sem
* login não deve usar isto. No caminho com auth ligada, use em toda server
* function que toca dados por usuário e restrinja toda query por `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-CvMF4Sjp.mjs").then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-DDoM1mZI.mjs");
	const { requireUserId } = await import("./verify.server-VIgzoTe3.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
//#endregion
export { authMiddleware as t };
