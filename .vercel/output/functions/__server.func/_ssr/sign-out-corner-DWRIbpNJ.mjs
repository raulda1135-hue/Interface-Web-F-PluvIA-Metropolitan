import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as ROLE_LABEL, h as initials } from "./domain-Hq6TPe5z.mjs";
import { s as signOut } from "./client-CvMF4Sjp.mjs";
import { T as LogOut } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sign-out-corner-DWRIbpNJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	if (role === "operador") return "bg-warn/15 text-warn";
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
function SignOutCorner() {
	const [pending, setPending] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled: pending,
		onClick: () => {
			setPending(true);
			signOut("/login").catch(() => setPending(false));
		},
		className: "fixed bottom-4 left-4 z-50 flex h-11 items-center gap-2 rounded-control border border-line bg-navy-900 px-4 text-sm font-semibold text-ink shadow-panel hover:bg-navy-800 disabled:opacity-70",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), pending ? "Saindo…" : "Sair"]
	});
}
//#endregion
export { RoleBadge as a, cn as c, LevelBadge as i, CloudMark as n, SignOutCorner as o, GoogleIcon as r, Wordmark as s, Avatar as t };
