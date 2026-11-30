import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as FREQUENCY_OPTIONS, i as FORECAST, l as REGION_OPTIONS, n as ALERTS, r as CURRENT, u as REGION_RISK } from "./domain-Hq6TPe5z.mjs";
import { _ as updateMyProfile, o as databaseSummary } from "./profile-api-Cny0H-Ml.mjs";
import { F as Database, S as Map, q as Bell } from "../_libs/lucide-react.mjs";
import { i as LevelBadge } from "./sign-out-corner-DWRIbpNJ.mjs";
import { r as useProfile } from "./shell-BnXZ8TyK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/modules-BeTBakPN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HomeView() {
	const { profile } = useProfile();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-2xl font-semibold",
				children: ["Olá, ", profile.name.split(" ")[0]]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Painel da Região Metropolitana de Fortaleza. Precipitação atual ",
					CURRENT.rain,
					", risco ",
					CURRENT.risk,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Risco agora",
						value: CURRENT.risk
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Chuva",
						value: CURRENT.rain
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Alertas ativos",
						value: String(ALERTS.length)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/mapa",
					className: "inline-flex h-11 items-center gap-2 rounded-control bg-brand px-4 text-sm font-semibold text-navy-950",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, { className: "size-4" }), "Abrir mapa de alertas"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/alertas",
					className: "inline-flex h-11 items-center gap-2 rounded-control border border-line px-4 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), "Ver alertas"]
				})]
			})
		]
	});
}
function ForecastView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Previsões"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Janela operacional do modelo para as próximas horas na RMF."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-3",
				children: FORECAST.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between rounded-shell border border-line bg-navy-900 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold tabular-nums",
							children: slot.hour
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [slot.mm, " mm/h"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, { level: slot.level })
					]
				}, slot.hour))
			})
		]
	});
}
function AlertsView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Alertas"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [ALERTS.length, " alertas ativos no cenário operacional."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-3",
				children: ALERTS.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-shell border border-line bg-navy-900 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: alert.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, { level: alert.level })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-brand",
							children: alert.area
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: alert.detail
						})
					]
				}, alert.id))
			})
		]
	});
}
function DataView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Dados e Gráficos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Risco relativo por município no cenário atual."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-4",
				children: REGION_RISK.map((region) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: region.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [region.pct, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 rounded-full bg-navy-700",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-brand",
						style: { width: `${region.pct}%` }
					})
				})] }, region.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/radar-inset.jpg",
				alt: "Recorte de radar com bandas de precipitação",
				className: "mt-6 aspect-video w-full rounded-shell object-cover"
			})
		]
	});
}
function DatabaseView() {
	const [summary, setSummary] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		databaseSummary().then((value) => {
			if (!cancel) setSummary(value);
		}).catch((cause) => {
			if (!cancel) setError(cause instanceof Error ? cause.message : "Falha ao consultar");
		});
		return () => {
			cancel = true;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "flex items-center gap-2 font-display text-2xl font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "size-6 text-brand" }), "Base de Dados - Esquema & Informações"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "O cadastro de usuários e o registro de protocolos ficam no PostgreSQL do sistema. A arquitetura da solução prevê PostGIS para a camada geoespacial e os fluxos GPM/NASA e NOAA."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3 sm:grid-cols-3",
				children: [
					summary?.admin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Usuários",
						value: String(summary.users)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Seu cadastro",
						value: "1"
					}),
					summary?.admin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Contas vinculadas",
						value: String(summary.linked)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Papel",
						value: "restrito"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Protocolos",
						value: summary ? String(summary.activations) : "…"
					})
				]
			})
		]
	});
}
function SettingsView() {
	const { profile, setProfile } = useProfile();
	const [note, setNote] = (0, import_react.useState)(null);
	async function save(patch) {
		const next = await updateMyProfile({ data: patch });
		setProfile(next);
		setNote("Preferências atualizadas.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Configurações"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Região monitorada e como você recebe alertas."
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-ok",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-5 block text-sm",
				children: ["Região", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: profile.region,
					onChange: (event) => void save({ region: event.target.value }),
					className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-900 px-3",
					children: REGION_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: ["Frequência de alertas", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: profile.alertFrequency,
					onChange: (event) => void save({ alertFrequency: event.target.value }),
					className: "mt-1 h-11 w-full rounded-control border border-line bg-navy-900 px-3",
					children: FREQUENCY_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xs text-faint",
				children: "APS 2026.2 · IFCE Campus Maracanaú · Projeto acadêmico"
			})
		]
	});
}
function Card({ title, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-shell border border-line bg-navy-900 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-display text-2xl font-semibold tabular-nums",
			children: value
		})]
	});
}
//#endregion
export { HomeView as a, ForecastView as i, DataView as n, SettingsView as o, DatabaseView as r, AlertsView as t };
