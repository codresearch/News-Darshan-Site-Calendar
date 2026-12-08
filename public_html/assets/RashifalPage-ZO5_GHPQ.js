import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { Dt as Check, Ft as Bookmark, Gt as require_react, Pt as Briefcase, Wt as Activity, g as Sparkles, rt as Heart, wt as ChevronRight } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { D as getLocalizedHoroscope, Q as RASHIFAL_DATA, V as getUIText } from "./panchang-data-CwXgvP3C.js";
import { b as AdSlot, o as TodayHoroscopeSection, s as ShareButtons, y as Breadcrumbs } from "./index-BeaJCElR.js";
// src/pages/RashifalPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function RashifalPage({ rashiSlug, currentLang = "en", onNavigate }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const [period, setPeriod] = (0, import_react.useState)("daily");
	const [savedRashi, setSavedRashi] = (0, import_react.useState)("mesha");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("nd_saved_rashi");
		if (saved) setSavedRashi(saved);
	}, []);
	const handleSaveRashi = (id) => {
		setSavedRashi(id);
		localStorage.setItem("nd_saved_rashi", id);
	};
	const selectedRashi = rashiSlug ? RASHIFAL_DATA.find((r) => `${r.rashiId}-rashi` === rashiSlug) : null;
	const breadcrumbs = selectedRashi ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "rashifal", "Rashifal"),
			url: "/rashifal"
		},
		{
			name: isMarathi ? `${selectedRashi.nameHi} राशी` : `${selectedRashi.name} (${selectedRashi.nameHi})`,
			url: `/rashifal/${selectedRashi.rashiId}-rashi`
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: `${getUIText(currentLang, "rashifal", "Rashifal")} 2027`,
		url: "/rashifal"
	}];
	if (selectedRashi) {
		const isSaved = savedRashi === selectedRashi.rashiId;
		const localizedPred = getLocalizedHoroscope(selectedRashi.rashiId, currentLang);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-8 sm:space-y-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
					items: breadcrumbs,
					onNavigate
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8 bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] rounded-3xl border-2 border-[#E6C88A] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A3412] mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? `वैदिक राशीभविष्य · ${selectedRashi.element} तत्त्व · स्वामी ग्रह ${selectedRashi.ruler}` : isHindi ? `वैदिक राशिफल · ${selectedRashi.element} तत्व · स्वामी ग्रह ${selectedRashi.ruler}` : `Vedic Horoscope · ${selectedRashi.element} Element · Ruled by ${selectedRashi.ruler}` })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
							children: isMarathi ? `${selectedRashi.nameHi} दैनिक राशीभविष्य २०२७` : isHindi ? `${selectedRashi.nameHi} दैनिक राशिफल २०२७` : `${selectedRashi.name} Rashifal (${selectedRashi.nameHi})`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm sm:text-base text-stone-600 mt-2 max-w-2xl leading-relaxed",
							children: [
								isMarathi ? "पाश्चात्त्य चिन्ह:" : "Western Sign:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-stone-800",
									children: selectedRashi.westernSign
								}),
								" · ",
								isMarathi ? "प्रतीक:" : "Symbol:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-stone-800",
									children: selectedRashi.symbol
								}),
								" · ",
								isMarathi ? "शुभ नामाक्षरे:" : "Auspicious Syllables:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-stone-800",
									children: selectedRashi.syllables.join(", ")
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleSaveRashi(selectedRashi.rashiId),
						className: `flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl border transition-colors shadow-2xs shrink-0 ${isSaved ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-white text-stone-800 border-stone-300 hover:bg-stone-50"}`,
						children: [isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSaved ? isMarathi ? "माझी निवडलेली रास" : "My Saved Rashi (मेरी राशि)" : isMarathi ? "माझी रास म्हणून निवडा" : "Set as My Rashi (मेरी राशि चुनें)" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-2 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 space-y-4 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-bold text-stone-900 font-serif text-[#9A3412]",
										children: isMarathi ? "आजचे ग्रहमान व दैनिक अंदाज" : isHindi ? "आज का ग्रहमान एवं दैनिक भविष्यफल" : "Today's Planetary Overview"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base text-stone-700 leading-relaxed",
										children: localizedPred ? localizedPred.prediction : selectedRashi.dailyPrediction.general
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 bg-blue-50/70 rounded-xl border border-blue-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-bold text-blue-900 flex items-center gap-2 mb-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "व्यवसाय आणि नोकरी" : "Career & Business (व्यापार एवं धन)" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
												children: localizedPred ? localizedPred.career : selectedRashi.dailyPrediction.career
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 bg-rose-50/70 rounded-xl border border-rose-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-bold text-rose-900 flex items-center gap-2 mb-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-rose-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "प्रेम आणि कौटुंबिक जीवन" : "Love & Family (दाम्पत्य व प्रेम)" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
												children: localizedPred ? localizedPred.love : selectedRashi.dailyPrediction.love
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 bg-emerald-50/70 rounded-xl border border-emerald-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm font-bold text-emerald-900 flex items-center gap-2 mb-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आरोग्य व ऊर्जा" : "Health & Wellness (स्वास्थ्य एवं ऊर्जा)" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
											children: localizedPred ? localizedPred.health : selectedRashi.dailyPrediction.health
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 space-y-4 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold text-stone-900 font-serif",
									children: isMarathi ? "साप्ताहिक व मासिक फलकथन" : "Weekly & Monthly Forecast"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 text-sm sm:text-base text-stone-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 bg-stone-50 rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-xs text-[#9A3412] uppercase tracking-wider mb-1",
											children: isMarathi ? "साप्ताहिक मार्गदर्शन" : "Weekly Guidance (साप्ताहिक फल)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "leading-relaxed",
											children: selectedRashi.weeklyPrediction
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 bg-stone-50 rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-xs text-[#9A3412] uppercase tracking-wider mb-1",
											children: isMarathi ? "मासिक मार्गदर्शन" : "Monthly Forecast (मासिक फल)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "leading-relaxed",
											children: selectedRashi.monthlyPrediction
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 space-y-3 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold text-stone-900 font-serif text-[#9A3412]",
									children: isMarathi ? "२०२७ चे वार्षिक राशीभविष्य" : "2027 Annual Vedic Forecast"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base text-stone-700 leading-relaxed",
									children: selectedRashi.yearly2027Prediction
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-4 shadow-2xs text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-stone-900 uppercase tracking-wider text-xs border-b border-stone-200 pb-2",
								children: isMarathi ? "शुभ ज्योतिषीय घटक" : "Auspicious Astrological Attributes (शुभ लक्षण)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 text-stone-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5 border-b border-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-stone-500",
											children: isMarathi ? "शुभ रंग:" : "Lucky Color:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: selectedRashi.dailyPrediction.luckyColor
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5 border-b border-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-stone-500",
											children: isMarathi ? "भाग्यवान अंक:" : "Lucky Number:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: selectedRashi.dailyPrediction.luckyNumber
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5 border-b border-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-stone-500",
											children: isMarathi ? "स्वामी ग्रह:" : "Ruling Planet:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: selectedRashi.ruler
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5 border-b border-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-stone-500",
											children: isMarathi ? "तत्त्व:" : "Element:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: selectedRashi.element
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-stone-500",
											children: isMarathi ? "शुभ वेळ:" : "Auspicious Time:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: selectedRashi.dailyPrediction.luckyTime
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onNavigate("/rashifal"),
										className: "w-full py-2.5 bg-[#FAF1EC] text-[#9A3412] hover:bg-[#F3E5DD] font-bold rounded-xl text-center transition-colors text-xs mt-2",
										children: isMarathi ? "← इतर ११ राशींचे भविष्य पहा" : "← Explore Other 11 Signs"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "sidebar" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
					title: `${selectedRashi.name} Rashifal – NewsDarshan`,
					url: `https://www.newsdarshan.in/rashifal/${selectedRashi.rashiId}-rashi`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
			]
		});
	}
	const periodLabels = {
		daily: isMarathi ? "दैनिक" : isHindi ? "दैनिक" : "Daily",
		weekly: isMarathi ? "साप्ताहिक" : isHindi ? "साप्ताहिक" : "Weekly",
		monthly: isMarathi ? "मासिक" : isHindi ? "मासिक" : "Monthly",
		yearly: isMarathi ? "वार्षिक २०२७" : isHindi ? "वार्षिक २०२७" : "Yearly 2027"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-10 bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] rounded-3xl border-2 border-[#E6C88A] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वैदिक चंद्र राशी भविष्य · १२ राशी" : isHindi ? "वैदिक चंद्र राशि भविष्यफल · १२ राशियां" : "Vedic Moon Sign Astrological Ephemeris · 12 Rashis" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl sm:text-5xl font-extrabold text-stone-900 font-serif",
						children: isMarathi ? "आजचे राशीभविष्य व २०२७ वार्षिक राशीफळ" : isHindi ? "आज का दैनिक राशिफल एवं २०२७ वार्षिक भविष्यफल" : "Aaj Ka Rashifal & 2027 Horoscope (दैनिक राशिफल)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base sm:text-lg text-stone-700 mt-3 max-w-3xl leading-relaxed",
						children: isMarathi ? "आपली चंद्र रास निवडून करिअर, आर्थिक प्रगती, कौटुंबिक सौख्य आणि आरोग्याविषयी अचूक वैदिक राशीभविष्य वाचा." : isHindi ? "अपनी चंद्र राशि चुनकर करियर, आर्थिक उन्नति, पारिवारिक सुख एवं स्वास्थ्य का सटीक वैदिक राशिफल पढ़ें।" : "Select your Moon sign (Chandra Rashi) or Western sun sign to read personalized forecasts across professional achievements, domestic happiness, financial developments, and vitality."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-2.5",
						children: [
							"daily",
							"weekly",
							"monthly",
							"yearly"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPeriod(p),
							className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors ${period === p ? "bg-[#9A3412] text-white shadow-xs" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
							children: [
								periodLabels[p],
								" ",
								isMarathi ? "भविष्य" : isHindi ? "राशिफल" : "Horoscope"
							]
						}, p))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayHoroscopeSection, {
				currentLang,
				onNavigate,
				savedRashi,
				onSaveRashi: handleSaveRashi
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
					children: isMarathi ? `सर्व १२ राशींचे (${periodLabels[period]}) राशीभविष्य` : isHindi ? `सभी १२ राशियों का (${periodLabels[period]}) भविष्यफल` : `All 12 Zodiac Signs (${period.toUpperCase()} PREDICTION)`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
					children: RASHIFAL_DATA.map((r) => {
						const isUserSaved = savedRashi === r.rashiId;
						const localizedPred = getLocalizedHoroscope(r.rashiId, currentLang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/rashifal/${r.rashiId}-rashi`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`/rashifal/${r.rashiId}-rashi`);
							},
							className: "p-6 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] transition-all cursor-pointer group flex flex-col justify-between shadow-2xs hover:shadow-md no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-stone-500 font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										r.westernSign,
										" (",
										r.element,
										")"
									] }), isUserSaved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-emerald-800 font-bold flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full text-xs border border-emerald-200",
										children: ["★ ", isMarathi ? "माझी रास" : isHindi ? "मेरी राशि" : "My Rashi"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xl font-bold text-stone-900 group-hover:text-[#9A3412] font-serif mt-2 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? r.nameHi : r.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-normal text-stone-500 text-sm font-sans",
										children: isMarathi ? `(${r.name})` : `(${r.nameHi})`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-stone-600 mt-3 line-clamp-3 leading-relaxed",
									children: period === "daily" ? localizedPred ? localizedPred.prediction : r.dailyPrediction.general : period === "weekly" ? r.weeklyPrediction : period === "monthly" ? r.monthlyPrediction : r.yearly2027Prediction
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs sm:text-sm text-stone-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									isMarathi ? "स्वामी:" : "Ruler:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-stone-800",
										children: r.ruler.split(" ")[0]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#9A3412] font-bold group-hover:underline flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "संपूर्ण माहिती" : isHindi ? "विस्तृत राशिफल" : "Full Guide" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
								})]
							})]
						}, r.rashiId);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: "Vedic Rashifal 2027 for All 12 Signs – NewsDarshan",
				url: "https://www.newsdarshan.in/rashifal"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { RashifalPage as default };
