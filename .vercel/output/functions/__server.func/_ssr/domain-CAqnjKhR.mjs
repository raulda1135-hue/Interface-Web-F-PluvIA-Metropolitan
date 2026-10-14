import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/domain-CAqnjKhR.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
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
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-1vAx-gM_.mjs").then((n) => n.n).then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { requireUserId } = await import("./verify.server-DThAD_NH.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var ADMIN_EMAIL = "raul.santiago.pinheiro00@aluno.ifce.edu.br";
var ROLE_LABEL = {
	comum: "Comum",
	pesquisador: "Pesquisador",
	administrador: "Administrador"
};
var REGION_OPTIONS = [
	"Região Metropolitana de Fortaleza (RMF)",
	"Fortaleza",
	"Maracanaú",
	"Caucaia",
	"Eusébio",
	"Pacatuba",
	"Aquiraz",
	"Maranguape",
	"Horizonte",
	"São Gonçalo do Amarante"
];
var LANGUAGE_OPTIONS = ["Português (Brasil)", "English"];
var FREQUENCY_OPTIONS = [
	"Imediata",
	"A cada hora",
	"Resumo diário"
];
var PERSONAL_DOMAINS = /* @__PURE__ */ new Set([
	"gmail.com",
	"googlemail.com",
	"hotmail.com",
	"outlook.com",
	"outlook.com.br",
	"live.com",
	"msn.com",
	"yahoo.com",
	"yahoo.com.br",
	"ymail.com",
	"icloud.com",
	"me.com",
	"mac.com",
	"proton.me",
	"protonmail.com",
	"pm.me",
	"uol.com.br",
	"bol.com.br",
	"terra.com.br",
	"ig.com.br",
	"globo.com",
	"r7.com",
	"aol.com",
	"gmx.com",
	"email.com",
	"zipmail.com.br"
]);
var NAMED_INSTITUTIONS = {
	"ifce.edu.br": "IFCE - Campus Maracanaú",
	"ufc.br": "UFC - Campus Fortaleza",
	"funceme.br": "FUNCEME",
	"inpe.br": "INPE",
	"defesa.gov.br": "Defesa Civil - CE",
	"sema.ce.gov.br": "SEMA - CE",
	"ce.gov.br": "Governo do Estado do Ceará",
	"inmet.gov.br": "INMET",
	"cemaden.gov.br": "CEMADEN"
};
var INSTITUTIONAL_SUFFIXES = [
	".edu.br",
	".edu",
	".gov.br",
	".gov",
	".mil.br",
	".mil",
	".jus.br",
	".ac.br",
	".def.br"
];
function namedInstitution(domain) {
	const parts = domain.split(".");
	for (let i = 0; i < parts.length - 1; i += 1) {
		const named = NAMED_INSTITUTIONS[parts.slice(i).join(".")];
		if (named) return named;
	}
	return NAMED_INSTITUTIONS[domain] ?? null;
}
function isInstitutional(domain) {
	if (namedInstitution(domain)) return true;
	return INSTITUTIONAL_SUFFIXES.some((suffix) => domain.endsWith(suffix));
}
function fallbackInstitution(domain) {
	const skip = /* @__PURE__ */ new Set([
		"edu",
		"gov",
		"mil",
		"jus",
		"ac",
		"br",
		"com",
		"org",
		"aluno",
		"www",
		"id"
	]);
	return (domain.split(".").find((part) => !skip.has(part) && part.length > 1) ?? domain).toUpperCase();
}
function classifyEmail(email) {
	const normalized = email.trim().toLowerCase();
	if (normalized === "raul.santiago.pinheiro00@aluno.ifce.edu.br") return {
		role: "administrador",
		institution: "IFCE - Campus Maracanaú"
	};
	const domain = normalized.split("@")[1] ?? "";
	if (!domain || PERSONAL_DOMAINS.has(domain) || !isInstitutional(domain)) return {
		role: "comum",
		institution: "Conta pessoal"
	};
	return {
		role: "pesquisador",
		institution: namedInstitution(domain) ?? fallbackInstitution(domain)
	};
}
function destinationFor(role) {
	return role === "administrador" ? "/usuarios" : "/mapa";
}
function safeImage(url) {
	if (!url) return null;
	try {
		const parsed = new URL(url);
		if (parsed.protocol !== "https:") return null;
		return parsed.toString();
	} catch {
		return null;
	}
}
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "U";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}
function formatWhen(iso, withTime) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("pt-BR", {
		timeZone: "America/Fortaleza",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		...withTime ? {
			hour: "2-digit",
			minute: "2-digit"
		} : {}
	}).format(date);
}
var HOURLY = [
	{
		hour: "00h",
		mm: 18
	},
	{
		hour: "02h",
		mm: 14
	},
	{
		hour: "04h",
		mm: 22
	},
	{
		hour: "06h",
		mm: 28
	},
	{
		hour: "08h",
		mm: 36
	},
	{
		hour: "10h",
		mm: 48
	},
	{
		hour: "12h",
		mm: 70
	},
	{
		hour: "14h",
		mm: 92
	},
	{
		hour: "16h",
		mm: 110
	},
	{
		hour: "18h",
		mm: 74
	},
	{
		hour: "20h",
		mm: 48
	},
	{
		hour: "22h",
		mm: 36
	},
	{
		hour: "24h",
		mm: 42
	}
];
var FORECAST = [
	{
		hour: "15h",
		mm: 60,
		level: "Alto"
	},
	{
		hour: "16h",
		mm: 45,
		level: "Médio"
	},
	{
		hour: "17h",
		mm: 20,
		level: "Baixo"
	},
	{
		hour: "18h",
		mm: 10,
		level: "Baixo"
	}
];
var REGION_RISK = [
	{
		name: "Fortaleza",
		level: "Alto",
		pct: 92
	},
	{
		name: "Maracanaú",
		level: "Médio",
		pct: 70
	},
	{
		name: "Caucaia",
		level: "Médio",
		pct: 64
	},
	{
		name: "Eusébio",
		level: "Baixo",
		pct: 38
	},
	{
		name: "Pacatuba",
		level: "Baixo",
		pct: 32
	}
];
var ALERTS = [
	{
		id: "rmf-alto",
		title: "Risco alto de inundação",
		area: "Fortaleza (RMF)",
		level: "Alto",
		detail: "Chuva intensa prevista para a RMF nas próximas horas."
	},
	{
		id: "maracanau",
		title: "Acúmulo em áreas baixas",
		area: "Maracanaú",
		level: "Médio",
		detail: "Atenção a alagamentos pontuais nas próximas horas."
	},
	{
		id: "caucaia",
		title: "Monitoramento de drenagem",
		area: "Caucaia",
		level: "Baixo",
		detail: "Tendência de redução após o pico da tarde."
	}
];
var MARKERS = [
	{
		id: "fortaleza",
		name: "Fortaleza",
		kind: "alerta",
		left: "57%",
		top: "46%"
	},
	{
		id: "mucuripe",
		name: "Mucuripe",
		kind: "alerta",
		left: "64%",
		top: "38%"
	},
	{
		id: "aldeota",
		name: "Aldeota",
		kind: "atencao",
		left: "52%",
		top: "40%"
	},
	{
		id: "caucaia",
		name: "Caucaia",
		kind: "monitor",
		left: "22%",
		top: "44%"
	},
	{
		id: "maracanau",
		name: "Maracanaú",
		kind: "atencao",
		left: "36%",
		top: "70%"
	},
	{
		id: "eusebio",
		name: "Eusébio",
		kind: "monitor",
		left: "66%",
		top: "64%"
	},
	{
		id: "pacatuba",
		name: "Pacatuba",
		kind: "monitor",
		left: "46%",
		top: "80%"
	}
];
var CURRENT = {
	place: "Fortaleza, CE",
	temp: "27°C",
	rain: "42 mm/h",
	risk: "Alto",
	region: "Fortaleza (RMF)",
	status: "Sistema Operacional"
};
//#endregion
export { safeImage as _, FREQUENCY_OPTIONS as a, MARKERS as c, ROLE_LABEL as d, authMiddleware as f, initials as g, formatWhen as h, FORECAST as i, REGION_OPTIONS as l, destinationFor as m, ALERTS as n, HOURLY as o, classifyEmail as p, CURRENT as r, LANGUAGE_OPTIONS as s, ADMIN_EMAIL as t, REGION_RISK as u };
