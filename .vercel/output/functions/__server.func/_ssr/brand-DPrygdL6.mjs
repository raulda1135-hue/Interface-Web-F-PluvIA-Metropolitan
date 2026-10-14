import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authClient } from "./client-1vAx-gM_.mjs";
import { d as ROLE_LABEL, f as authMiddleware, g as initials } from "./domain-CAqnjKhR.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-DPrygdL6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function text(value, max) {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}
var resolveEntry = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1668abb8305b2ea1f7dcf38da3d6e391f80900266f7632503a7f69d87fc5745f"));
var acceptConsent = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("b7a5429b450126a4798a6784f7c0ebeeab562bf7fdedbcc8f7966120a6b39248"));
var getMyProfile = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("069c3d09cb2f13bad2c228cac91417d3e3beca8d2800bf433e2ccce53e3c5594"));
var updateMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Dados inválidos");
	return input;
}).handler(createSsrRpc("54ce931d1ae8d5236e4f7d3be8fad2d6ca76d3da32a08903773fa5b742434257"));
var refreshPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("dad1bde3671f0a3d23cea84b7447fe49064d5a539116d68e8cdc4052d7c63d4a"));
var ROLES = /* @__PURE__ */ new Set([
	"comum",
	"pesquisador",
	"administrador"
]);
var listUsers = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const role = raw.role && (raw.role === "todos" || ROLES.has(raw.role)) ? raw.role : "todos";
	const status = raw.status === "ativo" || raw.status === "inativo" || raw.status === "todos" ? raw.status : "todos";
	const page = Number.isFinite(raw.page) ? Math.max(1, Math.floor(Number(raw.page))) : 1;
	return {
		q: text(raw.q, 80),
		role,
		status,
		page
	};
}).handler(createSsrRpc("21d98249cd97d149c72f0ce3b5c6332fef15c209a63c8ff4909ce24d1fca0d34"));
var createUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const email = text(raw.email, 160).toLowerCase();
	const name = text(raw.name, 120);
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("E-mail inválido");
	if (name.length < 2) throw new Error("Informe o nome completo");
	return {
		name,
		email,
		institution: text(raw.institution, 160)
	};
}).handler(createSsrRpc("3619f9523bdb911676e543d34648fae6b87c32841207b574eebe5fe824e9b16d"));
var updateUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const userId = text(raw.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	if (raw.role && !ROLES.has(raw.role)) throw new Error("Papel inválido");
	if (raw.status && raw.status !== "ativo" && raw.status !== "inativo") throw new Error("Status inválido");
	return {
		userId,
		name: raw.name,
		institution: raw.institution,
		phone: raw.phone,
		course: raw.course,
		occupation: raw.occupation,
		role: raw.role,
		status: raw.status
	};
}).handler(createSsrRpc("adbb0de87fccbcdea814b9f51171fb90a8b43d55720bc009723476be2216442e"));
var latestActivation = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("3e41553b4cc1858ae33126c8b8891993359d8c911d4769b83388725c5736608c"));
var activateEmergency = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("144f74529c52657b954dbf76e4fa19747ea59e05ad1393588ef222b356bdc149"));
var databaseSummary = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1cef79f16956f44dbc6eb4c6c656b924d424a2d66a9dcf19d00362b3c3ac2be4"));
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function CloudMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M46 28a12 12 0 0 0-22.4-4.2A10 10 0 0 0 16 42h30a8 8 0 0 0 0-14z"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M22 46h4l-2 8h-4zm10 0h4l-2 8h-4zm10 0h4l-2 8h-4z",
			opacity: "0.85"
		})]
	});
}
function Wordmark({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-11 place-items-center rounded-control bg-brand/15 text-brand",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudMark, { className: "size-8" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block font-display text-xl font-semibold tracking-tight text-ink",
				children: ["F-Pluv", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-brand",
					children: "IA"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("block font-display text-sm font-semibold text-brand", compact && "sr-only"),
				children: "Metropolitan"
			})]
		})]
	});
}
function GoogleIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 18 18",
		className: "size-5",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z"
			})
		]
	});
}
function Avatar({ name, imageUrl, className }) {
	if (imageUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: imageUrl,
		alt: "",
		className: cn("rounded-full object-cover", className)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("grid place-items-center rounded-full bg-brand/20 font-display font-semibold text-brand", className),
		children: initials(name)
	});
}
function levelTone(level) {
	if (level === "Alto") return "bg-danger text-paper";
	if (level === "Médio") return "bg-warn text-navy-950";
	return "bg-ok text-navy-950";
}
function roleTone(role) {
	if (role === "administrador") return "bg-brand text-navy-950";
	if (role === "pesquisador") return "bg-navy-700 text-brand";
	return "bg-ok/15 text-ok";
}
function RoleBadge({ role }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", roleTone(role)),
		children: ROLE_LABEL[role]
	});
}
function LevelBadge({ level }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex min-w-16 items-center justify-center rounded-full px-2.5 py-1 text-xs font-semibold", levelTone(level)),
		children: level
	});
}
//#endregion
export { updateMyProfile as _, RoleBadge as a, activateEmergency as c, databaseSummary as d, getMyProfile as f, resolveEntry as g, refreshPhoto as h, LevelBadge as i, cn as l, listUsers as m, CloudMark as n, Wordmark as o, latestActivation as p, GoogleIcon as r, acceptConsent as s, Avatar as t, createUser as u, updateUser as v, useCurrentUserState as y };
