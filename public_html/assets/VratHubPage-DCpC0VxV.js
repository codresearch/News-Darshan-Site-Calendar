import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { Ct as ChevronUp, Dt as Check, Et as ChevronDown, Gt as require_react, It as BookOpen, R as Moon, bt as CircleCheck, g as Sparkles, mt as Copy, ot as Flame, p as Sun } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { B as getPakshaLocalized, H as getWeekdayLocalized, U as AMAVASYA_2027, V as getUIText, Z as PURNIMA_2027, a as SANKASHTI_CHATURTHI, c as SPECIAL_DEITY_VRATS, i as PRADOSHAM_DATES, l as VINAYAKA_CHATURTHI, n as DWADASHI_MAHADWADASHI, o as SATYANARAYANA_PURNIMA_VRAT, q as EKADASHI_2027, r as NAVAGRAHA_WEEKDAYS_FASTING, s as SHIVA_VRAT_CALENDAR, t as DEITIES_WEEKDAYS_FASTING } from "./panchang-data-CwXgvP3C.js";
import { b as AdSlot, i as MonthlyVratSection, s as ShareButtons, y as Breadcrumbs } from "./index-BeaJCElR.js";
// src/components/DeityVratsDirectory.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DeityVratsDirectory({ currentLang = "en", onNavigate, initialSelectedId }) {
	const [selectedDeityFilter, setSelectedDeityFilter] = (0, import_react.useState)("all");
	const [expandedItemId, setExpandedItemId] = (0, import_react.useState)(initialSelectedId || "sankashti-chaturthi");
	const [copiedMantra, setCopiedMantra] = (0, import_react.useState)(null);
	const isHindi = currentLang === "hi";
	const isMarathi = currentLang === "mr";
	const filteredObservances = [
		SANKASHTI_CHATURTHI,
		VINAYAKA_CHATURTHI,
		PRADOSHAM_DATES,
		DWADASHI_MAHADWADASHI,
		SHIVA_VRAT_CALENDAR,
		SATYANARAYANA_PURNIMA_VRAT,
		...SPECIAL_DEITY_VRATS
	].filter((item) => {
		if (selectedDeityFilter === "all") return true;
		if (selectedDeityFilter === "ganesha") return item.deity.toLowerCase().includes("vinayaka") || item.deity.toLowerCase().includes("ganesh");
		if (selectedDeityFilter === "shiva") return item.deity.toLowerCase().includes("shiva") || item.deity.toLowerCase().includes("bhairava");
		if (selectedDeityFilter === "vishnu") return item.deity.toLowerCase().includes("vishnu") || item.deity.toLowerCase().includes("krishna") || item.deity.toLowerCase().includes("satyanarayan");
		if (selectedDeityFilter === "devi") return item.deity.toLowerCase().includes("durga") || item.deity.toLowerCase().includes("gauri") || item.deity.toLowerCase().includes("shitala");
		if (selectedDeityFilter === "graha") return item.deity.toLowerCase().includes("surya") || item.deity.toLowerCase().includes("chandra") || item.id.includes("rohini");
		return true;
	});
	const handleCopy = (id, text) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(text);
			setCopiedMantra(id);
			setTimeout(() => setCopiedMantra(null), 2e3);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-amber-600/30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-3 border border-amber-400/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वैदिक देव-देवता व्रत व उपवास दिनदर्शिका २०२७" : isHindi ? "वैदिक देवी-देवता व्रत एवं उपवास पंचांग २०२७" : "Vedic Deity & Observance Fasting Calendar 2027" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl sm:text-3xl font-serif font-bold text-amber-100",
						children: isMarathi ? "सर्व देवता व्रत, तिथी व उपवास वेळापत्रक २०२७" : isHindi ? "समस्त देवी-देवता व्रत, तिथियां एवं उपवास नियम २०२७" : "Complete Hindu Deities & Sacred Vrat Directory 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-300 mt-2 max-w-3xl leading-relaxed",
						children: isMarathi ? "संकष्टी चतुर्थी, विनायक चतुर्थी, प्रदोष, महाद्वादशी, मासिक शिवरात्र, सावन सोमवार, श्री सत्यनारायण व्रत, स्कन्द षष्ठी, कार्तिका दीपम, श्राद्ध, दुर्गाष्टमी, कालाष्टमी, रोहिणी व्रत, सूर्य संक्रांती, चंद्र दर्शन, मंगळागौर, इष्टी-अन्वाधान, इस्कॉन एकादशी, दशावतार व चातुर्मास." : isHindi ? "संकष्टी चतुर्थी, विनायक चतुर्थी, प्रदोष, महाद्वादशी, मासिक शिवरात्रि, सावन सोमवार, श्री सत्यनारायण कथा, नवग्रह वार व्रत, स्कन्द षष्ठी, कार्तिगै दीपम, श्राद्ध तिथियां, दुर्गाष्टमी, कालाष्टमी, रोहिणी व्रत, संक्रांति, चन्द्र दर्शन, मंगला गौरी, इष्टि-अन्वाधान, इस्कॉन एकादशी, दशावतार एवं चातुर्मास।" : "Authentic 2027 schedules, puja vidhi, dietary restrictions, and scriptural mantras for Sankashti Chaturthi, Pradosham, Mahadwadashi, Masik Shivaratri, Sawan Somwar, Satyanarayan Vrat, Navagraha Fasting, Skanda Sashti, Shradh, Durgashtami, Kalashtami, Rohini Vrat, Sankranti, Chandra Darshan, Mangala Gauri, Ishti-Anvadhan, and Chaturmasa."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: [
							{
								id: "all",
								label: isHindi ? "सभी व्रत (All)" : "All Vrats"
							},
							{
								id: "ganesha",
								label: isHindi ? "भगवान गणेश (Lord Vinayaka)" : "Lord Ganesha (Vinayaka)"
							},
							{
								id: "shiva",
								label: isHindi ? "भगवान शिव व भैरव (Lord Shiva)" : "Lord Shiva & Bhairava"
							},
							{
								id: "vishnu",
								label: isHindi ? "भगवान विष्णु व कृष्ण (Lord Vishnu)" : "Lord Vishnu & Krishna"
							},
							{
								id: "devi",
								label: isHindi ? "देवी दुर्गा व गौरी (Goddess Shakti)" : "Goddess Durga & Gauri"
							},
							{
								id: "graha",
								label: isHindi ? "सूर्य, चन्द्र व नवग्रह (Planets)" : "Surya, Chandra & Grahas"
							}
						].map((btn) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedDeityFilter(btn.id),
							className: `px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${selectedDeityFilter === btn.id ? "bg-amber-400 text-stone-950 shadow-md font-bold" : "bg-stone-800/80 text-stone-200 hover:bg-stone-700 border border-stone-600"}`,
							children: btn.label
						}, btn.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: filteredObservances.map((item) => {
					const isExpanded = expandedItemId === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: `observance-${item.id}`,
						className: "bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden transition-all duration-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setExpandedItemId(isExpanded ? null : item.id),
							className: "p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-amber-50/40 transition-colors select-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200",
										children: item.deity
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-stone-500 font-mono",
										children: item.frequency
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base sm:text-lg font-bold text-stone-900 font-serif mt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `/vrat/${item.id}`,
										onClick: (e) => {
											if (onNavigate) {
												e.preventDefault();
												e.stopPropagation();
												onNavigate(`/vrat/${item.id}`);
											}
										},
										className: "hover:text-[#9A3412] transition-colors no-underline",
										children: item.name
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-600 line-clamp-1 mt-0.5",
									children: item.significance
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 self-end sm:self-auto shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-bold bg-stone-100 text-stone-800 px-3 py-1 rounded-full border border-stone-300",
									children: [item.dates2027.length, " Dates in 2027"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-1 rounded-full bg-stone-100 text-stone-600",
									children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5" })
								})]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-6 border-t border-stone-200 bg-stone-50/50 space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-3 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "md:col-span-2 bg-white p-4 rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "text-xs font-bold uppercase tracking-wider text-amber-900 mb-1 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi ? "धार्मिक महत्व एवं शास्त्र प्रमाण" : "Significance & Spiritual Merit" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
											children: item.significance
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-amber-50/70 p-4 rounded-xl border border-amber-200",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-xs font-bold uppercase tracking-wider text-amber-900 mb-1 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi ? "उपवास एवं आहार नियम" : "Fasting Rule" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-semibold text-stone-800",
												children: item.fastingType
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-stone-600 mt-2",
												children: item.pujaVidhi
											})
										]
									})]
								}),
								item.mantra && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gradient-to-r from-amber-100/80 to-orange-100/60 p-4 rounded-xl border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase tracking-widest text-amber-900",
										children: isHindi ? "संकल्प एवं पूजन मंत्र" : "Sacred Invocation Mantra"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs sm:text-sm font-semibold text-stone-900 font-serif mt-0.5",
										children: item.mantra
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleCopy(item.id, item.mantra),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-800 text-white text-xs font-semibold hover:bg-amber-900 shrink-0 self-start sm:self-auto transition-colors",
										children: copiedMantra === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Mantra" })] })
									})]
								}),
								item.rituals && item.rituals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-800 mb-2",
									children: isHindi ? "मुख्य पूजन विधि एवं अनुष्ठान" : "Prescribed Shastric Rituals"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: item.rituals.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 bg-white p-2.5 rounded-lg border border-stone-200 text-xs text-stone-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
									}, idx))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-800 mb-2 flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi ? `वर्ष २०२७ तिथियां एवं समय (${item.dates2027.length})` : `Year 2027 Fasting Schedule (${item.dates2027.length} Dates)` })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto rounded-xl border border-stone-200 bg-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-stone-100 text-stone-700 font-bold border-b border-stone-200 uppercase text-[10px]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-2.5",
													children: "Date & Day"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-2.5",
													children: "Tithi / Occasion"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-2.5",
													children: "Muhurat / Moonrise"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-stone-100",
											children: item.dates2027.map((d, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: dIdx % 2 === 0 ? "bg-white" : "bg-stone-50/60",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-4 py-2.5 font-mono font-bold text-stone-900 whitespace-nowrap",
														children: [
															d.date,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-normal text-stone-600",
																children: [
																	"(",
																	d.day,
																	")"
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5 font-semibold text-stone-800",
														children: d.tithiOrOccasion
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5 text-stone-700 font-mono text-[11px]",
														children: d.timingOrMoonrise ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "bg-amber-100/70 text-amber-900 px-2 py-0.5 rounded border border-amber-200 font-medium",
															children: d.timingOrMoonrise
														}) : "—"
													})
												]
											}, dIdx))
										})]
									})
								})] })
							]
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-stone-300 p-6 sm:p-8 shadow-sm space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-stone-200 pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-semibold mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi ? "नवग्रह शांति एवं वार व्रत" : "Planetary Fasting & Weekday Rules" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl sm:text-2xl font-bold font-serif text-stone-900",
							children: NAVAGRAHA_WEEKDAYS_FASTING.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-1",
							children: isHindi ? "सूर्य से लेकर केतु तक सभी ९ ग्रहों की शांति, रत्न, मंत्र एवं उपवास विधि।" : "Fasting rules, Vedic remedies, ruling deities, gemstones, and mantras for all 9 celestial planets (Navagraha)."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-4",
					children: NAVAGRAHA_WEEKDAYS_FASTING.grahas.map((g, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl border border-stone-200 bg-stone-50/70 hover:bg-stone-50 transition-colors space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-amber-950 font-serif",
									children: g.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900",
									children: g.weekday
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-stone-600",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Deity:" }),
									" ",
									g.deity,
									" | ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gem:" }),
									" ",
									g.gemstone
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-700 leading-relaxed",
								children: g.fastingVidhi
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-mono text-amber-900 bg-white p-1.5 rounded border border-amber-200",
								children: g.mantra
							})
						]
					}, idx))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-stone-300 p-6 sm:p-8 shadow-sm space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-stone-200 pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi ? "सप्ताह के सातों वार की व्रत कथाएं" : "7 Weekdays Sacred Vrat Katha & Vidhi" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl sm:text-2xl font-bold font-serif text-stone-900",
							children: DEITIES_WEEKDAYS_FASTING.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-1",
							children: isHindi ? "सोमवार से रविवार तक प्रत्येक दिन के अधिष्ठाता देवता, व्रत कथा का सारांश एवं प्रामाणिक पूजन नियम।" : "Summaries of the sacred Vrat Kathas, presiding deities, and ritual dining rules for Monday through Sunday."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-stone-200",
					children: DEITIES_WEEKDAYS_FASTING.days.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-stone-900 font-serif block",
								children: d.day
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-amber-900 font-semibold",
								children: d.deity
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2 text-xs text-stone-700 leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-stone-900 block mb-0.5",
									children: "Vrat Katha Essence:"
								}), d.katha]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-stone-700 bg-stone-50 p-3 rounded-xl border border-stone-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-stone-900 block mb-0.5",
									children: "Puja & Diet:"
								}), d.vidhi]
							})
						]
					}, idx))
				})]
			})
		]
	});
}
// src/pages/VratHubPage.tsx
function VratHubPage({ type = "hub", initialObservanceId, currentLang = "en", onNavigate }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)(type === "hub" ? "deities" : type === "pradosham" || type === "sankashti" || type === "deities" ? "deities" : type);
	const specificDeityH1 = initialObservanceId ? {
		"sankashti-chaturthi": "Sankashti Chaturthi 2027 Dates & Moonrise Timings",
		"vinayaka-chaturthi": "Vinayaka Chaturthi 2027 Dates & Madhyahna Puja Timings",
		"pradosham-dates": "Pradosham 2027 Dates & Evening Shiva Puja Muhurat",
		"dwadashi-mahadwadashi": "Dwadashi & Mahadwadashi 2027 Fasting Dates",
		"masik-shivaratri-sawan-somwar": "Masik Shivaratri & Sawan Somwar 2027 Dates & Nishita Puja",
		"satyanarayan-dvatrinshi-purnima": "Satyanarayan Vrat & Purnima 2027 Puja Dates",
		"skanda-sashti-karthigai": "Skanda Sashti & Karthigai 2027 Vrat Dates (Lord Murugan)",
		"kalashtami-days": "Kalashtami 2027 Dates & Lord Bhairava Puja Timings",
		"durgashtami-days": "Masik Durgashtami 2027 Dates & Goddess Durga Puja"
	}[initialObservanceId] : void 0;
	const localizedPageTitle = specificDeityH1 ? specificDeityH1 : type === "ekadashi" ? `${getUIText(currentLang, "nextEkadashi", "Ekadashi")} 2027` : type === "purnima" ? `${getUIText(currentLang, "nextPurnima", "Purnima")} 2027` : type === "amavasya" ? `${getUIText(currentLang, "nextAmavasya", "Amavasya")} 2027` : type === "pradosham" ? "Pradosham Dates 2027 (Lord Shiva)" : type === "sankashti" ? "Sankashti Chaturthi 2027 (Lord Vinayaka)" : getUIText(currentLang, "vrat", "Vrat & Upvas (Sacred Deity Observances)");
	const breadcrumbs = specificDeityH1 ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "vrat", "Vrat & Upvas"),
			url: "/vrat"
		},
		{
			name: specificDeityH1,
			url: `/vrat/${initialObservanceId}`
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: localizedPageTitle,
		url: type === "hub" || type === "deities" ? "/vrat" : `/${type}/2027`
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-1",
						children: currentLang === "mr" ? "उपवास दिनदर्शिका · वैदिक व्रत २०२७" : currentLang === "hi" ? "व्रत पंचांग · वैदिक उपवास २०२७" : "Fasting Calendars · Vedic Upvas 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: specificDeityH1 ? specificDeityH1 : type === "ekadashi" ? currentLang === "mr" ? "सर्व २४ एकादशी २०२७ व पारण वेळ" : currentLang === "hi" ? "एकादशी २०२७ तिथियां एवं पारण समय" : "Ekadashi 2027 Dates & Parana Timings" : type === "purnima" ? currentLang === "mr" ? "पौर्णिमा २०२७ तारखा व चंद्रोदय वेळ" : currentLang === "hi" ? "पूर्णिमा २०२७ तिथियां एवं चन्द्रोदय समय" : "Purnima 2027 Dates & Moonrise Timings" : type === "amavasya" ? currentLang === "mr" ? "अमावास्या २०२७ तारखा व पितृ तर्पण" : currentLang === "hi" ? "अमावस्या २०२७ तिथियां एवं पितृ तर्पण" : "Amavasya 2027 Dates & Pitru Tarpan" : getUIText(currentLang, "fastingSchedules", "Sacred Hindu Vrats 2027 (व्रत एवं उपवास)")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? "एकादशी, पौर्णिमा, अमावास्या, प्रदोष आणि संकष्टी चतुर्थीचे अचूक उपवास वेळापत्रक, पारण वेळ, धार्मिक महत्त्व आणि विधी नियम." : currentLang === "hi" ? "एकादशी, पूर्णिमा, अमावस्या, प्रदोष एवं संकष्टी चतुर्थी के प्रामाणिक व्रत, पारण समय, धार्मिक महत्व एवं पूजन नियम।" : "Accurate fasting schedules, parana windows, religious significance, and ritual rules for Ekadashi, Purnima, Amavasya, Pradosh, and Sankashti Chaturthi."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab("deities"),
								className: `px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${activeTab === "deities" ? "bg-[#9A3412] text-white shadow-xs" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
								children: currentLang === "hi" ? "🕉️ देवी-देवता एवं विशेष व्रत" : currentLang === "mr" ? "🕉️ देव-देवता व विशेष व्रत" : "🕉️ Deities & Sacred Vrats"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveTab("ekadashi");
									if (type !== "hub") onNavigate("/ekadashi/2027");
								},
								className: `px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${activeTab === "ekadashi" ? "bg-[#9A3412] text-white" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
								children: getUIText(currentLang, "all24Ekadashis", "All 24 Ekadashis")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveTab("purnima");
									if (type !== "hub") onNavigate("/purnima/2027");
								},
								className: `px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${activeTab === "purnima" ? "bg-[#9A3412] text-white" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
								children: getUIText(currentLang, "fullMoonPurnima", "Purnima (Satyanarayan)")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveTab("amavasya");
									if (type !== "hub") onNavigate("/amavasya/2027");
								},
								className: `px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${activeTab === "amavasya" ? "bg-[#9A3412] text-white" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
								children: getUIText(currentLang, "newMoonAmavasya", "Amavasya (No Moon / Tarpan)")
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			activeTab === "deities" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeityVratsDirectory, {
				currentLang,
				onNavigate,
				initialSelectedId: initialObservanceId
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyVratSection, {
				initialMonthIndex: (/* @__PURE__ */ new Date()).getMonth(),
				year: "2027",
				currentLang,
				onNavigate
			}),
			activeTab === "ekadashi" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4 border-b border-stone-200 bg-stone-50 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-stone-900 font-serif",
						children: currentLang === "mr" ? "२०२७ मधील सर्व २४ एकादशी (एकादशी व्रत सूची)" : currentLang === "hi" ? "२०२७ की सभी २४ एकादशियां (एकादशी व्रत सूची)" : "All 24 Ekadashis in 2027 (एकादशी व्रत सूची)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-stone-500 mt-0.5",
						children: currentLang === "mr" ? "उपवासाच्या अचूक तारखा आणि दुसऱ्या दिवशी सकाळी पारण करण्याची वेळ" : currentLang === "hi" ? "सटीक व्रत तिथियां एवं अगले दिन प्रातः पारण समय अवधि" : "Exact fasting dates and next-morning Parana break-fast time intervals"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono text-stone-500",
						children: [
							EKADASHI_2027.length,
							" ",
							getUIText(currentLang, "verifiedDates", "Listed")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-stone-100",
					children: EKADASHI_2027.map((ek) => {
						const localizedDay = getWeekdayLocalized(ek.dayOfWeek2027, currentLang);
						const localizedPaksha = getPakshaLocalized(ek.paksha, currentLang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 hover:bg-stone-50/70 transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-[#9A3412] font-semibold uppercase tracking-wider",
										children: [
											localizedPaksha,
											" · ",
											ek.hinduMonth
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-bold text-stone-900 mt-0.5 font-serif",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `/vrat/${ek.slug}`,
											onClick: (e) => {
												e.preventDefault();
												onNavigate(`/vrat/${ek.slug}`);
											},
											className: "hover:text-[#9A3412] transition-colors no-underline",
											children: ek.name
										})
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left sm:text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm font-bold text-stone-900 font-mono",
											children: [
												ek.date2027,
												" (",
												localizedDay,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-emerald-800 font-semibold mt-0.5",
											children: [
												getUIText(currentLang, "paranaTiming", "Parana"),
												": ",
												ek.paranaTime
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-600 mt-2 leading-relaxed",
									children: ek.significance
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center justify-between gap-2 text-xs text-stone-500 italic bg-stone-50 p-2.5 rounded-lg border border-stone-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										currentLang === "mr" ? "कथा" : "Katha",
										": ",
										ek.storySummary
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `/vrat/${ek.slug}`,
										onClick: (e) => {
											e.preventDefault();
											onNavigate(`/vrat/${ek.slug}`);
										},
										className: "not-italic font-bold text-[#9A3412] hover:underline shrink-0",
										children: "Vrat Guide →"
									})]
								})
							]
						}, ek.id);
					})
				})]
			}),
			activeTab === "purnima" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-amber-300 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg sm:text-xl font-bold text-white font-serif tracking-wide flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "mr" ? "पौर्णिमा तारखा २०२७ (पौर्णिमा व्रत सूची)" : currentLang === "hi" ? "पूर्णिमा तिथियां २०२७ (पूर्णिमा व्रत सूची)" : "Purnima Dates 2027 (पूर्णिमा तिथियाँ)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber-200/90 mt-0.5 font-medium",
						children: currentLang === "mr" ? "पौर्णिमा तिथी, संध्याकाळची चंद्रोदय वेळ आणि सत्यनारायण पूजा मुहूर्त" : currentLang === "hi" ? "पूर्णिमा तिथि, सायंकालीन चन्द्रोदय एवं सत्यनारायण पूजन वेला" : "Full moon tithi timings, evening moonrise, and Satyanarayan Puja windows"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-slate-950 bg-amber-400 px-3 py-1 rounded-full border border-amber-300 shadow-xs self-start sm:self-auto",
						children: [
							PURNIMA_2027.length,
							" ",
							getUIText(currentLang, "verifiedDates", "Listed")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-stone-900 text-amber-300 uppercase font-black text-[11px] tracking-wider border-b border-stone-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "पौर्णिमा व्रत" : currentLang === "hi" ? "पूर्णिमा व्रत" : "Purnima Observance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "gregorianDate", "Date & Day")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "hinduMonthAmavasyantLabel", "Hindu Month")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "moonrise", "Moonrise Time")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "significance", "Significance")
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: PURNIMA_2027.map((p, idx) => {
								const localizedDay = getWeekdayLocalized(p.dayOfWeek2027, currentLang);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: `transition-colors ${idx % 2 === 0 ? "bg-white hover:bg-amber-50/50" : "bg-stone-50/90 hover:bg-amber-50/50"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-bold text-stone-950 font-serif text-sm sm:text-base",
											children: p.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-bold text-stone-950 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-300",
												children: [
													p.date2027,
													" (",
													localizedDay,
													")"
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-900 font-semibold whitespace-nowrap",
											children: p.hinduMonth
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono font-black text-amber-950 bg-amber-300 px-2.5 py-1 rounded-lg border border-amber-400 text-xs sm:text-sm",
												children: ["🌙 ", p.moonriseTime]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-medium text-xs leading-relaxed max-w-md",
											children: p.significance
										})
									]
								}, p.id);
							})
						})]
					})
				})]
			}),
			activeTab === "amavasya" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-stone-400 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg sm:text-xl font-bold text-white font-serif tracking-wide flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "mr" ? "अमावास्या तारखा २०२७ (पितृ तर्पण)" : currentLang === "hi" ? "अमावस्या तिथियां २०२७ (पितृ तर्पण)" : "Amavasya Dates 2027 (अमावस्या तिथियाँ)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber-200/90 mt-0.5 font-medium",
						children: currentLang === "mr" ? "पितृ तर्पण, श्राद्ध आणि पूर्वजांच्या स्मरणासाठी शुभ तिथी" : currentLang === "hi" ? "पितृ तर्पण, श्राद्ध एवं पूर्वज शांति हेतु अमावस्या तिथियां" : "New moon dates for Pitru Tarpan, Shradh, and ancestor libations"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-slate-950 bg-amber-400 px-3 py-1 rounded-full border border-amber-300 shadow-xs self-start sm:self-auto",
						children: [
							AMAVASYA_2027.length,
							" ",
							getUIText(currentLang, "verifiedDates", "Listed")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-stone-900 text-amber-300 uppercase font-black text-[11px] tracking-wider border-b border-stone-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "अमावास्या नाव" : currentLang === "hi" ? "अमावस्या नाम" : "Amavasya Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "gregorianDate", "Date & Day")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "hinduMonthAmavasyantLabel", "Hindu Month")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "significance", "Significance")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "तर्पण नियम" : currentLang === "hi" ? "तर्पण नियम" : "Tarpan Rules"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: AMAVASYA_2027.map((a, idx) => {
								const localizedDay = getWeekdayLocalized(a.dayOfWeek2027, currentLang);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: `transition-colors ${idx % 2 === 0 ? "bg-white hover:bg-stone-100" : "bg-stone-50/90 hover:bg-stone-100"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-bold text-stone-950 font-serif text-sm sm:text-base",
											children: a.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-bold text-stone-950 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-300",
												children: [
													a.date2027,
													" (",
													localizedDay,
													")"
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-900 font-semibold whitespace-nowrap",
											children: a.hinduMonth
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-medium text-xs leading-relaxed max-w-xs",
											children: a.significance
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-medium text-xs leading-relaxed max-w-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "bg-stone-200/80 text-stone-900 px-2.5 py-1 rounded-lg border border-stone-300 inline-block font-semibold",
												children: a.tarpanRules
											})
										})
									]
								}, a.id);
							})
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${localizedPageTitle} – NewsDarshan`,
				url: "https://www.newsdarshan.in/vrat"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { VratHubPage as default };
