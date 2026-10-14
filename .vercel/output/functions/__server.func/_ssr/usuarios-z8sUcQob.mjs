import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as ROLE_LABEL, h as formatWhen, p as classifyEmail } from "./domain-CAqnjKhR.mjs";
import { a as RoleBadge, l as cn, m as listUsers, t as Avatar, u as createUser, v as updateUser } from "./brand-DPrygdL6.mjs";
import { A as FlaskConical, c as Shield, d as Search, g as Pencil, i as UserRound, j as Ellipsis, m as Plus, r as Users, s as SlidersHorizontal } from "../_libs/lucide-react.mjs";
import { n as RequireProfile, r as useProfile, t as AppShell } from "./shell-B3ib8yzq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/usuarios-z8sUcQob.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UsersView() {
	const { profile: me } = useProfile();
	const [q, setQ] = (0, import_react.useState)("");
	const [debounced, setDebounced] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("todos");
	const [status, setStatus] = (0, import_react.useState)("todos");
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
			status,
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
		status,
		page
	]);
	function refresh() {
		setPage(1);
		setDebounced(q.trim());
		setData(null);
		setLoading(true);
		listUsers({ data: {
			q: q.trim(),
			role,
			status,
			page: 1
		} }).then(setData).finally(() => setLoading(false));
	}
	const total = data?.total ?? 0;
	const pageSize = data?.pageSize ?? 10;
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
					children: "Administre os usuários do sistema, seus perfis e permissões."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setDialog({ kind: "create" }),
				className: "inline-flex h-11 items-center gap-2 rounded-control bg-brand px-4 text-sm font-semibold text-navy-950",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Novo Usuário"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 grid gap-2 rounded-shell border border-line bg-navy-900 p-2 sm:grid-cols-4",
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
					id: "administrador",
					label: "Administrador",
					icon: Shield
				}
			].map((tab) => {
				const count = data?.counts[tab.id] ?? 0;
				const active = role === tab.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setRole(tab.id);
						setPage(1);
					},
					className: cn("flex h-11 items-center justify-center gap-2 rounded-control text-sm font-semibold", active ? "bg-brand text-navy-950" : "text-muted hover:bg-navy-800"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "size-4" }),
						tab.label,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("rounded-full px-2 text-xs tabular-nums", active ? "bg-navy-950/15" : "bg-navy-800"),
							children: count
						})
					]
				}, tab.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: q,
						onChange: (event) => {
							setQ(event.target.value);
							setPage(1);
						},
						placeholder: "Buscar por nome, e-mail ou instituição...",
						className: "h-11 w-full rounded-control border border-line bg-navy-900 pr-3 pl-10 text-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: role,
					onChange: (event) => {
						setRole(event.target.value);
						setPage(1);
					},
					"aria-label": "Filtrar por papel",
					className: "h-11 rounded-control border border-line bg-navy-900 px-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "todos",
							children: "Papel: todos"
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
							value: "administrador",
							children: "Administrador"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: status,
					onChange: (event) => {
						setStatus(event.target.value);
						setPage(1);
					},
					"aria-label": "Filtrar por status",
					className: "h-11 rounded-control border border-line bg-navy-900 px-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "todos",
							children: "Status: todos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "ativo",
							children: "Ativo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "inativo",
							children: "Inativo"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setQ("");
						setDebounced("");
						setRole("todos");
						setStatus("todos");
						setPage(1);
					},
					className: "inline-flex h-11 items-center gap-2 rounded-control border border-line px-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4" }), "Limpar filtros"]
				})
			]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-shell border border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-navy-850 text-xs text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3 font-medium",
							children: "Nome"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "hidden px-3 py-3 font-medium md:table-cell",
							children: "E-mail"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3 font-medium",
							children: "Papel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "hidden px-3 py-3 font-medium lg:table-cell",
							children: "Instituição"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "hidden px-3 py-3 font-medium xl:table-cell",
							children: "Último acesso"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3 font-medium",
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3 font-medium",
							children: "Ações"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
					loading && !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 7,
						className: "px-3 py-8 text-center text-muted",
						children: "Carregando usuários…"
					}) }) : null,
					data?.rows.map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: user.name,
										imageUrl: user.imageUrl,
										className: "size-8 text-xs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-medium",
										children: user.name
									}), !user.linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-faint",
										children: "Aguardando primeiro acesso"
									}) : null] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "hidden max-w-48 truncate px-3 py-3 text-muted md:table-cell",
								children: user.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleBadge, { role: user.role })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "hidden px-3 py-3 text-muted lg:table-cell",
								children: user.institution
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "hidden px-3 py-3 tabular-nums text-muted xl:table-cell",
								children: formatWhen(user.lastAccess, true)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2 rounded-full", user.status === "ativo" ? "bg-ok" : "bg-danger") }), user.status === "ativo" ? "Ativo" : "Inativo"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
											label: `Editar ${user.name}`,
											onClick: () => setDialog({
												kind: "edit",
												user
											}),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
											label: `Permissões de ${user.name}`,
											onClick: () => setDialog({
												kind: "role",
												user
											}),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
											label: `Mais ações para ${user.name}`,
											onClick: () => setDialog({
												kind: "menu",
												user
											}),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
										})
									]
								})
							})
						]
					}, user.userId)),
					data && data.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 7,
						className: "px-3 py-8 text-center text-muted",
						children: "Nenhum usuário encontrado."
					}) }) : null
				] })]
			})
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
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page <= 1,
						onClick: () => setPage((value) => value - 1),
						className: "grid size-11 place-items-center rounded-control border border-line disabled:opacity-40",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-11 place-items-center rounded-control bg-brand font-semibold text-navy-950 tabular-nums",
						children: page
					}),
					page < pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPage((value) => value + 1),
						className: "grid size-11 place-items-center rounded-control border border-line tabular-nums",
						children: page + 1
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page >= pages,
						onClick: () => setPage((value) => value + 1),
						className: "grid size-11 place-items-center rounded-control border border-line disabled:opacity-40",
						children: "›"
					})
				]
			})]
		}),
		dialog?.kind === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateDialog, {
			onClose: () => setDialog(null),
			onCreated: () => {
				setDialog(null);
				refresh();
			}
		}) : null,
		dialog?.kind === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditDialog, {
			user: dialog.user,
			onClose: () => setDialog(null),
			onSaved: () => {
				setDialog(null);
				refresh();
			}
		}) : null,
		dialog?.kind === "role" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleDialog, {
			user: dialog.user,
			self: dialog.user.userId === me.userId,
			onClose: () => setDialog(null),
			onSaved: () => {
				setDialog(null);
				refresh();
			}
		}) : null,
		dialog?.kind === "menu" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuDialog, {
			user: dialog.user,
			self: dialog.user.userId === me.userId,
			onClose: () => setDialog(null),
			onSaved: () => {
				setDialog(null);
				refresh();
			}
		}) : null
	] });
}
function IconButton({ label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: "grid size-9 place-items-center rounded-nest border border-line text-muted hover:text-ink",
		children
	});
}
function Modal({ title, children, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-navy-950/70 px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "dialog-title",
			className: "w-full max-w-md rounded-shell border border-line bg-navy-900 p-5",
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
				institution: institution || preview?.institution || ""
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
function EditDialog({ user, onClose, onSaved }) {
	const [name, setName] = (0, import_react.useState)(user.name);
	const [institution, setInstitution] = (0, import_react.useState)(user.institution);
	const [phone, setPhone] = (0, import_react.useState)(user.phone);
	const [course, setCourse] = (0, import_react.useState)(user.course);
	const [occupation, setOccupation] = (0, import_react.useState)(user.occupation);
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	async function submit(event) {
		event.preventDefault();
		setPending(true);
		try {
			await updateUser({ data: {
				userId: user.userId,
				name,
				institution,
				phone,
				course,
				occupation
			} });
			onSaved();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível salvar.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: `Editar ${user.name}`,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => void submit(event),
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nome",
					value: name,
					onChange: setName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["E-mail: ", user.email]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Instituição",
					value: institution,
					onChange: setInstitution
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Telefone",
					value: phone,
					onChange: setPhone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Curso",
					value: course,
					onChange: setCourse
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Cargo",
					value: occupation,
					onChange: setOccupation
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: pending,
					className: "h-11 w-full rounded-control bg-brand text-sm font-semibold text-navy-950",
					children: pending ? "Salvando…" : "Salvar"
				})
			]
		})
	});
}
function RoleDialog({ user, self, onClose, onSaved }) {
	const [role, setRole] = (0, import_react.useState)(user.role === "administrador" ? "administrador" : user.role);
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const locked = user.role === "administrador" || self;
	async function submit(event) {
		event.preventDefault();
		setPending(true);
		try {
			await updateUser({ data: {
				userId: user.userId,
				role
			} });
			onSaved();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível atualizar o papel.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Permissões",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => void submit(event),
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: user.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: ["Papel", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: role,
						disabled: locked,
						onChange: (event) => setRole(event.target.value),
						className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "comum",
								children: "Comum"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "pesquisador",
								children: "Pesquisador"
							}),
							user.role === "administrador" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "administrador",
								children: "Administrador"
							}) : null
						]
					})]
				}),
				locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: self ? "Você não pode alterar o próprio papel." : "O administrador designado permanece com este papel."
				}) : null,
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: pending || locked,
					className: "h-11 w-full rounded-control bg-brand text-sm font-semibold text-navy-950 disabled:opacity-50",
					children: pending ? "Salvando…" : "Salvar papel"
				})
			]
		})
	});
}
function MenuDialog({ user, self, onClose, onSaved }) {
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const next = user.status === "ativo" ? "inativo" : "ativo";
	const blocked = self || user.role === "administrador";
	async function toggle() {
		setPending(true);
		try {
			await updateUser({ data: {
				userId: user.userId,
				status: next
			} });
			onSaved();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível alterar o status.");
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: user.name,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: user.email
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: pending || blocked,
				onClick: () => void toggle(),
				className: "mt-4 h-11 w-full rounded-control border border-line text-sm font-semibold disabled:opacity-50",
				children: pending ? "Salvando…" : next === "inativo" ? "Desativar usuário" : "Reativar usuário"
			}),
			blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-muted",
				children: "Esta conta não pode ser desativada."
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: error
			}) : null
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
