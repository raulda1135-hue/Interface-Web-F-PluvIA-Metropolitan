import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { i as createSsrRpc } from "./profile-api-Cny0H-Ml.mjs";
import { F as Database } from "../_libs/lucide-react.mjs";
import { n as RequireProfile, t as AppShell } from "./shell-BnXZ8TyK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.db-DMueU12l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var inspectDatabase = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("6f3714ab9e61a7c6fe4a1b26aa7316918274ef46a9208791bc28ca26bfdefadc"));
function DbView() {
	const [tables, setTables] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		inspectDatabase().then((result) => {
			if (!cancel) setTables(result);
		}).catch((cause) => {
			if (!cancel) setError(cause instanceof Error ? cause.message : "Não foi possível ler o banco.");
		});
		return () => {
			cancel = true;
		};
	}, []);
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-danger",
		role: "alert",
		children: error
	});
	if (!tables) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Lendo tabelas…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-5 flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-10 place-items-center rounded-control bg-brand/15 text-brand",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "size-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Banco de dados"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [tables.length, " tabelas · até 100 linhas por tabela · textos longos são cortados"]
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: tables.map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-panel border border-line cartao",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-baseline justify-between gap-3 border-b border-line px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: table.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							table.truncated ? `100 de ${table.count}` : table.count,
							" ",
							table.count === 1 ? "linha" : "linhas"
						]
					})]
				}), table.columns.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-3 text-sm text-muted",
					children: "Sem colunas."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-max border-collapse text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "text-xs text-muted",
							children: table.columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "whitespace-nowrap px-3 py-2 font-medium",
								children: column
							}, column))
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3 text-muted",
							colSpan: table.columns.length,
							children: "Vazia"
						}) }) : table.rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "border-t border-line/70",
							children: row.map((value, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "max-w-xs truncate px-3 py-2 align-top text-ink",
								children: value || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-faint",
									children: "—"
								})
							}, cellIndex))
						}, index)) })]
					})
				})]
			}, table.name))
		})]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequireProfile, {
		admin: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DbView, {}) })
	});
}
//#endregion
export { Page as component };
