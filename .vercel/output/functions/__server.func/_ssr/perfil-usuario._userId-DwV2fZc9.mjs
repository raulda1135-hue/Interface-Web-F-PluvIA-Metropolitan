import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as ROLE_LABEL, l as REGION_OPTIONS, s as LANGUAGE_OPTIONS } from "./domain-Hq6TPe5z.mjs";
import { c as getManagedUser, v as updateUser } from "./profile-api-Cny0H-Ml.mjs";
import { V as Camera, i as UserRound } from "../_libs/lucide-react.mjs";
import { n as Route$1 } from "./router-BGQnnt02.mjs";
import { a as RoleBadge, t as Avatar } from "./sign-out-corner-DWRIbpNJ.mjs";
import { n as RequireProfile, t as AppShell } from "./shell-BnXZ8TyK.mjs";
import { n as readProfilePhoto, t as PHOTO_HINT } from "./profile-photo-xeDrvpIv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/perfil-usuario._userId-DwV2fZc9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ManagedProfile({ userId }) {
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [institution, setInstitution] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [course, setCourse] = (0, import_react.useState)("");
	const [occupation, setOccupation] = (0, import_react.useState)("");
	const [region, setRegion] = (0, import_react.useState)(REGION_OPTIONS[0]);
	const [language, setLanguage] = (0, import_react.useState)(LANGUAGE_OPTIONS[0]);
	const [role, setRole] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)(null);
	const [imageFile, setImageFile] = (0, import_react.useState)(void 0);
	const [photoError, setPhotoError] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		getManagedUser({ data: { userId } }).then((profile) => {
			if (cancel) return;
			setName(profile.name);
			setEmail(profile.email);
			setInstitution(profile.institution);
			setPhone(profile.phone);
			setCourse(profile.course);
			setOccupation(profile.occupation);
			setRegion(profile.region);
			setLanguage(profile.language);
			setRole(profile.role);
			setImageUrl(profile.imageUrl);
			setLoading(false);
		}).catch((cause) => {
			if (cancel) return;
			setError(cause instanceof Error ? cause.message : "Usuário não encontrado");
			setLoading(false);
		});
		return () => {
			cancel = true;
		};
	}, [userId]);
	function onFile(file) {
		setNote(null);
		setPhotoError(null);
		if (!file) return;
		readProfilePhoto(file).then((result) => {
			setImageFile(result);
			setImageUrl(result);
			setPhotoError(null);
		}).catch((cause) => {
			setImageFile(void 0);
			setPhotoError(cause instanceof Error ? cause.message : "Não foi possível ler a imagem.");
		});
	}
	async function submit(event) {
		event.preventDefault();
		if (photoError) return;
		setPending(true);
		setError(null);
		setNote(null);
		try {
			await updateUser({ data: {
				userId,
				name,
				institution,
				phone,
				course,
				occupation,
				region,
				language,
				...imageFile !== void 0 ? { imageUrl: imageFile } : {}
			} });
			setNote("Alterações salvas no banco de dados.");
			setImageFile(void 0);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível salvar.");
		} finally {
			setPending(false);
		}
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Carregando perfil…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-control bg-brand/15 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold",
					children: "Perfil de Usuário"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Edite os dados de texto e a foto deste cadastro."
				})] })]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-danger",
				children: error
			}) : null,
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-ok",
				children: note
			}) : null,
			!email && error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/usuarios",
				className: "text-sm font-semibold text-brand",
				children: "Voltar para Gerenciar Usuários"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (event) => void submit(event),
				className: "space-y-4 rounded-shell border border-line bg-navy-900 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: name || "Usuário",
							imageUrl,
							className: "size-20 text-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							role ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleBadge, { role: role in ROLE_LABEL ? role : "comum" }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-3 flex h-11 cursor-pointer items-center gap-2 rounded-control border border-line px-3 text-sm font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-brand" }),
									"Trocar foto",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: ".jpg,.jpeg,.png,image/jpeg,image/png",
										className: "sr-only",
										onChange: (event) => onFile(event.target.files?.[0])
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 max-w-xs text-xs text-muted",
								children: [PHOTO_HINT, " A nova imagem substitui a foto já cadastrada."]
							}),
							photoError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-xs text-sm text-danger",
								role: "alert",
								children: photoError
							}) : null
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Nome completo",
						value: name,
						onChange: setName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["E-mail", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: email,
							readOnly: true,
							className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3 text-muted"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Instituição",
						value: institution,
						onChange: setInstitution
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Telefone",
						value: phone,
						onChange: setPhone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Curso",
						value: course,
						onChange: setCourse
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Cargo / Ocupação",
						value: occupation,
						onChange: setOccupation
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["Região", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: region,
							onChange: (event) => setRegion(event.target.value),
							className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3",
							children: REGION_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["Idioma", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: language,
							onChange: (event) => setLanguage(event.target.value),
							className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-850 px-3",
							children: LANGUAGE_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-faint",
						children: [
							"Tipo atual: ",
							role ? ROLE_LABEL[role in ROLE_LABEL ? role : "comum"] : "—",
							". O tipo muda em Gerenciar Usuários."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: pending,
							className: "h-11 rounded-control bg-brand px-4 text-sm font-semibold text-navy-950 disabled:opacity-70",
							children: pending ? "Salvando…" : "Salvar alterações"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void navigate({ to: "/usuarios" }),
							className: "h-11 rounded-control border border-line px-4 text-sm font-semibold",
							children: "Voltar"
						})]
					})
				]
			})
		]
	});
}
function TextField({ label, value, onChange }) {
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
	const { userId } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequireProfile, {
		admin: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManagedProfile, { userId }) })
	});
}
//#endregion
export { Page as component };
