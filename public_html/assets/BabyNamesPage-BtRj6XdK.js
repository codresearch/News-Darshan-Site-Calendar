import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { st as require_react } from "./vendor-icons-D4S2-qp8.js";
import { t as require_jsx_runtime } from "./vendor-react-CIvRrJyW.js";
import { G as BABY_NAMES_DATA, V as getUIText } from "./panchang-data-CwXgvP3C.js";
import { a as Breadcrumbs, i as ShareButtons, o as AdSlot } from "./index-Ci4ow6AA.js";
// src/pages/BabyNamesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function BabyNamesPage({ currentLang = "en", onNavigate }) {
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [genderFilter, setGenderFilter] = (0, import_react.useState)("All");
	const [selectedRashi, setSelectedRashi] = (0, import_react.useState)("All");
	const filteredNames = BABY_NAMES_DATA.filter((b) => {
		const matchesGender = genderFilter === "All" || b.gender === genderFilter;
		const matchesRashi = selectedRashi === "All" || b.rashi === selectedRashi;
		const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.meaning.toLowerCase().includes(searchTerm.toLowerCase());
		return matchesGender && matchesRashi && matchesSearch;
	});
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: getUIText(currentLang, "babyNames", "Baby Names"),
		url: "/baby-names"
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
						children: currentLang === "mr" ? "वैदिक नामकरण निर्देशिका · नक्षत्र व राशीनुसार नावे" : currentLang === "hi" ? "वैदिक नामकरण डायरेक्टरी · नक्षत्र एवं राशिनुसार नाम" : "Vedic Namkaran Directory · Nakshatra & Rashi Names"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: currentLang === "mr" ? "हिंदू बाळांची शुभ नावे (मुले व मुलींची नावे)" : currentLang === "hi" ? "हिन्दू शिशु नाम (लड़के एवं लड़कियों के नाम)" : "Hindu Baby Names (बच्चों के नाम)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? "मुले आणि मुलींसाठी शुभ, अर्थपूर्ण संस्कृत आणि आधुनिक हिंदू नावे, जन्म नक्षत्र नामाक्षर आणि अंकशास्त्रासह." : currentLang === "hi" ? "लड़कों और लड़कियों के लिए शुभ, अर्थपूर्ण संस्कृत एवं आधुनिक हिन्दू नाम, जन्म नक्षत्र नामाक्षर एवं अंकशास्त्र सहित।" : "Discover auspicious, meaningful Sanskrit and modern Hindu baby names for boys and girls, organized with Janma Nakshatra syllables, Vedic origins, and numerology numbers."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: currentLang === "mr" ? "नावाने किंवा अर्थाने शोधा..." : currentLang === "hi" ? "नाम अथवा अर्थ से खोजें..." : "Search by baby name or meaning (e.g., Shiva, Peace, Light)...",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							className: "px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412] w-full sm:max-w-xs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 p-1 bg-stone-200/60 rounded-lg text-xs font-medium",
							children: [
								"All",
								"Boy",
								"Girl"
							].map((g) => {
								const label = g === "All" ? getUIText(currentLang, "filterAll", "All") : g === "Boy" ? getUIText(currentLang, "boy", "Boy") : getUIText(currentLang, "girl", "Girl");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGenderFilter(g),
									className: `px-3 py-1.5 rounded-md transition-colors ${genderFilter === g ? "bg-white text-stone-900 shadow-2xs font-semibold" : "text-stone-600 hover:text-stone-900"}`,
									children: label
								}, g);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500/80 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-black text-amber-300 font-serif tracking-wide flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400" }), currentLang === "mr" ? "शुभ नामकरण सूची" : currentLang === "hi" ? "शुभ नामकरण सूची" : "Auspicious Names Directory"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-amber-200 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-700/50",
						children: [
							filteredNames.length,
							" ",
							currentLang === "mr" ? "नावे" : "Matching Names"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-stone-900 text-amber-300 uppercase font-black text-[11px] tracking-wider border-b-2 border-stone-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "बाळाचे नाव" : currentLang === "hi" ? "शिशु नाम" : "Baby Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "लिंग" : currentLang === "hi" ? "लिंग" : "Gender"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "meaning", "Spiritual Meaning")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "rashi", "Janma Rashi")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "nakshatra", "Nakshatra")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5 text-right",
									children: getUIText(currentLang, "numerology", "Numerology")
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: filteredNames.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: `transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-stone-50/70"} hover:bg-amber-50/40`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 font-black text-stone-950 font-serif text-sm",
										children: item.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2.5 py-1 rounded-full text-[11px] font-bold ${item.gender === "Boy" ? "bg-blue-100 text-blue-900 border border-blue-300" : "bg-rose-100 text-rose-900 border border-rose-300"}`,
											children: item.gender === "Boy" ? getUIText(currentLang, "boy", "Boy") : getUIText(currentLang, "girl", "Girl")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-stone-800 font-medium",
										children: item.meaning
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-stone-900 font-bold",
										children: item.rashi
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-3.5 text-stone-700 font-medium",
										children: [
											item.nakshatra,
											" (",
											item.startingLetter,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-right font-mono font-black text-[#9A3412] text-sm",
										children: item.numerology
									})
								]
							}, item.id))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: "Hindu Baby Names & Meaning – NewsDarshan",
				url: "https://www.newsdarshan.in/baby-names"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { BabyNamesPage as default };
