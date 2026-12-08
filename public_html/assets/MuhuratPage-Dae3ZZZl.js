import "./rolldown-runtime-CO0Nlsmt.js";
import { At as Calendar, Gt as require_react, Nt as Building, b as ShieldCheck, bt as CircleCheck, kt as Car, m as Store, nt as House, rt as Heart, zt as Baby } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { H as getWeekdayLocalized, V as getUIText, X as MUHURATS_2027, _ as getMuhuratRules, g as getMuhuratDescription, h as getLocalizedTithiName, m as getLocalizedTimeWindow, p as getLocalizedNakshatraName, v as getMuhuratSubtitle, y as getMuhuratTitle } from "./panchang-data-CwXgvP3C.js";
import { b as AdSlot, s as ShareButtons, y as Breadcrumbs } from "./index-BeaJCElR.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function MuhuratPage({ categorySlug, currentLang = "en", onNavigate }) {
	const currentCategory = categorySlug ? MUHURATS_2027.find((m) => m.slug === categorySlug) : null;
	const currentCategoryTitle = currentCategory ? getMuhuratTitle(currentCategory.id, currentLang) : "";
	const currentCategoryDesc = currentCategory ? getMuhuratDescription(currentCategory.id, currentLang) : "";
	const currentCategoryRules = currentCategory ? getMuhuratRules(currentCategory.id, currentLang) : [];
	const breadcrumbs = currentCategory ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "muhurat", "Shubh Muhurat"),
			url: "/muhurat"
		},
		{
			name: currentCategoryTitle,
			url: `/${currentCategory.slug}`
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: `${getUIText(currentLang, "muhurat", "Shubh Muhurat")} 2027`,
		url: "/muhurat"
	}];
	const getCategoryIcon = (id) => {
		switch (id) {
			case "marriage": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-rose-600" });
			case "griha-pravesh": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-5 h-5 text-amber-600" });
			case "vehicle-purchase": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "w-5 h-5 text-blue-600" });
			case "property-purchase": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, { className: "w-5 h-5 text-emerald-600" });
			case "namkaran": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Baby, { className: "w-5 h-5 text-purple-600" });
			case "business-opening": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-5 h-5 text-indigo-600" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5 text-[#9A3412]" });
		}
	};
	if (currentCategory) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						children: currentLang === "mr" ? "वैदिक ज्योतिष मुहूर्त · २०२७" : currentLang === "hi" ? "वैदिक ज्योतिष शुभ मुहूर्त · २०२७" : currentLang === "gu" ? "વૈદિક જ્યોતિષ શુભ મુહૂર્ત · ૨૦૨૭" : "Vedic Astrological Timings · 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: currentCategoryTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentCategoryDesc
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-bold text-white font-serif tracking-wide",
						children: getUIText(currentLang, "datesSchedule", "Auspicious Dates Schedule (2027)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-slate-950 bg-amber-400 px-3 py-1 rounded-full border border-amber-300 shadow-xs self-start sm:self-auto",
						children: [
							currentCategory.dates2027.length,
							" ",
							getUIText(currentLang, "verifiedDates", "Verified Dates")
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
									children: getUIText(currentLang, "gregorianDate", "Gregorian Date")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "weekday", "Weekday")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "tithi", "Tithi")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "nakshatra", "Nakshatra")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "auspiciousWindow", "Auspicious Time Window")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5 text-right",
									children: getUIText(currentLang, "auspiciousScore", "Auspicious Score")
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: currentCategory.dates2027.map((d, idx) => {
								const localizedDay = getWeekdayLocalized(d.dayOfWeek, currentLang);
								const localizedTithi = getLocalizedTithiName(d.tithi, currentLang);
								const localizedNakshatra = getLocalizedNakshatraName(d.nakshatra, currentLang);
								const localizedTime = getLocalizedTimeWindow(d.timeWindow, currentLang);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: `transition-colors ${idx % 2 === 0 ? "bg-white hover:bg-amber-50/50" : "bg-stone-50/90 hover:bg-amber-50/50"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-bold text-stone-950 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-300",
												children: d.date
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-900 font-bold whitespace-nowrap",
											children: localizedDay
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-950 font-serif font-bold text-sm",
											children: localizedTithi
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-medium",
											children: localizedNakshatra
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-bold text-stone-950 whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "bg-amber-100 text-amber-950 px-2.5 py-1 rounded-lg border border-amber-300",
												children: ["⏱ ", localizedTime]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-right whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-3 py-1 rounded-full bg-emerald-700 text-white font-black text-xs shadow-xs",
												children: ["★ ", d.auspiciousScore]
											})
										})
									]
								}, idx);
							})
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-lg font-bold text-stone-900 font-serif flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "mr" ? "महत्त्वाचे ज्योतिषीय नियम व विधी" : currentLang === "hi" ? "महत्वपूर्ण ज्योतिषीय नियम एवं विधि" : currentLang === "gu" ? "મહત્વપૂર્ણ જ્યોતિષીય નિયમો અને વિધિ" : "Important Astrological Rules & Vidhi" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2 text-xs sm:text-sm text-stone-700",
					children: currentCategoryRules.map((rule, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rule })]
					}, idx))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 bg-[#FAF6F2] rounded-2xl border border-stone-200 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-bold text-stone-900 uppercase tracking-wider",
					children: currentLang === "mr" ? "इतर २०२७ शुभ मुहूर्त श्रेणी पहा" : currentLang === "hi" ? "अन्य २०२७ शुभ मुहूर्त श्रेणियां देखें" : currentLang === "gu" ? "અન્ય ૨૦૨૭ શુભ મુહૂર્ત શ્રેણીઓ જુઓ" : "Explore Other 2027 Shubh Muhurat Categories"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2 text-xs",
					children: MUHURATS_2027.filter((m) => m.slug !== categorySlug).map((m) => {
						const localizedTitle = getMuhuratTitle(m.id, currentLang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/${m.slug}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`/${m.slug}`);
							},
							className: "px-3 py-1.5 bg-white text-stone-800 border border-stone-300 rounded-lg hover:bg-stone-50 font-medium no-underline",
							children: localizedTitle
						}, m.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${currentCategoryTitle} – NewsDarshan`,
				url: `https://www.newsdarshan.in/${currentCategory.slug}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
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
						children: currentLang === "mr" ? "शुभ वेळ व कालगणना · २०२७" : currentLang === "hi" ? "शुभ काल एवं मुहूर्त गणना · २०२७" : currentLang === "gu" ? "શુભ કાળ અને મુહૂર્ત ગણતરી · ૨૦૨૭" : "Auspicious Timings · Vedic Shubh Muhurat 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: [getUIText(currentLang, "muhurat", "Shubh Muhurat"), " 2027"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? "विवाह, गृह प्रवेश, वाहन खरेदी, मालमत्ता खरेदी, नामकरण आणि नवीन व्यवसाय सुरू करण्यासाठी २०२७ मधील प्रमाणित शुभ तारखा आणि मुहूर्त." : currentLang === "hi" ? "विवाह, गृह प्रवेश, वाहन क्रय, संपत्ति रजिस्ट्री, नामकरण एवं नए व्यापार शुभारंभ हेतु २०२७ की प्रामाणिक शुभ तिथियां एवं मुहूर्त।" : currentLang === "gu" ? "વિવાહ, ગૃહ પ્રવેશ, વાહન ખરીદી, મિલકત ખરીદી, નામકરણ અને નવા વેપાર શરૂ કરવા માટે ૨૦૨૭ ની પ્રામાણિક શુભ તારીખો." : "Select an auspicious event category below to view verified Vedic dates for Marriage (Vivah), Griha Pravesh (Housewarming), Vehicle Purchase, Property Registration, Namkaran, and Business Inauguration in 2027."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
				children: MUHURATS_2027.map((m) => {
					const title = getMuhuratTitle(m.id, currentLang);
					const subtitle = getMuhuratSubtitle(m.id, currentLang);
					const desc = getMuhuratDescription(m.id, currentLang);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/${m.slug}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(`/${m.slug}`);
						},
						className: "p-6 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center mb-3 group-hover:bg-[#FAF1EC] transition-colors",
								children: getCategoryIcon(m.id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-500 mt-1",
								children: subtitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 text-xs text-stone-600 leading-relaxed line-clamp-2",
								children: desc
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-stone-800",
								children: [
									m.dates2027.length,
									" ",
									getUIText(currentLang, "verifiedDates", "Verified Dates")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#9A3412] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform",
								children: currentLang === "mr" ? "तारखा पहा →" : currentLang === "hi" ? "तिथियां देखें →" : currentLang === "gu" ? "તારીખો જુઓ →" : "View Dates →"
							})]
						})]
					}, m.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${getUIText(currentLang, "muhurat", "Shubh Muhurat")} 2027 – NewsDarshan`,
				url: "https://www.newsdarshan.in/muhurat"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { MuhuratPage as default };
