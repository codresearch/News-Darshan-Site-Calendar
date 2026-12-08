import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { E as Search, Gt as require_react, Q as Landmark, U as MapPin, b as ShieldCheck, dt as ExternalLink, g as Sparkles, gt as Clock, n as X, wt as ChevronRight } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { V as getUIText, k as FAMOUS_TEMPLES } from "./panchang-data-CwXgvP3C.js";
import { b as AdSlot, s as ShareButtons, y as Breadcrumbs } from "./index-BeaJCElR.js";
// src/pages/TemplesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function TemplesPage({ currentLang = "en", onNavigate }) {
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [selectedRegion, setSelectedRegion] = (0, import_react.useState)("all");
	const [activeTempleModal, setActiveTempleModal] = (0, import_react.useState)(null);
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const isGujarati = currentLang === "gu";
	const isIndic = isMarathi || isHindi || isGujarati;
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: getUIText(currentLang, "temples", "Famous Hindu Temples & Timings"),
		url: "/temples"
	}];
	const categories = [
		{
			id: "all",
			label: isMarathi ? "सर्व मंदिरे" : isHindi ? "सभी मंदिर" : isGujarati ? "બધા મંદિરો" : "All Temples (सभी मंदिर)"
		},
		{
			id: "jyotirlinga",
			label: isMarathi ? "🕉️ १२ ज्योतिर्लिंग" : isHindi ? "🕉️ द्वादश ज्योतिर्लिंग" : isGujarati ? "🕉️ ૧૨ જ્યોતિર્લિંગ" : "🕉️ 12 Jyotirlingas"
		},
		{
			id: "vishnu",
			label: isMarathi ? "🪷 विष्णू, कृष्ण व राम" : isHindi ? "🪷 विष्णु, कृष्ण एवं राम" : isGujarati ? "🪷 વિષ્ણુ, કૃષ્ણ અને રામ" : "🪷 Vishnu, Krishna & Rama"
		},
		{
			id: "shaktipeeth",
			label: isMarathi ? "🔱 शक्तीपीठ व देवी धाम" : isHindi ? "🔱 शक्तिपीठ एवं देवी धाम" : isGujarati ? "🔱 શક્તિપીઠ અને દેવી" : "🔱 Shaktipeeth & Devi"
		},
		{
			id: "international",
			label: isMarathi ? "🌍 परदेशातील प्रसिद्ध मंदिरे" : isHindi ? "🌍 विदेश स्थित भव्य मंदिर" : isGujarati ? "🌍 વિદેશના હિન્દુ મંદિરો" : "🌍 Foreign & Global Mandirs"
		},
		{
			id: "ganesha",
			label: isMarathi ? "🐘 श्री गणेश मंदिरे" : isHindi ? "🐘 श्री गणेश मंदिर" : isGujarati ? "🐘 શ્રી ગણેશ મંદિરો" : "🐘 Ganesha Temples"
		}
	];
	const regions = [
		{
			id: "all",
			label: getUIText(currentLang, "allRegions", "All Regions")
		},
		{
			id: "international",
			label: isMarathi ? "🌍 परदेश / विदेश (Foreign)" : isHindi ? "🌍 विदेश / अंतरराष्ट्रीय (Foreign)" : isGujarati ? "🌍 વિદેશના દેશો (Foreign)" : "🌍 Foreign Countries"
		},
		{
			id: "north",
			label: getUIText(currentLang, "northIndia", "North India")
		},
		{
			id: "south",
			label: getUIText(currentLang, "southIndia", "South India")
		},
		{
			id: "west",
			label: getUIText(currentLang, "westIndia", "West India")
		},
		{
			id: "east",
			label: getUIText(currentLang, "eastIndia", "East India")
		},
		{
			id: "central",
			label: getUIText(currentLang, "centralIndia", "Central India")
		}
	];
	const filteredTemples = FAMOUS_TEMPLES.filter((temple) => {
		const query = searchTerm.toLowerCase();
		if (!(temple.name.toLowerCase().includes(query) || temple.nameHi.toLowerCase().includes(query) || temple.deity.toLowerCase().includes(query) || temple.city.toLowerCase().includes(query) || temple.state.toLowerCase().includes(query) || temple.country && temple.country.toLowerCase().includes(query))) return false;
		if (selectedCategory !== "all") {
			if (selectedCategory === "international") {
				if (temple.region !== "international" && temple.category !== "international") return false;
			} else if (temple.category !== selectedCategory) return false;
		}
		if (selectedRegion !== "all" && temple.region !== selectedRegion) return false;
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-10 bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] rounded-3xl border-2 border-[#E6C88A] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पवित्र तीर्थ दर्शन मार्गदर्शक" : isHindi ? "पवित्र तीर्थ दर्शन गाइड" : "Holy Pilgrimage Darshan & Timing Guide" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl sm:text-5xl font-extrabold text-stone-900 font-serif",
						children: isMarathi ? "प्रसिद्ध हिंदू मंदिरे व आंतरराष्ट्रीय तीर्थ – दर्शन, उघडणे-बंद होण्याची वेळ व आरती वेळापत्रक" : isHindi ? "प्रसिद्ध हिन्दू मंदिर एवं विदेश स्थित पावन मंदिर – दर्शन, खुलने-बंद होने का समय व आरती सारणी" : "Famous Hindu Temples & Foreign Country Mandirs – Opening & Aarti Timings"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base sm:text-lg text-stone-700 mt-3 max-w-3xl leading-relaxed",
						children: isMarathi ? "काशी विश्वनाथ, अयोध्या, महाकालेश्वरसह अंकोरवाट (कंबोडिया), पशुपतिनाथ (नेपाल), अक्षरधाम (न्यू जर्सी, अमेरिका), बाटु गुहा (मलेशिया), अबू धाबी मंदिर आणि लंडन नीसडन मंदिराच्या दर्शनाची वेळ, आरती वेळापत्रक आणि नियम." : isHindi ? "काशी विश्वनाथ, अयोध्या, महाकालेश्वर सहित अंकोरवाट (कंबोडिया), पशुपतिनाथ (नेपाल), अक्षरधाम (न्यू जर्सी, अमेरिका), बाटु गुफाएं (मलेशिया), अबू धाबी मंदिर एवं लंडन नीसडन मंदिर के दर्शन समय, आरती सारणी एवं नियम।" : "Comprehensive pilgrimage timetable: verified morning and evening darshan hours, daily Aarti schedules, dress codes, and prasad for India’s holiest shrines and magnificent foreign Hindu temples across USA, Nepal, Cambodia, UAE, Malaysia, Indonesia, UK & more."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 max-w-2xl relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: isMarathi ? "मंदिर, देवता, शहर किंवा देश शोधा (उदा. अंकोरवाट, पशुपतिनाथ, अक्षरधाम, काशी)..." : isHindi ? "मंदिर, भगवान, शहर या देश खोजें (उदा. अंकोरवाट, पशुपतिनाथ, अक्षरधाम, अबू धाबी, काशी)..." : "Search temple by name, deity, city, or country (e.g. Angkor Wat, Pashupatinath, Akshardham, Abu Dhabi, Kashi)...",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							className: "w-full pl-12 pr-4 py-3 bg-white border border-stone-300 rounded-2xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9A3412]/30 focus:border-[#9A3412] shadow-sm text-base"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none",
					children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedCategory(cat.id),
						className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${selectedCategory === cat.id ? "bg-[#9A3412] text-white shadow-xs" : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-50"}`,
						children: cat.label
					}, cat.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-stone-500 font-semibold uppercase tracking-wider mr-1",
						children: isMarathi ? "प्रदेश:" : isHindi ? "क्षेत्र:" : "Region:"
					}), regions.map((reg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedRegion(reg.id),
						className: `px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${selectedRegion === reg.id ? "bg-amber-100 text-amber-900 border border-amber-300 font-bold" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"}`,
						children: reg.label
					}, reg.id))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
				children: filteredTemples.map((temple) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vedic-card rounded-2xl p-6 bg-white border border-[#E7D6CB] hover:border-[#9A3412] transition-all flex flex-col justify-between shadow-2xs hover:shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-[#9A3412] uppercase tracking-wider bg-[#FAF1EC] px-2.5 py-0.5 rounded-md inline-flex items-center gap-1",
									children: temple.region === "international" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌍" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: temple.country || (isMarathi ? "परदेश मंदिर" : isHindi ? "विदेश मंदिर" : "International") })] }) : temple.category === "jyotirlinga" ? isMarathi ? "ज्योतिर्लिंग" : isHindi ? "ज्योतिर्लिंग" : "Jyotirlinga" : temple.category === "shaktipeeth" ? isMarathi ? "महा शक्तीपीठ" : isHindi ? "महा शक्तिपीठ" : "Shaktipeeth" : isMarathi ? "पावन तीर्थ" : isHindi ? "पवित्र तीर्थ" : "Holy Shrine"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold text-stone-900 font-serif mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `/temples/${temple.id}`,
										onClick: (e) => {
											e.preventDefault();
											onNavigate(`/temples/${temple.id}`);
										},
										className: "hover:text-[#9A3412] transition-colors no-underline",
										children: isIndic ? temple.nameHi : temple.name
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-stone-500 flex items-center gap-1 mt-1 font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#9A3412] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										temple.city,
										", ",
										temple.state,
										temple.country ? ` (${temple.country})` : ""
									] })]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `/temples/${temple.id}`,
								onClick: (e) => {
									e.preventDefault();
									onNavigate(`/temples/${temple.id}`);
								},
								className: "w-10 h-10 rounded-xl bg-amber-100 text-[#9A3412] flex items-center justify-center text-xl shrink-0 font-serif border border-amber-200 cursor-pointer hover:scale-105 transition-transform no-underline",
								children: temple.region === "international" ? "🌍" : temple.category === "jyotirlinga" ? "🕉️" : temple.category === "shaktipeeth" ? "🔱" : "🪷"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 text-xs sm:text-sm font-semibold text-stone-800 bg-stone-50 p-2.5 rounded-xl border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-stone-500 mr-1",
								children: isMarathi ? "मुख्य देवता:" : isHindi ? "मुख्य देवता:" : "Deity:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isIndic ? temple.deityHi : temple.deity })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 p-3.5 bg-gradient-to-br from-[#FFFDF9] to-[#FAF5EE] rounded-xl border border-amber-200 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "templeOpenClose", "Daily Darshan Hours") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 text-xs pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-2 rounded-lg border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-stone-500 block text-[11px] font-medium",
										children: getUIText(currentLang, "morningDarshan", "Morning Session:")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-stone-900 text-xs sm:text-sm font-bold block mt-0.5 tabular-nums",
										children: [
											temple.morningOpen,
											" – ",
											temple.morningClose
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-2 rounded-lg border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-stone-500 block text-[11px] font-medium",
										children: getUIText(currentLang, "eveningDarshan", "Evening Session:")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-stone-900 text-xs sm:text-sm font-bold block mt-0.5 tabular-nums",
										children: [
											temple.eveningOpen,
											" – ",
											temple.eveningClose
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed",
							children: isIndic ? temple.significanceHi : temple.significance
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTempleModal(temple),
							className: "text-xs font-semibold text-stone-500 hover:text-stone-800 underline decoration-dotted transition-colors",
							title: "Quick Preview",
							children: [
								temple.aartis.length,
								" ",
								isMarathi ? "आरत्या" : isHindi ? "आरतियां" : "Aartis"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/temples/${temple.id}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`/temples/${temple.id}`);
							},
							className: "inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#9A3412] hover:bg-[#802B0F] text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-2xs no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आरती व दर्शन वेळ" : isHindi ? "आरती व दर्शन सारणी" : "Aarti & Darshan Timings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
						})]
					})]
				}, temple.id))
			}),
			filteredTemples.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center py-12 bg-white rounded-2xl border border-stone-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-stone-500 text-base",
					children: isMarathi ? `"${searchTerm}" शी संबंधित कोणतेही मंदिर सापडले नाही. कृपया दुसरे नाव शोधा.` : isHindi ? `"${searchTerm}" से संबंधित कोई मंदिर नहीं मिला। कृपया अन्य नाम खोजें।` : `No temples found matching "${searchTerm}". Try searching by another city or deity.`
				})
			}),
			activeTempleModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FAF7F2] border border-[#E7D6CB] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 flex flex-col max-h-[90vh]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 border-b border-stone-200 bg-white flex items-center justify-between shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-xl bg-gradient-to-tr from-[#9A3412] to-[#E8602E] text-white flex items-center justify-center text-2xl font-serif shadow-xs",
									children: "ॐ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
									children: isIndic ? activeTempleModal.nameHi : activeTempleModal.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-stone-500 flex items-center gap-1.5 mt-0.5 font-medium flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#9A3412] shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											activeTempleModal.city,
											", ",
											activeTempleModal.state,
											activeTempleModal.country ? ` (${activeTempleModal.country})` : ""
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#9A3412] font-semibold",
											children: isIndic ? activeTempleModal.deityHi : activeTempleModal.deity
										})
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTempleModal(null),
								className: "p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 space-y-6 overflow-y-auto flex-1 bg-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-gradient-to-r from-amber-50 to-[#FAF1EC] rounded-2xl border border-amber-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-2 mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "templeOpenClose", "Daily Temple Open & Close Timings") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-white p-3 rounded-xl border border-stone-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-stone-500 block font-medium",
												children: getUIText(currentLang, "morningDarshan", "Morning Opening:")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-stone-900 text-base font-bold tabular-nums block mt-1",
												children: [
													activeTempleModal.morningOpen,
													" to ",
													activeTempleModal.morningClose
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-white p-3 rounded-xl border border-stone-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-stone-500 block font-medium",
												children: getUIText(currentLang, "eveningDarshan", "Evening Opening:")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-stone-900 text-base font-bold tabular-nums block mt-1",
												children: [
													activeTempleModal.eveningOpen,
													" to ",
													activeTempleModal.eveningClose
												]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-base font-bold text-stone-900 font-serif mb-3 flex items-center gap-2 text-[#9A3412]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "aartiSchedule", "Daily Aarti & Ritual Timetable") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: activeTempleModal.aartis.map((aarti, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 bg-stone-50 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-sm text-stone-900 font-serif",
											children: isIndic ? aarti.nameHi : aarti.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-stone-600 mt-0.5",
											children: aarti.description
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "px-3 py-1.5 bg-amber-100/80 text-amber-950 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap self-start sm:self-auto border border-amber-300",
											children: aarti.time
										})]
									}, idx))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "dressCode", "Temple Dress Code & Entry Guidelines") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-stone-700 leading-relaxed pt-1",
										children: isIndic ? activeTempleModal.dressCodeHi : activeTempleModal.dressCode
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 pt-2 text-xs sm:text-sm text-stone-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-stone-900 font-serif block text-sm mb-1",
										children: isMarathi ? "पौराणिक व ऐतिहासिक महत्त्व:" : isHindi ? "पौराणिक महत्व:" : "Historical & Puranic Significance:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "leading-relaxed text-stone-600",
										children: isIndic ? activeTempleModal.significanceHi : activeTempleModal.significance
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-stone-50 p-3 rounded-xl border border-stone-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-stone-900 block mb-0.5",
												children: isMarathi ? "प्रसाद:" : isHindi ? "प्रसादम:" : "Holy Prasadam:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-stone-600 text-xs",
												children: activeTempleModal.prasadam
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-stone-50 p-3 rounded-xl border border-stone-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-stone-900 block mb-0.5",
												children: isMarathi ? "दर्शनाची सर्वोत्तम वेळ:" : isHindi ? "दर्शन का सर्वोत्तम समय:" : "Best Time to Visit:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-stone-600 text-xs",
												children: activeTempleModal.bestTimeToVisit
											})]
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-[#FAF7F2] border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: isMarathi ? "टीप: सण आणि ग्रहण काळात वेळेत बदल होऊ शकतो." : isHindi ? "नोट: विशेष पर्वों पर समय में परिवर्तन संभव है।" : "Note: Timings subject to change on festival days."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 ml-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										const id = activeTempleModal.id;
										setActiveTempleModal(null);
										onNavigate(`/temples/${id}`);
									},
									className: "px-3.5 py-2 bg-white border border-[#9A3412] text-[#9A3412] hover:bg-[#FAF1EC] font-bold rounded-xl text-xs transition-colors inline-flex items-center gap-1 shadow-2xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "संपूर्ण पृष्ठ पहा" : isHindi ? "पूर्ण पृष्ठ देखें" : "View Full Page" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveTempleModal(null),
									className: "px-4 py-2 bg-[#9A3412] text-white font-bold rounded-xl text-xs hover:bg-[#78280B] transition-colors",
									children: isMarathi ? "बंद करा" : isHindi ? "बंद करें" : "Close"
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 bg-white rounded-2xl border border-stone-200 text-xs sm:text-sm text-stone-600 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-bold text-stone-900 font-serif",
					children: isMarathi ? "मंदिर दर्शन वेळ व नियम संबंधी सूचना" : isHindi ? "मंदिर दर्शन समय संबंधी महत्वपूर्ण सूचना" : "Temple Darshan Timings & Protocols"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "leading-relaxed",
					children: isMarathi ? "भारतातील प्रसिद्ध मंदिरांमध्ये सकाळची मंगला आरती, दुपारचा राजभोग आणि रात्रीची शयन आरतीच्या वेळी गर्भगृहाचे दरवाजे भाविकांसाठी काही काळासाठी बंद असतात. सूर्यग्रहण आणि चंद्रग्रहणाच्या वेध काळात सर्व मंदिरांचे कपाट आपोआप बंद ठेवले जातात." : isHindi ? "भारत के प्रसिद्ध मंदिरों में प्रातः मंगला आरती, दोपहर का राजभोग तथा रात्रि शयन आरती के समय गर्भगृह के कपाट दर्शनार्थियों के लिए कुछ समय हेतु बंद रहते हैं। सूर्यग्रहण एवं चंद्रग्रहण के सूतक काल में सभी मंदिरों के पट स्वतः बंद कर दिए जाते हैं।" : "During sacred Bhog and Shayan periods, sanctum doors remain closed for brief intervals. During Solar and Lunar eclipses (Sutak Kaal), temples across India remain closed until the purifying post-eclipse holy bath and temple sanctification."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: "Famous Hindu Temples & Opening Timings – NewsDarshan",
				url: "https://www.newsdarshan.in/temples"
			})
		]
	});
}
export { TemplesPage as default };
