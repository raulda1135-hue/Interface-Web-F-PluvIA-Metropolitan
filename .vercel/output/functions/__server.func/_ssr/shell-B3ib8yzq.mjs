import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, p as useRouterState, w as require_jsx_runtime, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as signOut } from "./client-1vAx-gM_.mjs";
import { i as hasGateSessionMarker } from "./server-B43TqwM3.mjs";
import { d as ROLE_LABEL, n as ALERTS, r as CURRENT } from "./domain-CAqnjKhR.mjs";
import { f as getMyProfile, l as cn, o as Wordmark, t as Avatar, y as useCurrentUserState } from "./brand-DPrygdL6.mjs";
import { D as House, L as ChartColumn, N as Database, P as Cloud, S as LogOut, U as Bell, i as UserRound, n as X, r as Users, u as Settings, v as Menu, y as Map } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-B3ib8yzq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
var subscribeNothing = () => () => {};
var ProfileContext = (0, import_react.createContext)(null);
function useProfile() {
	const value = (0, import_react.useContext)(ProfileContext);
	if (!value) throw new Error("Perfil indisponível");
	return value;
}
function RequireProfile({ admin = false, children }) {
	const { user, isPending } = useCurrentUserState();
	const [profile, setProfile] = (0, import_react.useState)(void 0);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (isPending) return;
		if (!user) return;
		let cancel = false;
		getMyProfile().then((next) => {
			if (!cancel) setProfile(next);
		}).catch((cause) => {
			if (cancel) return;
			const message = cause instanceof Error ? cause.message : "Falha ao carregar";
			if (message === "Unauthorized") setProfile(null);
			else setError(message);
		});
		return () => {
			cancel = true;
		};
	}, [isPending, user?.id]);
	if (isPending || user && profile === void 0 && !error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-navy-950",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "Carregando o painel…"
			})]
		})
	});
	if (!user || error === "Unauthorized") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-navy-950 px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		})
	});
	if (!profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	if (profile.status !== "ativo") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-navy-950 px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 font-display text-2xl font-semibold",
					children: "Conta inativa"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Procure um administrador para reativar o acesso."
				})
			]
		})
	});
	if (admin && profile.role !== "administrador") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/mapa" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileContext.Provider, {
		value: {
			profile,
			setProfile
		},
		children
	});
}
var LINKS = [
	{
		to: "/inicio",
		label: "Início",
		icon: House
	},
	{
		to: "/mapa",
		label: "Mapa de Alertas",
		icon: Map
	},
	{
		to: "/previsoes",
		label: "Previsões",
		icon: Cloud
	},
	{
		to: "/alertas",
		label: "Alertas",
		icon: Bell,
		badge: ALERTS.length
	},
	{
		to: "/dados",
		label: "Dados e Gráficos",
		icon: ChartColumn
	},
	{
		to: "/base",
		label: "Base de Dados",
		icon: Database
	},
	{
		to: "/configuracoes",
		label: "Configurações",
		icon: Settings
	}
];
function AppShell({ children }) {
	const { profile } = useProfile();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const gate = (0, import_react.useSyncExternalStore)(subscribeNothing, hasGateSessionMarker, () => false);
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const items = [
		...LINKS,
		...profile.role === "administrador" ? [{
			to: "/usuarios",
			label: "Gerenciar Usuários",
			icon: Users,
			badge: void 0
		}] : [],
		{
			to: "/perfil",
			label: "Meu Perfil",
			icon: UserRound,
			badge: void 0
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-navy-950",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex h-16 shrink-0 items-center gap-3 border-b border-line bg-navy-900/90 px-3 sm:px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "grid size-11 place-items-center rounded-control border border-line md:hidden",
					onClick: () => setOpen(true),
					"aria-label": "Abrir menu",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { compact: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "hidden min-w-0 border-l border-line pl-4 text-sm leading-tight text-muted lg:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-ink",
						children: "Sistema Inteligente de Previsão de Precipitação"
					}), "e Alerta de Inundações · Região Metropolitana de Fortaleza"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "hidden text-right text-xs text-muted sm:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center justify-end gap-1 text-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-4 text-brand" }), CURRENT.place]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: CURRENT.temp
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/alertas",
							className: "relative grid size-11 place-items-center rounded-control border border-line",
							"aria-label": "Alertas",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-danger text-xs font-semibold text-paper",
								children: ALERTS.length
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/perfil",
							className: "flex items-center gap-2 rounded-control py-1 pl-1 pr-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: profile.name,
								imageUrl: profile.imageUrl,
								className: "size-9 text-xs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-left text-sm leading-tight sm:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: profile.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted",
									children: ROLE_LABEL[profile.role]
								})]
							})]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "hidden w-60 shrink-0 flex-col overflow-y-auto border-r border-line bg-navy-900 px-3 py-4 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
							items,
							pathname
						}),
						!gate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: signingOut,
							onClick: () => {
								setSigningOut(true);
								signOut("/").catch(() => setSigningOut(false));
							},
							className: "mt-2 flex h-11 items-center gap-3 rounded-control px-3 text-sm text-muted hover:bg-navy-800 hover:text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), signingOut ? "Saindo…" : "Sair"]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto pt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-ink",
									children: "RMF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Região Metropolitana de Fortaleza"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-sm font-semibold text-brand",
									children: ["Mais previsão.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: "Mais segurança."
									})]
								})
							]
						})
					]
				}),
				open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "fixed inset-0 z-40 md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "absolute inset-0 bg-navy-950/70",
						"aria-label": "Fechar menu",
						onClick: () => setOpen(false)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "absolute inset-y-0 left-0 flex w-60 flex-col overflow-y-auto bg-navy-900 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mb-3 grid size-11 place-items-center self-end rounded-control border border-line",
							onClick: () => setOpen(false),
							"aria-label": "Fechar",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
							items,
							pathname,
							onNavigate: () => setOpen(false)
						})]
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6",
					children
				})
			]
		})]
	});
}
function Nav({ items, pathname, onNavigate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "flex flex-col gap-1",
		children: items.map((item) => {
			const active = pathname === item.to;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				onClick: onNavigate,
				className: cn("flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium", active ? "bg-brand text-navy-950" : "text-muted hover:bg-navy-800 hover:text-ink"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate",
						children: item.label
					}),
					item.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-5 place-items-center rounded-full text-xs font-semibold", active ? "bg-navy-950 text-paper" : "bg-danger text-paper"),
						children: item.badge
					}) : null
				]
			}, item.to);
		})
	});
}
//#endregion
export { RequireProfile as n, useProfile as r, AppShell as t };
