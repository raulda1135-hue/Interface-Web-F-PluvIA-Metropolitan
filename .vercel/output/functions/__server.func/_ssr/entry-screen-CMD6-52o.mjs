import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { r as CURRENT } from "./domain-Hq6TPe5z.mjs";
import { g as resolveEntry, i as createSsrRpc, t as acceptConsent } from "./profile-api-Cny0H-Ml.mjs";
import { a as signIn, c as signUpWithPassword, i as resetPasswordWithToken, o as signInWithPassword, r as requestPasswordReset, s as signOut } from "./client-CvMF4Sjp.mjs";
import { E as Lock, F as Database, G as Brain, I as Cloud, O as Landmark, R as Check, b as Monitor, d as ShieldCheck, h as Satellite, t as Zap } from "../_libs/lucide-react.mjs";
import { i as useCurrentUserState } from "./router-BGQnnt02.mjs";
import { a as RoleBadge, n as CloudMark, o as SignOutCorner, r as GoogleIcon, s as Wordmark, t as Avatar } from "./sign-out-corner-DWRIbpNJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/entry-screen-CMD6-52o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function emailOf(input) {
	const raw = typeof input === "string" ? input : input?.email;
	if (typeof raw !== "string") throw new Error("Informe o e-mail");
	const value = raw.trim().toLowerCase();
	if (!value.includes("@") || value.length > 200) throw new Error("E-mail inválido");
	return value;
}
/** Lê o token gerado pelo pedido de recuperação feito agora nesta instância. */
var readPasswordReset = createServerFn({ method: "POST" }).validator(emailOf).handler(createSsrRpc("480b213167fec0ad68854da6f20bf1f5faeef1ae63da9bfb681be9e9626bdf08"));
function PasswordAccess({ initialToken = "" }) {
	const [mode, setMode] = (0, import_react.useState)(initialToken ? "reset" : "signin");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [token, setToken] = (0, import_react.useState)(initialToken);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	function open(next) {
		setMode(next);
		setError(null);
		setNote(null);
		setPassword("");
		setConfirm("");
	}
	async function onSubmit(event) {
		event.preventDefault();
		setError(null);
		setNote(null);
		if (mode !== "forgot" && password.length < 8) {
			setError("A senha precisa ter pelo menos 8 caracteres.");
			return;
		}
		if ((mode === "signup" || mode === "reset") && password !== confirm) {
			setError("As senhas não coincidem.");
			return;
		}
		setPending(true);
		try {
			if (mode === "signin") {
				await signInWithPassword(email, password);
				return;
			}
			if (mode === "signup") {
				if (name.trim().length < 2) throw new Error("Informe o nome completo.");
				await signUpWithPassword(name, email, password);
				return;
			}
			if (mode === "forgot") {
				await requestPasswordReset(email);
				const result = await readPasswordReset({ data: email.trim().toLowerCase() });
				if (!result.token) {
					setNote("Se este e-mail tiver cadastro, o pedido foi registrado. Nenhum link novo foi gerado.");
					return;
				}
				setToken(result.token);
				setPassword("");
				setConfirm("");
				setMode("reset");
				setNote("Este ambiente não envia e-mail. Defina a nova senha abaixo. O link vale por 1 hora.");
				return;
			}
			if (!token) throw new Error("O link de recuperação é inválido.");
			await resetPasswordWithToken(password, token);
			setToken("");
			setPassword("");
			setConfirm("");
			setMode("signin");
			setNote("Senha atualizada. Entre com o e-mail e a nova senha.");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível concluir.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (event) => void onSubmit(event),
		className: "mt-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-sm font-semibold text-ink",
				children: mode === "signup" ? "Criar conta" : mode === "forgot" ? "Recuperar senha" : mode === "reset" ? "Nova senha" : "Entrar com e-mail"
			}),
			mode === "signup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nome",
				value: name,
				autoComplete: "name",
				onChange: setName
			}) : null,
			mode !== "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "E-mail",
				type: "email",
				value: email,
				autoComplete: "email",
				onChange: setEmail
			}) : null,
			mode !== "forgot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: mode === "reset" ? "Nova senha" : "Senha",
				type: "password",
				value: password,
				autoComplete: mode === "signin" ? "current-password" : "new-password",
				onChange: setPassword
			}) : null,
			mode === "signup" || mode === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Confirmar senha",
				type: "password",
				value: confirm,
				autoComplete: "new-password",
				onChange: setConfirm
			}) : null,
			mode === "signup" || mode === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: "Mínimo de 8 caracteres."
			}) : null,
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-ok",
				children: note
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: pending,
				className: "h-11 w-full rounded-control border border-line bg-navy-850 text-sm font-semibold disabled:opacity-70",
				children: pending ? "Aguarde…" : mode === "signup" ? "Cadastrar" : mode === "forgot" ? "Gerar redefinição" : mode === "reset" ? "Salvar nova senha" : "Entrar"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs",
				children: [mode !== "signin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-brand",
					onClick: () => open("signin"),
					children: "Entrar com e-mail"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-brand",
					onClick: () => open("forgot"),
					children: "Esqueci a senha"
				}), mode !== "signup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-brand",
					onClick: () => open("signup"),
					children: "Criar conta"
				}) : null]
			})
		]
	});
}
function Field({ label, value, onChange, type = "text", autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			required: true,
			type,
			value,
			autoComplete,
			onChange: (event) => onChange(event.target.value),
			className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3"
		})]
	});
}
var FEATURES = [
	{
		icon: Satellite,
		title: "Dados de Satélite",
		detail: "GPM/NASA + NOAA"
	},
	{
		icon: Brain,
		title: "Inteligência Artificial",
		detail: "LLM / Transformers / VQGAN / CNN"
	},
	{
		icon: Database,
		title: "Banco Geoespacial",
		detail: "PostgreSQL + PostGIS"
	},
	{
		icon: Monitor,
		title: "Aplicativo Web",
		detail: "Monitoramento e alertas em tempo real"
	}
];
function EntryScreen({ resetToken = "" }) {
	const { user, isPending } = useCurrentUserState();
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => setMounted(true), []);
	(0, import_react.useEffect)(() => {
		if (!mounted || isPending || !user) return;
		let cancel = false;
		resolveEntry().then((result) => {
			if (cancel) return;
			if (result.kind === "consent") {
				setPreview(result.preview);
				setPhase("consent");
				return;
			}
			if (result.kind === "blocked") {
				setPhase("blocked");
				return;
			}
			setPhase("leaving");
			navigate({
				to: result.to,
				replace: true
			});
		}).catch(() => {
			if (!cancel) setError("Não foi possível verificar o seu cadastro.");
		});
		return () => {
			cancel = true;
		};
	}, [
		mounted,
		isPending,
		user?.id,
		navigate
	]);
	if (mounted && !isPending && user && phase === "consent" && preview) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsentScreen, { preview });
	if (mounted && !isPending && user && phase === "blocked") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockedScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginScreen, {
		showButton: mounted && !isPending && !user,
		busy: mounted && !isPending && Boolean(user),
		error,
		resetToken
	});
}
function LoginScreen({ showButton, busy, error, resetToken }) {
	const [pending, setPending] = (0, import_react.useState)(false);
	const [localError, setLocalError] = (0, import_react.useState)(null);
	async function onGoogle() {
		setLocalError(null);
		setPending(true);
		try {
			await signIn("grok-google", { callbackURL: "/" });
		} catch (cause) {
			setLocalError(cause instanceof Error ? cause.message : "Não foi possível entrar com o Google.");
			setPending(false);
		}
	}
	const message = localError ?? error;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/rmf-radar.jpg",
				alt: "",
				className: "absolute inset-0 size-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 login-scrim" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RainField, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid flex-1 items-center gap-10 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "order-2 max-w-xl lg:order-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-md text-lg leading-snug text-ink",
								children: "Sistema Inteligente de Previsão de Precipitação e Alerta de Inundações"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-sm text-sm font-medium text-brand",
								children: "Dados de satélite + IA para uma Região Metropolitana de Fortaleza mais segura."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 space-y-4",
								children: FEATURES.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-11 shrink-0 place-items-center rounded-full border border-line text-brand",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(feature.icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-semibold text-ink",
										children: feature.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted",
										children: feature.detail
									})] })]
								}, feature.title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RmfMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-ink",
									children: ["Região Metropolitana", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-normal text-muted",
										children: "de Fortaleza"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 text-sm font-semibold text-brand",
								children: ["Previsão mais precisa.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block",
									children: "Mais segurança para a nossa gente."
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rise order-1 w-full max-w-md justify-self-center rounded-shell border border-line bg-navy-900/90 p-6 shadow-panel backdrop-blur-sm lg:order-2 lg:justify-self-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-12 place-items-center rounded-control bg-brand/15 text-brand",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudMark, { className: "size-8" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block font-display text-lg font-semibold text-ink",
									children: ["F-Pluv", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-brand",
										children: "IA"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold text-brand",
									children: "Metropolitan"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-6 text-center font-display text-2xl font-semibold",
								children: "Bem-vindo(a)!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-2 max-w-xs text-center text-sm text-muted",
								children: "Faça login com o Google ou com e-mail e senha para acessar o monitoramento e os alertas."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute -inset-x-4 -top-10 bottom-0 overflow-hidden",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RainField, { variant: "button" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 pt-8",
									children: [
										showButton && true ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void onGoogle(),
											disabled: pending,
											className: "flex h-12 w-full items-center justify-center gap-3 rounded-control bg-paper text-sm font-semibold text-navy-950 shadow-panel disabled:opacity-70",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), pending ? "Abrindo o Google…" : "Entrar com Google"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid h-12 place-items-center rounded-control bg-paper/80 text-sm font-medium text-navy-800",
											children: busy ? "Preparando seu acesso…" : "Verificando sessão…"
										}),
										null,
										message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-center text-sm text-danger",
											role: "alert",
											children: message
										}) : null,
										showButton && true ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex items-center gap-3 text-xs text-faint",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-line" }),
												"ou",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-line" })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordAccess, { initialToken: resetToken })] }) : null
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-5 grid grid-cols-3 gap-2 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trust, {
										icon: ShieldCheck,
										title: "Acesso seguro",
										detail: "Google ou e-mail"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trust, {
										icon: Zap,
										title: "Rápido e prático",
										detail: "em segundos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trust, {
										icon: Lock,
										title: "Seus dados",
										detail: "protegidos"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "size-4 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold text-ink",
									children: "APS 2026.2 - IFCE Maracanaú"
								}), "Projeto Acadêmico"] })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center justify-end gap-2 text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-4 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						CURRENT.place,
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: CURRENT.temp
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-right",
							children: "Condições atualizadas em tempo real"
						})
					] })]
				})]
			})
		]
	});
}
function RainField({ variant = "screen" }) {
	const count = variant === "button" ? 14 : 48;
	const drops = Array.from({ length: count }, (_, index) => {
		const slot = index + 1;
		return {
			left: `${slot * 37 % 100}%`,
			delay: `${-(slot % 11 * .28)}s`,
			duration: `${variant === "button" ? .85 : 1.05 + slot % 6 * .16}s`,
			height: `${variant === "button" ? 10 + slot % 4 * 4 : 14 + slot % 5 * 7}px`,
			opacity: variant === "button" ? .55 : .28 + slot % 4 * .1
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: variant === "button" ? "rain rain-button" : "rain",
		"aria-hidden": "true",
		children: drops.map((drop, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
			left: drop.left,
			animationDelay: drop.delay,
			animationDuration: drop.duration,
			height: drop.height,
			opacity: drop.opacity
		} }, index))
	});
}
function Trust({ icon: Icon, title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "px-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mx-auto size-5 text-brand" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 block text-xs font-semibold text-ink",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted",
				children: detail
			})
		]
	});
}
function RmfMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 64 64",
		className: "size-12 text-brand",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M18 14c6 2 8 8 6 14-2 6-1 10 3 14 4 4 4 8 1 12-6 2-14-2-18-8-4-6-6-14-4-22 1-6 6-12 12-10z"
		})
	});
}
function ConsentScreen({ preview }) {
	const navigate = useNavigate();
	const [pending, setPending] = (0, import_react.useState)(false);
	const [canceling, setCanceling] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	async function onOk() {
		setPending(true);
		setError(null);
		try {
			const result = await acceptConsent();
			if (result.outcome === "created") {
				navigate({
					to: "/perfil",
					replace: true
				});
				return;
			}
			if (result.outcome === "blocked") {
				setError("Sua conta está inativa.");
				setPending(false);
				return;
			}
			navigate({
				to: result.to,
				replace: true
			});
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível concluir o cadastro.");
			setPending(false);
		}
	}
	async function onCancel() {
		setCanceling(true);
		setError(null);
		try {
			await signOut("/login");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível voltar para o login.");
			setCanceling(false);
		}
	}
	const grantRows = [
		{
			label: "Foto de perfil",
			photo: true,
			value: "Foto da conta Google"
		},
		{
			label: "Nome",
			photo: false,
			value: preview.name
		},
		{
			label: "E-mail",
			photo: false,
			value: preview.email
		},
		{
			label: "Nome da instituição associada ao e-mail",
			photo: false,
			value: preview.institution
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative grid min-h-screen place-items-center px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/rmf-radar.jpg",
				alt: "",
				className: "absolute inset-0 size-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-navy-950/80" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rise relative w-full max-w-lg rounded-shell border border-line bg-navy-900 p-6 shadow-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-2xl font-semibold",
						children: "Consentimento de dados"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Para criar sua conta, o F-PluvIA receberá estes dados da sua conta Google:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3",
						children: grantRows.map((grant) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 rounded-panel border border-line bg-navy-850 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-navy-950",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold",
									children: grant.label
								}), grant.photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-3 flex items-center gap-3",
									children: [preview.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: preview.imageUrl,
										alt: `Foto de perfil de ${preview.name}`,
										className: "size-20 rounded-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: preview.name,
										imageUrl: null,
										className: "size-20 text-lg"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted",
										children: preview.imageUrl ? "Foto da conta Google" : "A conta Google não enviou uma foto"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block break-all text-sm text-muted",
									children: grant.value
								})]
							})]
						}, grant.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 flex flex-wrap items-center gap-2 text-sm text-muted",
						children: ["Perfil atribuído pelo e-mail:", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleBadge, { role: preview.role })]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						role: "alert",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void onOk(),
						disabled: pending || canceling,
						className: "mt-5 h-12 w-full rounded-control bg-brand text-sm font-semibold text-navy-950 disabled:opacity-70",
						children: pending ? "Cadastrando…" : "Ok"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void onCancel(),
						disabled: pending || canceling,
						className: "mt-2 h-12 w-full rounded-control border border-line text-sm font-semibold disabled:opacity-70",
						children: canceling ? "Voltando…" : "Cancelar"
					})
				]
			})
		]
	});
}
function BlockedScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-screen place-items-center bg-navy-950 px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-md rounded-shell border border-line bg-navy-900 p-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 font-display text-2xl font-semibold",
					children: "Conta inativa"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Seu acesso foi desativado. Procure um administrador do F-PluvIA para reativar a conta."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOutCorner, {})]
	});
}
//#endregion
export { EntryScreen as t };
