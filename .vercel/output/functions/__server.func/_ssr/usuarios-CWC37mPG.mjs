import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as ROLE_LABEL, f as classifyEmail, m as formatWhen, t as ACTIVITY_LABEL } from "./domain-Hq6TPe5z.mjs";
import { a as createUser, d as listUsers, r as changeUserRole, s as deleteUser } from "./profile-api-Cny0H-Ml.mjs";
import { N as FlaskConical, _ as Plus, c as SlidersHorizontal, i as UserRound, l as Siren, p as Search, r as Users, u as Shield } from "../_libs/lucide-react.mjs";
import { a as RoleBadge, c as cn, t as Avatar } from "./sign-out-corner-DWRIbpNJ.mjs";
import { n as RequireProfile, r as useProfile, t as AppShell } from "./shell-BnXZ8TyK.mjs";
import { n as readProfilePhoto, t as PHOTO_HINT } from "./profile-photo-xeDrvpIv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/usuarios-CWC37mPG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ACTIVITY_OPTIONS = [
	"super_ativo",
	"ativo",
	"dormente",
	"inativo"
];
function UsersView() {
	const { profile: me } = useProfile();
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)("");
	const [debounced, setDebounced] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("todos");
	const [activity, setActivity] = (0, import_react.useState)("todos");
	const [page, setPage] = (0, import_react.useState)(1);
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [dialog, setDialog] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => setDebounced(q), 250);
		return () => window.clearTimeout(timer);
	}, [q]);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		setLoading(true);
		listUsers({ data: {
			q: debounced,
			role,
			activity,
			page
		} }).then((result) => {
			if (!cancel) {
				setData(result);
				setError(null);
			}
		}).catch((cause) => {
			if (!cancel) setError(cause instanceof Error ? cause.message : "Falha ao listar usuários");
		}).finally(() => {
			if (!cancel) setLoading(false);
		});
		return () => {
			cancel = true;
		};
	}, [
		debounced,
		role,
		activity,
		page
	]);
	function refresh() {
		setPage(1);
		setLoading(true);
		listUsers({ data: {
			q: q.trim(),
			role,
			activity,
			page: 1
		} }).then((result) => {
			setData(result);
			setError(null);
		}).finally(() => setLoading(false));
	}
	const total = data?.total ?? 0;
	const pageSize = data?.pageSize ?? 200;
	const pages = Math.max(1, Math.ceil(total / pageSize));
	const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const to = Math.min(page * pageSize, total);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-4 flex flex-wrap items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-control bg-brand/15 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold",
					children: "Gerenciar Usuários"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Cadastro, edição, tipo e exclusão dos usuários do sistema."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setDialog({ kind: "create" }),
				className: "inline-flex h-11 items-center gap-2 rounded-control bg-brand px-4 text-sm font-semibold text-navy-950",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Novo Usuário"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				{
					id: "todos",
					label: "Todos",
					icon: Users
				},
				{
					id: "comum",
					label: "Comum",
					icon: UserRound
				},
				{
					id: "pesquisador",
					label: "Pesquisador",
					icon: FlaskConical
				},
				{
					id: "operador",
					label: "Operador - Defesa Civil",
					icon: Siren
				},
				{
					id: "administrador",
					label: "Administrador",
					icon: Shield
				}
			].map((item) => {
				const count = data?.counts[item.id] ?? 0;
				const active = role === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setRole(item.id);
						setPage(1);
					},
					className: cn("rounded-shell border px-4 py-3 text-left", active ? "border-brand bg-brand/10" : "border-line bg-navy-900"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 text-brand" }), item.label]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-display text-2xl font-semibold tabular-nums",
						children: count
					})]
				}, item.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: q,
						onChange: (event) => {
							setQ(event.target.value);
							setPage(1);
						},
						placeholder: "Busca por Nome, e-mail ou Instituição",
						"aria-label": "Busca por Nome, e-mail ou Instituição",
						className: "h-11 w-full rounded-control border border-line bg-navy-900 pr-3 pl-10 text-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: role,
							onChange: (event) => {
								setRole(event.target.value);
								setPage(1);
							},
							"aria-label": "Filtrar por Papel, Tipo de usuário",
							className: "h-11 min-w-0 flex-1 rounded-control border border-line bg-navy-900 px-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "todos",
									children: "Filtrar por Papel, Tipo de usuário"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "comum",
									children: "Comum"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pesquisador",
									children: "Pesquisador"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "operador",
									children: "Operador - Defesa Civil"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "administrador",
									children: "Administrador"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: activity,
							onChange: (event) => {
								setActivity(event.target.value);
								setPage(1);
							},
							"aria-label": "Filtrar por Status",
							className: "h-11 min-w-0 flex-1 rounded-control border border-line bg-navy-900 px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "todos",
								children: "Filtrar por Status"
							}), ACTIVITY_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: option,
								children: ACTIVITY_LABEL[option]
							}, option))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setQ("");
								setDebounced("");
								setRole("todos");
								setActivity("todos");
								setPage(1);
							},
							className: "inline-flex h-11 items-center justify-center gap-2 rounded-control border border-line px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4" }), "Limpar filtros"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-faint",
					children: "Super Ativo: últimas 24 h · Ativo: 24 h a 30 dias · Dormente: 30 a 90 dias · Inativo: mais de 90 dias ou sem acesso."
				})
			]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "flex flex-col gap-2",
			children: [
				loading && !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-shell border border-line px-4 py-8 text-center text-sm text-muted",
					children: "Carregando usuários…"
				}) : null,
				data?.rows.map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-col gap-3 rounded-shell border border-line cartao px-3 py-3 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: user.name,
							imageUrl: user.imageUrl,
							className: "size-11 text-sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-semibold",
									children: user.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm text-muted",
									children: user.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm text-muted",
									children: user.institution || "Sem instituição"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 flex flex-wrap items-center gap-2 text-xs text-faint",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleBadge, { role: user.role }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ACTIVITY_LABEL[user.activity] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· ", user.linked ? formatWhen(user.lastAccess, true) : "sem acesso"] })
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 sm:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/perfil-usuario/$userId",
								params: { userId: user.userId },
								className: "inline-flex h-11 items-center justify-center rounded-control border border-line px-3 text-sm font-semibold",
								children: "Editar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDialog({
									kind: "type",
									user
								}),
								className: "h-11 rounded-control border border-line px-3 text-sm font-semibold",
								children: "Editar Tipo de Usuário"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDialog({
									kind: "delete",
									user
								}),
								className: "h-11 rounded-control border border-line px-3 text-sm font-semibold text-danger",
								children: "Excluir"
							})
						]
					})]
				}, user.userId)),
				data && data.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-shell border border-line px-4 py-8 text-center text-sm text-muted",
					children: "Nenhum usuário encontrado."
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Mostrando ",
				from,
				"–",
				to,
				" de ",
				total,
				" usuários"
			] }), pages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page <= 1,
						onClick: () => setPage((value) => value - 1),
						className: "grid size-11 place-items-center rounded-control border border-line disabled:opacity-40",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [
							page,
							" / ",
							pages
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page >= pages,
						onClick: () => setPage((value) => value + 1),
						className: "grid size-11 place-items-center rounded-control border border-line disabled:opacity-40",
						children: "›"
					})
				]
			}) : null]
		}),
		dialog?.kind === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateDialog, {
			onClose: () => setDialog(null),
			onCreated: () => {
				setDialog(null);
				refresh();
			}
		}) : null,
		dialog?.kind === "type" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeDialog, {
			user: dialog.user,
			onClose: () => setDialog(null),
			onSaved: (next) => {
				setDialog(null);
				if (next.userId === me.userId && next.role !== "administrador") {
					navigate({ to: "/inicio" });
					return;
				}
				refresh();
			}
		}) : null,
		dialog?.kind === "delete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeleteDialog, {
			user: dialog.user,
			self: dialog.user.userId === me.userId,
			onClose: () => setDialog(null),
			onDeleted: () => {
				setDialog(null);
				refresh();
			}
		}) : null
	] });
}
function Modal({ title, children, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-navy-950/70 px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "dialog-title",
			className: "max-h-[90vh] w-full max-w-md overflow-y-auto rounded-shell border border-line bg-navy-900 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "dialog-title",
					className: "font-display text-lg font-semibold",
					children: title
				}),
				children,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-3 text-sm text-muted",
					children: "Fechar"
				})
			]
		})
	});
}
function CreateDialog({ onClose, onCreated }) {
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [institution, setInstitution] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const preview = email.includes("@") ? classifyEmail(email) : null;
	async function submit(event) {
		event.preventDefault();
		setPending(true);
		setError(null);
		try {
			await createUser({ data: {
				name,
				email,
				institution: institution || preview?.institution || "",
				imageUrl: imageUrl ?? ""
			} });
			onCreated();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível cadastrar.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Novo usuário",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => void submit(event),
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nome completo",
					value: name,
					onChange: setName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "E-mail",
					value: email,
					onChange: (value) => {
						setEmail(value);
						if (!institution && value.includes("@")) setInstitution(classifyEmail(value).institution);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Instituição",
					value: institution,
					onChange: setInstitution
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: ["Foto de perfil", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: ".jpg,.jpeg,.png,image/jpeg,image/png",
						className: "mt-1 block w-full text-sm",
						onChange: (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							readProfilePhoto(file).then((value) => {
								setImageUrl(value);
								setError(null);
							}).catch((cause) => {
								setImageUrl(null);
								setError(cause instanceof Error ? cause.message : "Não foi possível ler a imagem.");
							});
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [PHOTO_HINT, " A foto é gravada no cadastro junto com os outros dados."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["Papel definido pelo e-mail: ", preview ? ROLE_LABEL[preview.role] : "informe o e-mail"]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: pending,
					className: "h-11 w-full rounded-control bg-brand text-sm font-semibold text-navy-950",
					children: pending ? "Salvando…" : "Cadastrar"
				})
			]
		})
	});
}
function TypeDialog({ user, onClose, onSaved }) {
	const options = [
		"comum",
		"pesquisador",
		"operador",
		"administrador"
	].filter((item) => item !== user.role);
	const [role, setRole] = (0, import_react.useState)(options[0] ?? "comum");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	async function submit(event) {
		event.preventDefault();
		setPending(true);
		try {
			onSaved(await changeUserRole({ data: {
				userId: user.userId,
				role
			} }));
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível atualizar o tipo.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Editar Tipo de Usuário",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => void submit(event),
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						user.name,
						" está como ",
						ROLE_LABEL[user.role],
						". O tipo será atualizado neste mesmo cadastro. O e-mail ",
						user.email,
						" continua com um único usuário."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: ["Tipo de usuário", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: role,
						onChange: (event) => setRole(event.target.value),
						className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3",
						children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: option,
							children: ROLE_LABEL[option]
						}, option))
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: pending,
					className: "h-11 w-full rounded-control bg-brand text-sm font-semibold text-navy-950",
					children: pending ? "Salvando…" : "Salvar tipo"
				})
			]
		})
	});
}
function DeleteDialog({ user, self, onClose, onDeleted }) {
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	async function confirm() {
		setPending(true);
		setError(null);
		try {
			await deleteUser({ data: { userId: user.userId } });
			onDeleted();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível excluir.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: "Excluir usuário",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Tem certeza que deseja continuar? ",
					user.name,
					" será excluído do banco de dados do sistema."
				]
			}),
			self ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: "Você não pode excluir a própria conta."
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: pending || self,
				onClick: () => void confirm(),
				className: "mt-4 h-11 w-full rounded-control bg-danger text-sm font-semibold text-paper disabled:opacity-50",
				children: pending ? "Excluindo…" : "Excluir do banco"
			})
		]
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			onChange: (event) => onChange(event.target.value),
			className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3"
		})]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequireProfile, {
		admin: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersView, {}) })
	});
}
//#endregion
export { Page as component };
