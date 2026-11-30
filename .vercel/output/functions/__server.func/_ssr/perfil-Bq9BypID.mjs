import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as FREQUENCY_OPTIONS, d as ROLE_LABEL, l as REGION_OPTIONS, m as formatWhen, s as LANGUAGE_OPTIONS } from "./domain-Hq6TPe5z.mjs";
import { _ as updateMyProfile, f as refreshPhoto, p as replaceMyPhoto } from "./profile-api-Cny0H-Ml.mjs";
import { B as ChartColumn, C as MapPin, D as Languages, H as Calendar, U as Building2, V as Camera, W as Briefcase, i as UserRound, j as GraduationCap, k as KeyRound, q as Bell, u as Shield, v as Phone, w as Mail, y as Pencil } from "../_libs/lucide-react.mjs";
import { a as RoleBadge, c as cn, t as Avatar } from "./sign-out-corner-DWRIbpNJ.mjs";
import { n as RequireProfile, r as useProfile, t as AppShell } from "./shell-BnXZ8TyK.mjs";
import { n as readProfilePhoto, t as PHOTO_HINT } from "./profile-photo-xeDrvpIv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/perfil-Bq9BypID.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfileView() {
	const { profile, setProfile } = useProfile();
	const [note, setNote] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [photoOpen, setPhotoOpen] = (0, import_react.useState)(false);
	const [photoError, setPhotoError] = (0, import_react.useState)(null);
	const [security, setSecurity] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	async function save(patch) {
		setError(null);
		setNote(null);
		setPending(true);
		try {
			const next = await updateMyProfile({ data: patch });
			setProfile(next);
			setNote("Alterações salvas.");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível salvar.");
		} finally {
			setPending(false);
		}
	}
	async function pullPhoto() {
		setPending(true);
		setError(null);
		try {
			const next = await refreshPhoto();
			setProfile(next);
			setPhotoOpen(false);
			setNote("Foto atualizada a partir da conta Google.");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível atualizar a foto.");
		} finally {
			setPending(false);
		}
	}
	const handle = profile.email.split("@")[0] ?? "usuario";
	const notifyLabel = profile.notifyEmail || profile.notifyPush ? "Ativas" : "Desativadas";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-control bg-brand/15 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold",
					children: "Meu Perfil"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Gerencie suas informações pessoais, preferências e configurações de conta."
				})] })]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-ok",
				children: note
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-danger",
				children: error
			}) : null,
			pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-muted",
				children: "Salvando…"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-shell border border-line bg-navy-900 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: profile.name,
									imageUrl: profile.imageUrl,
									className: "size-24 text-xl"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-semibold",
											children: profile.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleBadge, { role: profile.role })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 flex items-center gap-2 text-sm text-muted",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: profile.email
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 flex items-center gap-2 text-sm text-muted",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4 text-brand" }),
												"@",
												handle
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 flex items-center gap-2 text-sm text-muted",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4 text-brand" }),
												"Membro desde ",
												formatWhen(profile.memberSince, false)
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setPhotoError(null);
									setPhotoOpen(true);
								},
								className: "mt-4 inline-flex h-11 items-center gap-2 rounded-control border border-brand/40 px-3 text-sm font-semibold text-brand",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4" }), "Alterar foto"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted",
								children: PHOTO_HINT
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-shell border border-line bg-navy-900 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								icon: Shield,
								label: "Nível de Acesso",
								value: ROLE_LABEL[profile.role]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								icon: MapPin,
								label: "Região de Interesse",
								value: "RMF (CE)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								icon: Bell,
								label: "Notificações",
								value: notifyLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								icon: ChartColumn,
								label: "Último acesso",
								value: formatWhen(profile.lastAccess, true)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-shell border border-line bg-navy-900 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mb-3 flex items-center gap-2 font-display text-lg font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-brand" }), "Informações Pessoais"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: UserRound,
								label: "Nome completo",
								value: profile.name,
								onSave: (name) => save({ name })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: Mail,
								label: "E-mail",
								value: profile.email,
								locked: true,
								hint: "O e-mail vem da conta Google e define o seu papel."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: Phone,
								label: "Telefone",
								value: profile.phone,
								placeholder: "Não informado",
								onSave: (phone) => save({ phone })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: Building2,
								label: "Instituição",
								value: profile.institution,
								onSave: (institution) => save({ institution })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: GraduationCap,
								label: "Curso",
								value: profile.course,
								placeholder: "Não informado",
								onSave: (course) => save({ course })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								icon: Briefcase,
								label: "Cargo / Ocupação",
								value: profile.occupation,
								placeholder: "Não informado",
								onSave: (occupation) => save({ occupation })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-shell border border-line bg-navy-900 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-3 flex items-center gap-2 font-display text-lg font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsIcon, {}), "Preferências"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-3 block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mb-1 flex items-center gap-2 text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-brand" }), "Região de Monitoramento"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: profile.region,
										onChange: (event) => void save({ region: event.target.value }),
										className: "h-11 w-full rounded-control border border-line bg-navy-850 px-3",
										children: REGION_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-3 block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mb-1 flex items-center gap-2 text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "size-4 text-brand" }), "Idiomas"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: profile.language,
										onChange: (event) => void save({ language: event.target.value }),
										className: "h-11 w-full rounded-control border border-line bg-navy-850 px-3",
										children: LANGUAGE_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									label: "Notificações por E-mail",
									checked: profile.notifyEmail,
									onChange: (notifyEmail) => void save({ notifyEmail })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									label: "Notificações por Push (Web)",
									checked: profile.notifyPush,
									onChange: (notifyPush) => void save({ notifyPush })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-3 block text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1 block text-muted",
										children: "Frequência de Alertas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: profile.alertFrequency,
										onChange: (event) => void save({ alertFrequency: event.target.value }),
										className: "h-11 w-full rounded-control border border-line bg-navy-850 px-3",
										children: FREQUENCY_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-shell border border-line bg-navy-900 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-3 flex items-center gap-2 font-display text-lg font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5 text-brand" }), "Segurança"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSecurity(security === "senha" ? null : "senha"),
									className: "flex h-11 w-full items-center gap-2 text-left text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4 text-brand" }), "Alterar senha"]
								}),
								security === "senha" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 text-sm text-muted",
									children: "Sua senha é gerenciada pela conta Google. Altere-a nas configurações de segurança do Google."
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSecurity(security === "2fa" ? null : "2fa"),
									className: "flex h-11 w-full items-center justify-between text-left text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4 text-brand" }), "Autenticação em duas etapas (2FA)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-brand",
										children: "Via Google"
									})]
								}),
								security === "2fa" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "A verificação em duas etapas fica na conta Google usada para entrar. O F-PluvIA não guarda senha própria."
								}) : null
							]
						})]
					})
				]
			}),
			photoOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-navy-950/70 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					className: "w-full max-w-md rounded-shell border border-line bg-navy-900 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Foto de perfil"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: [PHOTO_HINT, " O arquivo é conferido antes de substituir a foto do cadastro."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-4 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-control border border-line text-sm font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-brand" }),
								"Escolher JPG ou PNG",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: ".jpg,.jpeg,.png,image/jpeg,image/png",
									className: "sr-only",
									onChange: (event) => {
										const file = event.target.files?.[0];
										event.target.value = "";
										if (!file) return;
										setPhotoError(null);
										setPending(true);
										readProfilePhoto(file).then((imageUrl) => replaceMyPhoto({ data: { imageUrl } })).then((next) => {
											setProfile(next);
											setPhotoOpen(false);
											setNote("Foto atualizada no cadastro.");
										}).catch((cause) => {
											setPhotoError(cause instanceof Error ? cause.message : "Não foi possível atualizar a foto.");
										}).finally(() => setPending(false));
									}
								})
							]
						}),
						photoError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-danger",
							role: "alert",
							children: photoError
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPhotoOpen(false),
								className: "h-11 rounded-control border border-line px-4 text-sm",
								children: "Fechar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void pullPhoto(),
								className: "h-11 rounded-control bg-brand px-4 text-sm font-semibold text-navy-950",
								children: "Atualizar da conta Google"
							})]
						})
					]
				})
			}) : null
		]
	});
}
function SettingsIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "size-5 text-brand",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" })]
	});
}
function Info({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-start gap-3 border-b border-line py-3 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mt-0.5 size-4 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-sm font-semibold",
			children: value
		})] })]
	});
}
function Field({ icon: Icon, label, value, placeholder, locked, hint, onSave }) {
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(value);
	const [openHint, setOpenHint] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-line py-3 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0 text-brand" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-36 shrink-0 text-sm text-muted",
					children: label
				}),
				editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (event) => setDraft(event.target.value),
					onKeyDown: (event) => {
						if (event.key === "Enter" && onSave) {
							onSave(draft);
							setEditing(false);
						}
					},
					className: "h-10 min-w-0 flex-1 rounded-nest border border-line bg-navy-850 px-2 text-sm",
					"aria-label": label
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 flex-1 truncate text-sm",
					children: value || placeholder
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": locked ? `Sobre ${label}` : `Editar ${label}`,
					onClick: () => {
						if (locked) {
							setOpenHint((open) => !open);
							return;
						}
						if (editing && onSave) onSave(draft);
						else setDraft(value);
						setEditing((open) => !open);
					},
					className: "grid size-9 place-items-center rounded-nest text-brand",
					children: editing ? "Ok" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
				})
			]
		}), openHint && hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 pl-7 text-xs text-muted",
			children: hint
		}) : null]
	});
}
function Toggle({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": checked,
			onClick: () => onChange(!checked),
			className: cn("flex h-7 w-12 items-center rounded-full p-1", checked ? "bg-brand" : "bg-navy-600"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-5 rounded-full bg-paper", checked && "translate-x-5") })
		})]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequireProfile, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileView, {}) }) });
}
//#endregion
export { Page as component };
