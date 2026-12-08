import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { st as require_react, y as MapPin } from "./vendor-icons-D4S2-qp8.js";
import { t as require_jsx_runtime } from "./vendor-react-CIvRrJyW.js";
import { H as getWeekdayLocalized, K as BANK_HOLIDAYS_2027, V as getUIText, Y as HOLIDAYS_2027 } from "./panchang-data-CwXgvP3C.js";
import { a as Breadcrumbs, i as ShareButtons, o as AdSlot } from "./index-DfVRq5hV.js";
// src/pages/HolidaysPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var INDIAN_STATES = [
	{
		code: "ALL",
		name: "All India (Central)"
	},
	{
		code: "MH",
		name: "Maharashtra"
	},
	{
		code: "WB",
		name: "West Bengal"
	},
	{
		code: "GJ",
		name: "Gujarat"
	},
	{
		code: "KA",
		name: "Karnataka"
	},
	{
		code: "TN",
		name: "Tamil Nadu"
	},
	{
		code: "KL",
		name: "Kerala"
	},
	{
		code: "TS",
		name: "Telangana"
	},
	{
		code: "AP",
		name: "Andhra Pradesh"
	},
	{
		code: "DL",
		name: "Delhi NCR"
	},
	{
		code: "UP",
		name: "Uttar Pradesh"
	},
	{
		code: "BR",
		name: "Bihar"
	},
	{
		code: "RJ",
		name: "Rajasthan"
	},
	{
		code: "GA",
		name: "Goa"
	},
	{
		code: "OD",
		name: "Odisha"
	},
	{
		code: "AS",
		name: "Assam"
	}
];
function HolidaysPage({ isBankHolidays = false, selectedStateCode = "ALL", currentLang = "en", onNavigate }) {
	const [activeState, setActiveState] = (0, import_react.useState)(selectedStateCode);
	const [activeTab, setActiveTab] = (0, import_react.useState)(isBankHolidays ? "bank" : "gov");
	const safeGovHolidays = Array.isArray(HOLIDAYS_2027) ? HOLIDAYS_2027 : [];
	const safeBankHolidays = Array.isArray(BANK_HOLIDAYS_2027) ? BANK_HOLIDAYS_2027 : [];
	const filteredGovHolidays = safeGovHolidays.filter((h) => {
		if (!h) return false;
		if (activeState === "ALL") return true;
		const states = Array.isArray(h.applicableStates) ? h.applicableStates : [];
		return states.includes("ALL") || states.includes(activeState);
	});
	const filteredBankHolidays = safeBankHolidays.filter((bh) => {
		if (!bh) return false;
		if (activeState === "ALL") return true;
		const states = Array.isArray(bh.states) ? bh.states : [];
		return states.includes("ALL") || states.includes(activeState);
	});
	const stateName = INDIAN_STATES.find((s) => s.code === activeState)?.name || "India";
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: isBankHolidays ? `${getUIText(currentLang, "bankHolidays", "Bank Holidays")} 2027` : `${getUIText(currentLang, "holidays", "Government Holidays")} 2027`,
		url: isBankHolidays ? "/bank-holidays/2027" : "/holidays/2027"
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
						children: currentLang === "mr" ? "अधिकृत सुट्ट्यांचे वेळापत्रक · २०२७" : currentLang === "hi" ? "शासकीय एवं सार्वजनिक अवकाश तालिका · २०२७" : "Official Gazetted & Public Holidays · 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: [
							activeTab === "bank" ? `${getUIText(currentLang, "bankHolidays", "Bank Holidays")} 2027` : `${getUIText(currentLang, "holidays", "Government Holidays")} 2027`,
							" – ",
							stateName
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? "२०२७ मधील केंद्र आणि राज्य सरकारी सुट्ट्या, बँकांच्या अधिकृत सुट्ट्या आणि स्थानिक सणांची माहिती." : currentLang === "hi" ? "२०२७ के केन्द्रीय एवं राज्य सरकार के राजपत्रित (गज़टेड) अवकाश तथा बैंक अवकाशों की प्रामाणिक सूची।" : "Verified list of central gazetted, restricted, and state government holidays in 2027. Filter by state to view applicable public and commercial bank closings."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 bg-white border border-stone-300 rounded-xl p-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/holidays/2027",
								onClick: (e) => {
									e.preventDefault();
									setActiveTab("gov");
									onNavigate("/holidays/2027");
								},
								className: `px-3 py-1.5 rounded-lg font-medium transition-colors no-underline ${activeTab === "gov" ? "bg-[#9A3412] text-white" : "text-stone-600 hover:text-stone-900"}`,
								children: getUIText(currentLang, "holidays", "Government Holidays")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/bank-holidays/2027",
								onClick: (e) => {
									e.preventDefault();
									setActiveTab("bank");
									onNavigate("/bank-holidays/2027");
								},
								className: `px-3 py-1.5 rounded-lg font-medium transition-colors no-underline ${activeTab === "bank" ? "bg-[#9A3412] text-white" : "text-stone-600 hover:text-stone-900"}`,
								children: getUIText(currentLang, "bankHolidays", "Bank Holidays")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: activeState,
								onChange: (e) => setActiveState(e.target.value),
								className: "text-xs py-1.5 px-3 bg-white border border-stone-300 rounded-lg text-stone-800 font-medium focus:outline-none focus:border-[#9A3412]",
								children: INDIAN_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.code,
									children: s.name
								}, s.code))
							})]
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400" }),
							activeTab === "bank" ? "Bank Closures Schedule" : "Public Holidays Schedule",
							" (2027)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-amber-200 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-700/50",
						children: [
							activeTab === "bank" ? filteredBankHolidays.length : filteredGovHolidays.length,
							" Entries for ",
							stateName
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
									children: currentLang === "mr" ? "सुट्टीचे नाव" : currentLang === "hi" ? "अवकाश का नाम" : "Holiday Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "gregorianDate", "Date")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: getUIText(currentLang, "weekday", "Day of Week")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: activeTab === "bank" ? "RBI Category" : "Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: currentLang === "mr" ? "लागू क्षेत्र" : currentLang === "hi" ? "क्षेत्र" : "Applicable Scope"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: activeTab === "gov" ? filteredGovHolidays.map((h, idx) => {
								const localizedDay = getWeekdayLocalized(h.dayOfWeek || "", currentLang);
								const appStates = Array.isArray(h.applicableStates) ? h.applicableStates : ["ALL"];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: `transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-stone-50/70"} hover:bg-amber-50/40`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-4 py-3.5 font-bold text-stone-950",
											children: [h.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] font-medium text-stone-600",
												children: h.description
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-black text-amber-950",
											children: h.date
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-bold",
											children: localizedDay
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `px-2.5 py-1 rounded-full text-[11px] font-bold ${h.type === "Central" ? "bg-blue-100 text-blue-900 border border-blue-300" : "bg-amber-100 text-amber-900 border border-amber-300"}`,
												children: [h.type || "Central", " Gazetted"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-700 font-medium text-xs",
											children: appStates.includes("ALL") ? "Pan-India" : appStates.join(", ")
										})
									]
								}, h.id || idx);
							}) : filteredBankHolidays.map((bh, idx) => {
								const localizedDay = getWeekdayLocalized(bh.dayOfWeek || "", currentLang);
								const bankStates = Array.isArray(bh.states) ? bh.states : ["ALL"];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: `transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-stone-50/70"} hover:bg-amber-50/40`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-bold text-stone-950",
											children: bh.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono font-black text-amber-950",
											children: bh.date
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 font-bold",
											children: localizedDay
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-800 text-xs font-mono font-bold",
											children: bh.category || "Negotiable Instruments Act"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-stone-700 font-medium text-xs",
											children: bankStates.includes("ALL") ? "All Indian Banks" : bankStates.join(", ")
										})
									]
								}, bh.id || idx);
							})
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${activeTab === "bank" ? "Bank" : "Government"} Holidays 2027 – NewsDarshan`,
				url: `https://www.newsdarshan.in/${activeTab === "bank" ? "bank-holidays" : "holidays"}/2027`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { INDIAN_STATES, HolidaysPage as default };
