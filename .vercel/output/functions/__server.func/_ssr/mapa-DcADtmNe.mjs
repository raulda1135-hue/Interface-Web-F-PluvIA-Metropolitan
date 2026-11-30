import { o as __toESM } from "../_runtime.mjs";
import { Z as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as MARKERS, i as FORECAST, m as formatWhen, n as ALERTS, o as HOURLY, r as CURRENT, u as REGION_RISK } from "./domain-Hq6TPe5z.mjs";
import { n as activateEmergency, u as latestActivation } from "./profile-api-Cny0H-Ml.mjs";
import { C as MapPin, F as Database, G as Brain, J as Activity, L as CloudRain, M as Globe, P as Droplets, a as TriangleAlert, d as ShieldCheck, g as Radio, h as Satellite, o as Target, q as Bell } from "../_libs/lucide-react.mjs";
import { c as cn, i as LevelBadge, s as Wordmark } from "./sign-out-corner-DWRIbpNJ.mjs";
import { n as RequireProfile, r as useProfile } from "./shell-BnXZ8TyK.mjs";
import { a as Cell, i as Bar, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mapa-DcADtmNe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function rainFill(mm) {
	if (mm >= 100) return "var(--color-rain-peak)";
	if (mm >= 70) return "var(--color-rain-high)";
	if (mm >= 40) return "var(--color-rain-mid)";
	return "var(--color-rain-low)";
}
function MapDashboard() {
	const { profile } = useProfile();
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const [selected, setSelected] = (0, import_react.useState)(MARKERS[0]);
	const [activation, setActivation] = (0, import_react.useState)(null);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => setMounted(true), []);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 3e4);
		return () => window.clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		latestActivation().then((row) => {
			if (!cancel) setActivation(row);
		}).catch(() => void 0);
		return () => {
			cancel = true;
		};
	}, []);
	const clock = new Intl.DateTimeFormat("pt-BR", {
		timeZone: "America/Fortaleza",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(now);
	async function confirmActivation() {
		setPending(true);
		setError(null);
		try {
			const row = await activateEmergency();
			setActivation(row);
			setConfirm(false);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Não foi possível acionar os protocolos.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-navy-950 pb-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line bg-navy-900 px-4 py-4 lg:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hidden max-w-xs border-l border-line pl-4 text-sm text-muted sm:block",
								children: "Sistema Inteligente de Previsão de Precipitação e Alerta de Inundações"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-md text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold tracking-wide text-ink",
									children: "APS 2026.2 - IFCE MARACANAÚ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "por RAUL S PINHEIRO"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs leading-relaxed text-muted",
									children: "Uma solução que combina dados de satélite e modelos de IA para melhorar a previsão de precipitação e fortalecer sistemas de alerta de inundações na Região Metropolitana de Fortaleza."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/perfil",
							className: "text-sm font-semibold text-brand",
							children: profile.name
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoTile, {
							icon: CloudRain,
							title: "Previsão Climática",
							text: "Modelo de IA aplicado à previsão de chuvas intensas e eventos extremos."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoTile, {
							icon: Target,
							title: "Foco Regional",
							text: "Aplicação direcionada à RMF (CE) para alertas de inundação."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoTile, {
							icon: Satellite,
							title: "Integração Tecnológica",
							text: "Dados NOAA/GPM-NASA e IA (LLM, Transformers, VQGAN, CNN)."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ops-grid p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 text-sm font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-4 text-ok" }), "Monitoramento em Tempo Real"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-muted",
										children: clock
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-ok/15 px-2 py-1 font-semibold text-ok",
										children: CURRENT.status
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "mt-3 space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
											icon: Droplets,
											label: "Precipitação Atual",
											value: CURRENT.rain
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
											icon: TriangleAlert,
											label: "Risco de Inundação",
											value: CURRENT.risk,
											warn: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
											icon: MapPin,
											label: "Região em Atenção",
											value: CURRENT.region
										})
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold",
								children: "Precipitação (últimas 24h)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 h-36",
								children: mounted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: [...HOURLY],
										barCategoryGap: 3,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "hour",
												tick: {
													fill: "var(--color-faint)",
													fontSize: 10
												},
												interval: 2,
												axisLine: false,
												tickLine: false
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { hide: true }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												cursor: { fill: "transparent" },
												contentStyle: {
													background: "var(--color-navy-800)",
													border: "1px solid var(--color-line)",
													borderRadius: 12,
													color: "var(--color-ink)"
												},
												formatter: (value) => [`${value} mm/h`, "Precipitação"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "mm",
												radius: [
													3,
													3,
													0,
													0
												],
												children: HOURLY.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: rainFill(row.mm) }, row.hour))
											})
										]
									})
								}) : null
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 text-sm font-semibold",
								children: "Previsão para as próximas horas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: FORECAST.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "size-4 text-brand" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-10 tabular-nums",
											children: slot.hour
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex-1 tabular-nums",
											children: [slot.mm, " mm/h"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, { level: slot.level })
									]
								}, slot.hour))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 text-sm font-semibold",
								children: "Imagem de Satélite (GPM/NASA + NOAA)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/radar-inset.jpg",
								alt: "Imagem de satélite com intensidade de precipitação sobre o litoral",
								className: "aspect-video w-full rounded-panel object-cover"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative min-h-80 overflow-hidden rounded-shell border border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/rmf-radar.jpg",
								alt: "Mapa de precipitação da Região Metropolitana de Fortaleza",
								className: "absolute inset-0 size-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-navy-950/15" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "absolute right-4 top-4 text-sm font-semibold text-paper drop-shadow",
								children: "Oceano Atlântico"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "absolute left-1/2 top-[42%] -translate-x-1/2 font-display text-sm font-semibold tracking-wide text-paper drop-shadow",
								children: "FORTALEZA"
							}),
							MARKERS.map((marker) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								style: {
									left: marker.left,
									top: marker.top
								},
								onClick: () => setSelected(marker),
								className: cn("absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/40", marker.kind === "alerta" && "bg-danger", marker.kind === "atencao" && "bg-warn", marker.kind === "monitor" && "bg-ok", selected?.id === marker.id && "ring-2 ring-paper"),
								"aria-label": marker.name,
								children: marker.kind === "alerta" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-paper" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: cn("size-4", marker.kind === "atencao" ? "text-navy-950" : "text-navy-950") })
							}, marker.id)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute left-3 top-3 rounded-panel border border-line bg-navy-950/80 p-3 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-2 font-semibold",
										children: "Legenda"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted",
										children: "RMF"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-sm bg-danger" }), " Alerta de inundação"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-sm bg-warn" }), " Atenção"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-sm bg-ok" }), " Monitoramento"]
									})
								]
							}),
							selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "absolute bottom-16 left-3 right-3 rounded-panel bg-navy-950/80 px-3 py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: selected.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [
										" ",
										"· ",
										selected.kind === "alerta" ? "Alerta de inundação" : selected.kind === "atencao" ? "Atenção" : "Monitoramento"
									]
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-3 left-3 right-3 rounded-panel bg-navy-950/85 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold",
										children: "Intensidade da Precipitação (mm/h)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "precip-scale mt-2 h-2 rounded-full" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 flex justify-between text-xs tabular-nums text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "10" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "25" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "75" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100+" })
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-shell border border-danger/50 bg-danger p-4 text-paper",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "flex items-center gap-2 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), "ALERTA DE INUNDAÇÃO"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-display text-xl font-semibold",
										children: "Risco Alto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm",
										children: ALERTS[0].detail
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setConfirm(true),
										className: "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-control bg-navy-950 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), "Ativar protocolos de emergência"]
									}),
									activation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs",
										children: [
											"Último acionamento: ",
											formatWhen(activation.at, true),
											" · ",
											activation.actorName
										]
									}) : null,
									error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs",
										children: error
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 text-sm font-semibold",
								children: "Risco por Regiões (RMF)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-3",
								children: REGION_RISK.map((region) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1 flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: region.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: region.level
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-navy-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("h-2 rounded-full", region.level === "Alto" && "bg-danger", region.level === "Médio" && "bg-warn", region.level === "Baixo" && "bg-ok"),
										style: { width: `${region.pct}%` }
									})
								})] }, region.name))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mb-3 flex items-center gap-2 text-sm font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Satellite, { className: "size-4 text-brand" }), "Dados de Satélite"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 text-center text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-panel border border-line p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "mx-auto size-8 text-brand" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-semibold",
											children: "GPM/NASA"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted",
											children: "Precipitação"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-panel border border-line p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "mx-auto size-8 text-brand" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-semibold",
											children: "NOAA"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted",
											children: "Micro-ondas passivos"
										})
									]
								})]
							})] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3 px-3 pb-3 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 text-sm font-semibold",
						children: "Tecnologias Utilizadas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [
							["Back-end robusto", "Java 21, Spring Boot, Spring Security + JWT, API REST"],
							["Banco geoespacial", "PostgreSQL e PostGIS"],
							["Modelo de IA", "Python, Transformers / LLM, VQGAN / CNN"],
							["Dados climáticos", "GPM (NASA) e NOAA"],
							["Qualidade", "JUnit, Mockito, Testcontainers, OpenAPI"]
						].map(([title, detail], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-panel border border-line p-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-brand",
								children: [
									index + 1,
									". ",
									title
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-muted",
								children: detail
							})]
						}, title))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-3 flex items-center gap-2 text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "size-4 text-brand" }), "Diferenciais da Solução"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-sm",
						children: [
							"Foco localizado na RMF",
							"Integração multissensorial (NOAA + GPM/NASA)",
							"IA moderna: VQGAN, Transformer, LLM e CNN",
							"Previsões com intervalo de confiança",
							"Estrutura web, banco, APIs e segurança"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-ok" }), item]
						}, item))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mb-3 flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-4 text-brand" }), "Objetivo"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted",
							children: "Aprimorar a capacidade de previsão e detecção de eventos pluviométricos extremos para suporte a alertas de risco de inundação em áreas vulneráveis da Região Metropolitana de Fortaleza."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "size-4 text-brand" }), "RMF mais preparada, mais segura."]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex flex-wrap items-center justify-center gap-2 px-4 py-4 text-xs text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dados de Satélite + Inteligência Artificial" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "→"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monitoramento" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "→"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previsão" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "→"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alertas" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "→"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Proteção de vidas" })
				]
			}),
			confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-navy-950/70 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "proto-title",
					className: "w-full max-w-md rounded-shell border border-line bg-navy-900 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "proto-title",
							className: "font-display text-lg font-semibold",
							children: "Acionar protocolos?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: [
								"Isso registra um acionamento de emergência para a RMF em nome de ",
								profile.name,
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirm(false),
								className: "h-11 rounded-control border border-line px-4 text-sm",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pending,
								onClick: () => void confirmActivation(),
								className: "h-11 rounded-control bg-danger px-4 text-sm font-semibold text-paper disabled:opacity-70",
								children: pending ? "Registrando…" : "Acionar"
							})]
						})
					]
				})
			}) : null
		]
	});
}
function Panel({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "rounded-shell border border-line bg-navy-900 p-4",
		children
	});
}
function InfoTile({ icon: Icon, title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-panel border border-line bg-navy-850 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "flex items-center gap-2 text-sm font-semibold",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-brand" }), title]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs leading-relaxed text-muted",
			children: text
		})]
	});
}
function Metric({ icon: Icon, label, value, warn = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 rounded-panel bg-navy-850 px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
			className: "flex items-center gap-2 text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4", warn ? "text-danger" : "text-brand") }), label]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-semibold tabular-nums",
			children: value
		})]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequireProfile, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapDashboard, {}) });
}
//#endregion
export { Page as component };
