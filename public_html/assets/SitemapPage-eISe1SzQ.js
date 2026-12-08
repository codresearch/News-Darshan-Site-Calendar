import "./rolldown-runtime-CO0Nlsmt.js";
import { At as Calendar, Gt as require_react, It as BookOpen, Mt as Calculator, Q as Landmark, R as Moon, at as Globe, g as Sparkles, ht as Compass, p as Sun, rt as Heart, st as FileText } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { $ as CITIES, J as FESTIVALS_2027, Q as RASHIFAL_DATA, V as getUIText, W as ARTICLES_DATA, X as MUHURATS_2027, k as FAMOUS_TEMPLES } from "./panchang-data-CwXgvP3C.js";
import { F as MONTH_DISPLAY_NAMES, I as MONTH_NAMES, b as AdSlot, y as Breadcrumbs } from "./index-BeaJCElR.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function SitemapPage({ currentLang = "en", onNavigate, isCitiesDirectory = false }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: isCitiesDirectory ? "City Panchang & Choghadiya Directory" : isMarathi ? "साईटमॅप (सर्व पानांची सूची)" : "HTML Sitemap (Complete Page Directory)",
		url: isCitiesDirectory ? "/cities" : "/sitemap"
	}];
	const handleLinkClick = (e, url) => {
		e.preventDefault();
		onNavigate(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 max-w-6xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#FAF5F0] to-[#F5ECE5] rounded-3xl border border-[#E8DCD4] shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-amber-300 text-xs font-bold text-[#9A3412] mb-2 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCitiesDirectory ? "239+ Global Cities · Topocentric Horizon Astronomy" : "100% Crawlable Internal Linking & SEO Index" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
						children: isCitiesDirectory ? isMarathi ? "शहरानुसार पंचांग व चौघडिया निर्देशिका (२३९+ जागतिक शहरे)" : isHindi ? "शहरानुसार पंचांग एवं चौघड़िया डायरेक्टरी (२३९+ वैश्विक शहर)" : "City Panchang & Choghadiya Directory (239+ Global Cities)" : isMarathi ? "न्यूजदर्शन सर्वसमावेशक साईटमॅप" : isHindi ? "न्यूजदर्शन सम्पूर्ण साईटमैप" : "NewsDarshan Complete HTML Sitemap"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed",
						children: isCitiesDirectory ? "Select your city in India or across 20+ global diaspora countries (USA, UK, Canada, UAE, Australia, Singapore) for coordinate-accurate Sunrise, Sunset, Tithi, Nakshatra, Rahu Kaal, and 16 Choghadiya timings." : isMarathi ? "सर्व १२ महिने, ५०+ प्रसिद्ध मंदिरे, ३०+ वैदिक सण व उत्सव, कुंडली व ज्योतिष टूल्स, आणि दैनिक पंचांग पानांची थेट सूची." : "Access every single verified section of the NewsDarshan portal: 12 monthly calendars, 50+ temple guides, 30+ festival muhurats, daily horoscope, and Vedic calculators with zero orphan pages."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Daily Panchang & Timings"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/today",
									onClick: (e) => handleLinkClick(e, "/today"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Today Panchang & Real-time Tithi"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/moon-phase",
									onClick: (e) => handleLinkClick(e, "/moon-phase"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Live Moon Phase Tracker (चन्द्र दर्शन)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/choghadiya",
									onClick: (e) => handleLinkClick(e, "/choghadiya"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Day & Night Choghadiya Timings"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/muhurat",
									onClick: (e) => handleLinkClick(e, "/muhurat"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Shubh Muhurat 2027 Directory"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/sun-visualization",
									onClick: (e) => handleLinkClick(e, "/sun-visualization"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Astronomical Sun Solar Arc & Altitude (सूर्य चाप)"
								}) })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "12 Months Hindu Calendar 2027"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid grid-cols-2 gap-1.5 text-xs",
							children: MONTH_NAMES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/hindu-calendar-2027/${m}`,
								onClick: (e) => handleLinkClick(e, `/hindu-calendar-2027/${m}`),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: [
									"• ",
									MONTH_DISPLAY_NAMES[m],
									" 2027"
								]
							}) }, m))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-5 h-5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "11 Regional Hindu Calendars"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid grid-cols-2 gap-1.5 text-xs",
							children: [
								{
									slug: "/marathi-calendar-2027",
									label: "Marathi (मराठी)"
								},
								{
									slug: "/gujarati-calendar-2027",
									label: "Gujarati (ગુજરાતી)"
								},
								{
									slug: "/telugu-calendar-2027",
									label: "Telugu (తెలుగు)"
								},
								{
									slug: "/tamil-calendar-2027",
									label: "Tamil (தமிழ்)"
								},
								{
									slug: "/kannada-calendar-2027",
									label: "Kannada (ಕನ್ನಡ)"
								},
								{
									slug: "/malayalam-calendar-2027",
									label: "Malayalam (മലയാളം)"
								},
								{
									slug: "/bengali-calendar-2027",
									label: "Bengali (বাংলা)"
								},
								{
									slug: "/odia-calendar-2027",
									label: "Odia (ଓଡ଼ିଆ)"
								},
								{
									slug: "/hindi-calendar-2027",
									label: "Hindi (हिन्दी)"
								},
								{
									slug: "/punjabi-calendar-2027",
									label: "Punjabi (ਪੰਜਾਬੀ)"
								},
								{
									slug: "/assamese-calendar-2027",
									label: "Assamese (অসমীয়া)"
								}
							].map((rc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: rc.slug,
								onClick: (e) => handleLinkClick(e, rc.slug),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: ["• ", rc.label]
							}) }, rc.slug))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Shubh Muhurats 2027"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-xs sm:text-sm",
							children: MUHURATS_2027.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/${m.slug}`,
								onClick: (e) => handleLinkClick(e, `/${m.slug}`),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: ["→ ", m.title]
							}) }, m.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "12 Rashis / Daily Rashifal"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid grid-cols-2 gap-1.5 text-xs",
							children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/rashifal/${r.rashiId}-rashi`,
								onClick: (e) => handleLinkClick(e, `/rashifal/${r.rashiId}-rashi`),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: [
									"• ",
									r.nameHi,
									" (",
									r.westernSign,
									")"
								]
							}) }, r.rashiId))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Vedic Astrology Calculators"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/kundli-milan",
									onClick: (e) => handleLinkClick(e, "/kundli-milan"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Kundli Milan (36 Gunas) (कुंडली गुण मिलान)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/sade-sati",
									onClick: (e) => handleLinkClick(e, "/sade-sati"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Shani Sade Sati & Dhaiya Checker (साढ़े साती)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/manglik-dosha",
									onClick: (e) => handleLinkClick(e, "/manglik-dosha"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Manglik Dosha (Kuja Dosha) Checker (मांगलिक दोष)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/date-converter",
									onClick: (e) => handleLinkClick(e, "/date-converter"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Hindu Date & Tithi Converter (तिथि कनवर्टर)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/vedic-age-calculator",
									onClick: (e) => handleLinkClick(e, "/vedic-age-calculator"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Vedic Solar & Lunar Age Calculator (आयु कैलकुलेटर)"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/baby-names",
									onClick: (e) => handleLinkClick(e, "/baby-names"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Vedic Hindu Baby Names Directory"
								}) })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Vrats & Fasting Observances"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/festivals/2027",
									onClick: (e) => handleLinkClick(e, "/festivals/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Hindu Festivals 2027 Master Hub"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/vrat",
									onClick: (e) => handleLinkClick(e, "/vrat"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Vrat & Fasting Hub 2027"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/ekadashi/2027",
									onClick: (e) => handleLinkClick(e, "/ekadashi/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Ekadashi 2027 Fasting & Parana Timings"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/purnima/2027",
									onClick: (e) => handleLinkClick(e, "/purnima/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Purnima 2027 Full Moon Dates"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/amavasya/2027",
									onClick: (e) => handleLinkClick(e, "/amavasya/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Amavasya 2027 New Moon Dates"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/holidays/2027",
									onClick: (e) => handleLinkClick(e, "/holidays/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ Gazetted Government Holidays 2027"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/bank-holidays/2027",
									onClick: (e) => handleLinkClick(e, "/bank-holidays/2027"),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
									children: "→ RBI Bank Holidays 2027 by State"
								}) })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "w-5 h-5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base font-bold",
								children: [
									"Famous Temples (",
									FAMOUS_TEMPLES.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1.5 text-xs max-h-56 overflow-y-auto pr-1",
							children: FAMOUS_TEMPLES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/temples/${t.id}`,
								onClick: (e) => handleLinkClick(e, `/temples/${t.id}`),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
								children: [
									"• ",
									t.name,
									" (",
									t.city,
									")"
								]
							}) }, t.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Vedic Astrology & Articles"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs sm:text-sm",
							children: [ARTICLES_DATA.map((art) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/articles/${art.slug}`,
								onClick: (e) => handleLinkClick(e, `/articles/${art.slug}`),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: ["→ ", art.title]
							}) }, art.slug)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/panchang-methodology",
								onClick: (e) => handleLinkClick(e, "/panchang-methodology"),
								className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block",
								children: "→ Surya Siddhanta Panchang Methodology"
							}) })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold",
						children: "Major Hindu Festivals 2027 Direct Directory"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs",
					children: FESTIVALS_2027.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/festivals/${f.slug}`,
						onClick: (e) => handleLinkClick(e, `/festivals/${f.slug}`),
						className: "p-2.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:bg-amber-50/40 transition-all text-stone-800 hover:text-[#9A3412] block no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold font-serif",
							children: f.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-stone-500 font-hindi",
							children: [
								f.nameHi,
								" · ",
								f.date2027
							]
						})]
					}, f.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-[#9A3412] shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
							children: isMarathi ? "जागतिक हिंदू शहर पंचांग सूची (Global City Panchang SEO Index)" : isHindi ? "वैश्विक हिन्दू नगर पंचांग सूची (Global City Panchang Index)" : "Global Hindu Diaspora & City Panchang Directory (100+ Cities)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-stone-500",
							children: "Direct links with city-tailored astronomical coordinates, local sunrise/sunset, Choghadiya, and Udaya Tithi calculations."
						})] })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🇺🇸 🇨🇦 North America (USA & Canada)" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.region === "North America" || c.country === "United States" || c.country === "Canada").map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.country,
										")"
									]
								}) }, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🇬🇧 🇩🇪 🇳🇱 Europe & United Kingdom" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.region === "Europe & United Kingdom" || [
									"United Kingdom",
									"Germany",
									"Netherlands",
									"France"
								].includes(c.country)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.country,
										")"
									]
								}) }, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🇦🇪 🇸🇦 🇴🇲 Middle East & Gulf" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.region === "Middle East" || [
									"United Arab Emirates",
									"Saudi Arabia",
									"Oman",
									"Kuwait",
									"Qatar"
								].includes(c.country)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.country,
										")"
									]
								}) }, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🇲🇾 🇸🇬 🇦🇺 🇳🇿 SE Asia & Oceania" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.region === "Southeast Asia & Oceania" || [
									"Australia",
									"New Zealand",
									"Malaysia",
									"Singapore"
								].includes(c.country)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.country,
										")"
									]
								}) }, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🏝️ Historic Diaspora & Sacred Sites" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.region === "Historic Diaspora Hubs" || [
									"Mauritius",
									"Fiji",
									"South Africa",
									"Trinidad and Tobago",
									"Guyana",
									"Nepal"
								].includes(c.country)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.country,
										")"
									]
								}) }, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🕉️ Sacred Indian Pilgrimages & Metros" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1",
								children: CITIES.filter((c) => c.country === "India" && (c.category === "pilgrimage" || c.category === "metro")).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/panchang/${c.id}`,
									onClick: (e) => handleLinkClick(e, `/panchang/${c.id}`),
									className: "text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full",
									children: [
										"• ",
										c.name,
										" (",
										c.state,
										")"
									]
								}) }, c.id))
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-stone-100 p-6 rounded-3xl border border-stone-200 text-xs text-stone-600 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-bold text-stone-800 uppercase tracking-wider",
					children: "Editorial & Governance Directory"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/about",
							onClick: (e) => handleLinkClick(e, "/about"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "About NewsDarshan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/editorial-policy",
							onClick: (e) => handleLinkClick(e, "/editorial-policy"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Editorial Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/panchang-methodology",
							onClick: (e) => handleLinkClick(e, "/panchang-methodology"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Panchang Methodology"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/contact",
							onClick: (e) => handleLinkClick(e, "/contact"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Contact Us"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/privacy-policy",
							onClick: (e) => handleLinkClick(e, "/privacy-policy"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Privacy Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/terms",
							onClick: (e) => handleLinkClick(e, "/terms"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Terms of Use"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/disclaimer",
							onClick: (e) => handleLinkClick(e, "/disclaimer"),
							className: "hover:text-[#9A3412] hover:underline font-medium",
							children: "Disclaimer"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { SitemapPage as default };
