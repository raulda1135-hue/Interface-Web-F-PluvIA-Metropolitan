import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, p as useRouterState, w as require_jsx_runtime, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { d as ROLE_LABEL } from "./domain-Hq6TPe5z.mjs";
import { i as createSsrRpc, l as getMyProfile } from "./profile-api-Cny0H-Ml.mjs";
import { cn as _enum, gn as object, hn as number, yn as string } from "../_libs/@better-auth/core+[...].mjs";
import { n as entradaRegra, o as validar } from "./regras-alerta-BDj8PsdM.mjs";
import { A as House, B as ChartColumn, F as Database, I as Cloud, K as BrainCircuit, S as Map, f as Settings, i as UserRound, m as ScrollText, n as X, q as Bell, r as Users, s as Table2, x as Menu, z as CheckCheck } from "../_libs/lucide-react.mjs";
import { i as useCurrentUserState } from "./router-BGQnnt02.mjs";
import { c as cn, o as SignOutCorner, s as Wordmark, t as Avatar } from "./sign-out-corner-DWRIbpNJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-BnXZ8TyK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Componentes de estado de auth — envoltórios simples em torno de `useCurrentUserState()`.
*
* Com auth ligada, os visitantes ficam deslogados até autenticar — no preview
* ao vivo do sandbox também, que faz login de verdade. O usuário de
* desenvolvimento compartilhado só aparece quando a auth está desligada
* (`VITE_AUTH_ENABLED=false`, o padrão enviado). Enquanto a sessão ainda está
* resolvendo, os gates que se importam com o estado deslogado não renderizam
* nada, para não haver um lampejo de deslogado no reload forçado.
*/
/** Para onde `RedirectToSignIn` manda visitantes deslogados. Crie esta rota. */
var SIGN_IN_PATH = "/login";
/**
* Redirecionamento no cliente para a rota de login (`<Navigate>` do TanStack —
* NÃO um reload completo de `window.location`). Uma navegação de página inteira
* reinicia o SPA e roda de novo o carregamento da sessão, o que parece um segundo
* "Loading…" em /login.
*
* Proteja rotas esperando `isPending` primeiro (veja `use-current-user`) e então
* renderize isto.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
var entradaMetricas = object({ conjunto: _enum(["teste_2025", "teste_cego_2026"]) });
createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => entradaMetricas.parse(data)).handler(createSsrRpc("55199fc13f66be8476c217c6229df27f891cc787325a0cb6c729e15602b7ffd8"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("a81abc8ed6e887685862d59ff74d2221e849fb83e4a540a37d930090ef2ff611"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5adb8fcb9e3d01496a17b1a97092c7f4326fadd794dd058823b1b4e9acb6f0e9"));
var entradaId = object({ id: number().int().positive() });
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("18af07536c8e31ade4b79535ee78de08fabdb7475c49e21c5c9dc57824966b03"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaRegra, data)).handler(createSsrRpc("29cb5f0904aec910b3b858cf4117f42355e00ff8d884d0f1bb1d36a44ab842fa"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(createSsrRpc("3ef58d704794d6be7d88f6ed609f891f7af8de8f2c5e9f8420078a17da247693"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(createSsrRpc("1d5fc24f5b1a7e8a9a8cc50e12b3bfe8b7157f33ba765858191587cfcc1201d7"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("cb2f88eb80165e0a2447c15718d523057065ba8839d14d1ec61cc4e6f093177c"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => validar(object({ idJanela: number().int().positive() }), data)).handler(createSsrRpc("151dd8f72e4795d21e1dbfd9799bf9b823ae1ae460b691292018c20674bc861f"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("8ea15c3003cddc91ce4989f00893271016ea3185db4e359c770bd6ab53ba8c46"));
var entradaCriar = object({
	idPrevisao: number().int().positive(),
	titulo: string().trim().min(5, "O título precisa de pelo menos 5 letras.").max(140),
	mensagem: string().trim().max(1e3).default("")
});
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaCriar, data)).handler(createSsrRpc("4cb600e78db7331c0dc564a5cadfe3aacb0160c312d3f75aec7b50f046fd323e"));
var entradaAtualizar = object({
	id: number().int().positive(),
	titulo: string().trim().min(5, "O título precisa de pelo menos 5 letras.").max(140),
	mensagem: string().trim().max(1e3),
	nivel: _enum([
		"atencao",
		"alerta",
		"severo"
	]),
	status: _enum([
		"ativo",
		"monitorando",
		"encerrado",
		"arquivado"
	])
});
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaAtualizar, data)).handler(createSsrRpc("781bd07fb6d34a6cb15eb7ae9142b5036c7dad6352c3c3705ffc498ac22c459e"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(createSsrRpc("fb430daeaed3647d2c27698974492546bb7309de898c85f9bab286d222b55d42"));
var contarPainel = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("6a461e1f26dce9b5abf09f38d9c1ee341f0876963c697d2590bd97613019b137"));
var listarNotificacoes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("10baa5ffc1555e482504ea12a90f4c7f1734c037c3e66033f5dcd06da5b81725"));
/** Marca uma notificação (ou todas, sem id) do próprio usuário como lida. */
var marcarLidas = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(object({ id: number().int().positive().optional() }), data ?? {})).handler(createSsrRpc("188ab793b1d7188c635c7a87502a80fb83a2f835434656a3e03738049fc34ef1"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("37ad558b36f1ec6220030c51345cc304b9a42dd2af69a13405fe082d9d9a22b2"));
Object.fromEntries([
	{
		sigla: "F-PluvIA-G",
		cor: "#e66767",
		curto: "F-PluvIA-G"
	},
	{
		sigla: "F-PluvIA-C8",
		cor: "#3987e5",
		curto: "C8"
	},
	{
		sigla: "Zero-Shot",
		cor: "#c98500",
		curto: "Zero-Shot"
	},
	{
		sigla: "LINDA",
		cor: "#199e70",
		curto: "LINDA"
	},
	{
		sigla: "Lucas-Kanade",
		cor: "#9085e9",
		curto: "LK"
	},
	{
		sigla: "Persistência",
		cor: "#d55181",
		tracejado: true,
		curto: "Persist."
	}
].map((m) => [m.sigla, m.cor]));
/**
* Cor de status por nível (escala da Defesa Civil: amarelo, laranja, vermelho).
* Reservada para níveis de alerta; sempre acompanhada do rótulo, nunca sozinha.
*/
var COR_NIVEL = {
	atencao: "#f2c94c",
	alerta: "#e8871e",
	severo: "#e23d4a"
};
var ROTULO_NIVEL = {
	atencao: "Atenção",
	alerta: "Alerta",
	severo: "Severo"
};
new Intl.NumberFormat("pt-BR", {
	maximumFractionDigits: 2,
	minimumFractionDigits: 0
});
/** Horários das janelas: guardadas em UTC, mostradas no horário de Fortaleza. */
var FUSO = "America/Fortaleza";
var dataHora = (iso, opts = {}) => new Intl.DateTimeFormat("pt-BR", {
	timeZone: FUSO,
	dateStyle: "short",
	timeStyle: "short",
	...opts
}).format(new Date(iso));
/** Contadores do topo: avisos não lidos do usuário e alertas em aberto. Atualiza a cada minuto e ao trocar de tela. */
function usePainel(chave) {
	const [painel, setPainel] = (0, import_react.useState)(null);
	const atualizar = (0, import_react.useCallback)(() => {
		contarPainel().then(setPainel).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		atualizar();
		const t = window.setInterval(atualizar, 6e4);
		return () => window.clearInterval(t);
	}, [atualizar, chave]);
	return {
		painel,
		atualizar
	};
}
/** Sino de notificações (US07): lista os avisos de alerta do usuário e marca como lidos. */
function Sino({ naoLidas, onMudou }) {
	const [aberto, setAberto] = (0, import_react.useState)(false);
	const [itens, setItens] = (0, import_react.useState)(null);
	const caixa = (0, import_react.useRef)(null);
	const carregar = (0, import_react.useCallback)(() => {
		listarNotificacoes().then(setItens).catch(() => setItens([]));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!aberto) return;
		carregar();
		const fora = (e) => {
			if (caixa.current && !caixa.current.contains(e.target)) setAberto(false);
		};
		const esc = (e) => e.key === "Escape" && setAberto(false);
		document.addEventListener("mousedown", fora);
		document.addEventListener("keydown", esc);
		return () => {
			document.removeEventListener("mousedown", fora);
			document.removeEventListener("keydown", esc);
		};
	}, [aberto, carregar]);
	async function ler(id) {
		await marcarLidas({ data: id ? { id } : {} });
		carregar();
		onMudou();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref: caixa,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setAberto((v) => !v),
			"aria-expanded": aberto,
			"aria-haspopup": "dialog",
			"aria-label": naoLidas ? `Notificações: ${naoLidas} não lidas` : "Notificações",
			className: "relative grid size-11 place-items-center rounded-control border border-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5 text-brand" }), naoLidas ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1 text-[11px] font-semibold tabular-nums text-paper",
				children: naoLidas > 99 ? "99+" : naoLidas
			}) : null]
		}), aberto ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-label": "Notificações",
			className: "absolute right-0 top-12 z-50 w-[22rem] max-w-[calc(100vw-1.5rem)] rounded-panel border border-line cartao shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-line px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "Notificações"
					}), itens?.some((i) => !i.lida) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void ler(),
						className: "inline-flex items-center gap-1 text-xs text-brand hover:underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), " Marcar todas como lidas"]
					}) : null]
				}),
				itens === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-6 text-center text-sm text-muted",
					children: "Carregando…"
				}) : null,
				itens && itens.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-6 text-center text-sm text-muted",
					children: "Nenhum aviso. Você recebe avisos dos alertas do seu município (ou de toda a RMF), conforme o seu perfil."
				}) : null,
				itens && itens.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-96 divide-y divide-line/60 overflow-y-auto",
					children: itens.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/alertas",
						onClick: () => {
							if (!n.lida) ler(n.id);
							setAberto(false);
						},
						className: cn("flex gap-3 px-4 py-3 hover:bg-navy-950/60", !n.lida && "bg-brand/5"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1.5 size-2 shrink-0 rounded-full",
								style: { background: COR_NIVEL[n.nivel] },
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("block text-sm", n.lida ? "text-muted" : "font-semibold text-ink"),
									children: n.titulo
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-xs text-faint",
									children: [
										ROTULO_NIVEL[n.nivel],
										" · ",
										n.municipio,
										" · ",
										dataHora(n.criadoEm),
										n.status === "encerrado" || n.status === "arquivado" ? " · encerrado" : ""
									]
								})]
							}),
							!n.lida ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "não lida"
							}) : null
						]
					}) }, n.id))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-line px-4 py-2 text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/alertas",
						onClick: () => setAberto(false),
						className: "text-xs text-brand hover:underline",
						children: "Ver todos os alertas"
					})
				})
			]
		}) : null]
	});
}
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
	if (isPending || user && profile === void 0 && !error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-screen place-items-center bg-navy-950",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "Carregando o painel…"
			})]
		}), user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOutCorner, {}) : null]
	});
	if (!user || error === "Unauthorized") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-screen place-items-center bg-navy-950 px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-danger",
			children: error
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOutCorner, {})]
	});
	if (!profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	if (profile.status !== "ativo") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-screen place-items-center bg-navy-950 px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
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
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOutCorner, {})]
	});
	if (admin && profile.role !== "administrador") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/inicio" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProfileContext.Provider, {
		value: {
			profile,
			setProfile
		},
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOutCorner, {})]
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
		icon: Bell
	},
	{
		to: "/dados",
		label: "Dados e Gráficos",
		icon: ChartColumn
	},
	{
		to: "/modelo",
		label: "Modelo de IA",
		icon: BrainCircuit
	},
	{
		to: "/base",
		label: "Base de Dados - Esquema & Informações",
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
	const { painel, atualizar } = usePainel(pathname);
	const items = [
		...LINKS.map((l) => ({
			...l,
			badge: l.to === "/alertas" ? painel?.abertos || void 0 : void 0
		})),
		...profile.role === "administrador" ? [
			{
				to: "/usuarios",
				label: "Gerenciar Usuários",
				icon: Users,
				badge: void 0
			},
			{
				to: "/admin/db",
				label: "Banco de Dados",
				icon: Table2,
				badge: void 0
			},
			{
				to: "/admin/logs",
				label: "Logs de Alertas Emitidos",
				icon: ScrollText,
				badge: void 0
			}
		] : [],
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
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-4 text-brand" }), "Modo reprodução"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "teste cego 2026 · IMERG Late Run" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sino, {
							naoLidas: painel?.naoLidas ?? 0,
							onMudou: atualizar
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
					className: "hidden w-60 shrink-0 flex-col overflow-y-auto border-r border-line bg-navy-900 px-3 pb-20 pt-4 md:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
						items,
						pathname
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
					})]
				}),
				open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "fixed inset-0 z-40 md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "absolute inset-0 bg-navy-950/70",
						"aria-label": "Fechar menu",
						onClick: () => setOpen(false)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "absolute inset-y-0 left-0 flex w-60 flex-col overflow-y-auto bg-navy-900 px-3 pb-20 pt-3",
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
					className: "min-w-0 flex-1 overflow-y-auto px-4 pb-20 pt-5 sm:px-6",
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
			const active = pathname === item.to || item.to === "/usuarios" && pathname.startsWith("/perfil-usuario");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				onClick: onNavigate,
				className: cn("flex min-h-11 items-center gap-3 rounded-control px-3 py-2 text-sm font-medium", active ? "bg-brand text-navy-950" : "text-muted hover:bg-navy-800 hover:text-ink"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 leading-tight",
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
