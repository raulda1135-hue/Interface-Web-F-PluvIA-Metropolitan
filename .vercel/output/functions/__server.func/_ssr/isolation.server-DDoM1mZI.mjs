import { o as getRequest } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/isolation.server-DDoM1mZI.js
/**
* Isolamento de irmãos via Fetch-Metadata — **somente servidor** (sufixo `.server.ts`).
*
* PRECISA manter o sufixo `.server`: este arquivo importa
* `@tanstack/react-start/server` (`getRequest` → `AsyncLocalStorage` do Node).
* Se for importado de um módulo dual cliente/servidor com um nome que não seja
* `.server`, o Vite manda ele para o navegador e o app morre com:
* `AsyncLocalStorage is not a constructor`.
*
* Apps publicados em `*.grok.me` são "same-site" entre si, mas MUTUAMENTE NÃO
* CONFIÁVEIS, e um cookie de sessão `SameSite=Lax` É enviado em subrequisições
* same-site — então, sem isto, um irmão malicioso poderia fazer uma requisição
* COM SCRIPT (fetch/XHR/form-POST) às server functions deste app e usar o cookie
* de sessão deste app.
*
* Só permitimos: requisições same-origin (o próprio cliente deste app),
* requisições que não vêm de navegador (SSR / servidor para servidor, que não
* enviam `Sec-Fetch-Site`) e navegações GET de nível superior (como chegam o
* callback OAuth e os carregamentos normais de página). Toda requisição
* cross-site / same-site *com script* é rejeitada. Junto com cookies `__Host-`
* e `trustedOrigins` do Better Auth, isto fecha a superfície de ataque entre
* tenants irmãos. Aplicado no ponto de estrangulamento `authMiddleware`
* (veja `middleware.ts`).
*/
var CrossSiteRequestError = class extends Error {
	status = 403;
	constructor() {
		super("Forbidden: cross-site request blocked");
		this.name = "CrossSiteRequestError";
	}
};
/** Lança `CrossSiteRequestError` para uma requisição cross-site/irmã com script. */
function assertSameSiteRequest() {
	const request = getRequest();
	if (!request) return;
	const h = request.headers;
	const site = h.get("sec-fetch-site");
	if (!site || site === "same-origin" || site === "none") return;
	const dest = h.get("sec-fetch-dest");
	if (h.get("sec-fetch-mode") === "navigate" && request.method === "GET" && dest !== "object" && dest !== "embed") return;
	throw new CrossSiteRequestError();
}
//#endregion
export { assertSameSiteRequest };
