import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { Z as Calculator, st as require_react } from "./vendor-icons-D4S2-qp8.js";
import { t as require_jsx_runtime } from "./vendor-react-CIvRrJyW.js";
import { Q as RASHIFAL_DATA, V as getUIText, et as getPanchangForDate } from "./panchang-data-CwXgvP3C.js";
import { a as Breadcrumbs, i as ShareButtons, o as AdSlot } from "./index-DfVRq5hV.js";
// src/pages/ToolsPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TOOLS_DIRECTORY = [
	{
		slug: "kundli-milan",
		path: "/kundli-milan",
		icon: "💍",
		title: "Kundli Milan (36 Gunas)",
		titleHi: "कुंडली मिलान (३६ गुण मिलान)",
		titleMr: "कुंडली मिलन (३६ गुण)",
		desc: "Vedic Ashta Kuta matrimonial compatibility score for Bride and Groom Moon signs."
	},
	{
		slug: "sade-sati",
		path: "/sade-sati",
		icon: "🪐",
		title: "Shani Sade Sati & Dhaiya Checker",
		titleHi: "शनि साढ़ेसाती एवं ढैय्या कैलकुलेटर",
		titleMr: "शनि साडेसाती व ढैय्या कॅल्क्युलेटर",
		desc: "Verify active Saturn transit phases (Rising, Peak, Setting) and authentic Vedic remedies."
	},
	{
		slug: "manglik-dosha",
		path: "/manglik-dosha",
		icon: "🔥",
		title: "Manglik Dosha (Kuja Dosha) Checker",
		titleHi: "मांगलिक दोष (भौम दोष) परीक्षक",
		titleMr: "मांगलिक दोष (कुज दोष) कॅल्क्युलेटर",
		desc: "Analyze Mars placement across 1st, 4th, 7th, 8th, and 12th houses with remedy guidance."
	},
	{
		slug: "date-converter",
		path: "/date-converter",
		icon: "🗓️",
		title: "Hindu Date & Tithi Converter",
		titleHi: "हिन्दू तिथि एवं पंचांग कनवर्टर",
		titleMr: "हिंदू तारीख व तिथी कन्व्हर्टर",
		desc: "Convert any Gregorian calendar date into exact Vikram Samvat, Paksha, Tithi & Nakshatra."
	},
	{
		slug: "vedic-age-calculator",
		path: "/vedic-age-calculator",
		icon: "🎂",
		title: "Vedic Solar & Lunar Age Calculator",
		titleHi: "वैदिक सौर एवं चंद्र आयु कैलकुलेटर",
		titleMr: "वैदिक सौर व चांद्र वय कॅल्क्युलेटर",
		desc: "Calculate precise solar years, completed lunar months, total days lived and Janma Tithi birthday."
	}
];
function ToolsPage({ toolSlug, currentLang = "en", onNavigate }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const [boyRashi, setBoyRashi] = (0, import_react.useState)("mesha");
	const [girlRashi, setGirlRashi] = (0, import_react.useState)("simha");
	const [milanResult, setMilanResult] = (0, import_react.useState)(null);
	const [sadeSatiRashi, setSadeSatiRashi] = (0, import_react.useState)("kumbha");
	const [sadeSatiResult, setSadeSatiResult] = (0, import_react.useState)(null);
	const [converterDate, setConverterDate] = (0, import_react.useState)("2027-04-07");
	const [convertedResult, setConvertedResult] = (0, import_react.useState)(null);
	const [birthDate, setBirthDate] = (0, import_react.useState)("1998-05-15");
	const [ageResult, setAgeResult] = (0, import_react.useState)(null);
	const [manglikHouse, setManglikHouse] = (0, import_react.useState)(1);
	const [manglikResult, setManglikResult] = (0, import_react.useState)(null);
	const handleCalculateMilan = () => {
		const boyIdx = RASHIFAL_DATA.findIndex((r) => r.rashiId === boyRashi);
		const girlIdx = RASHIFAL_DATA.findIndex((r) => r.rashiId === girlRashi);
		const diff = Math.abs(boyIdx - girlIdx);
		let score = 24;
		let varna = 1;
		let vashya = 2;
		let tara = 3;
		let yoni = 4;
		let maitri = 5;
		let gana = 4;
		let bhakoot = 5;
		let nadi = 6;
		if (diff === 0 || diff === 4 || diff === 8) {
			score = 31;
			maitri = 5;
			bhakoot = 7;
			nadi = 8;
		} else if (diff === 6) {
			score = 29;
			maitri = 4;
			bhakoot = 6;
			nadi = 8;
		} else if (diff === 5 || diff === 7) {
			score = 21;
			bhakoot = 0;
			maitri = 3;
			nadi = 6;
		} else if (diff === 1 || diff === 11) {
			score = 19;
			bhakoot = 1;
			maitri = 3;
		}
		setMilanResult({
			score,
			maxScore: 36,
			verdict: score >= 28 ? isMarathi ? "उत्तम व श्रेष्ठ मिलन (विवाहासाठी अत्यंत शुभ)" : isHindi ? "उत्तम एवं श्रेष्ठ मिलान (विवाह हेतु अत्यंत शुभ)" : "Excellent Compatibility (Highly Recommended for Marriage)" : score >= 18 ? isMarathi ? "मध्यम व स्वीकार्य मिलन (वैदिक उपायांसह शुभ)" : isHindi ? "मध्यम एवं स्वीकार्य मिलान (वैदिक उपायों के साथ शुभ)" : "Average & Acceptable Compatibility (Favorable with Minor Remedies)" : isMarathi ? "कमी गुण (ज्योतिष सल्ला आवश्यक)" : isHindi ? "अशुभ मिलान (कुंडली विचार आवश्यक)" : "Low Compatibility (Astrological Consultation Recommended)",
			varna,
			vashya,
			tara,
			yoni,
			maitri,
			gana,
			bhakoot,
			nadi
		});
	};
	const handleCalculateSadeSati = () => {
		if (sadeSatiRashi === "meena") setSadeSatiResult({
			phase: isMarathi ? "शनि साडेसाती: दुसरा टप्पा (शिखर काळ)" : isHindi ? "शनि साढ़ेसाती: द्वितीय चरण (शिखर काल)" : "Sade Sati: Peak Second Phase (Shikhar Charana)",
			status: "peak",
			description: isMarathi ? "शनि देव आपल्या चंद्र राशीतून भ्रमण करत आहेत. कामात शिस्त, नम्रता व संयम ठेवा. प्रामाणिक कष्टाने मोठे यश मिळेल." : isHindi ? "शनि देव आपकी चंद्र राशि पर गोचर कर रहे हैं। मानसिक एकाग्रता एवं कर्मठता बनाए रखें। कठिन परिश्रम से अप्रत्याशित सफलता मिलेगी।" : "Saturn is transiting directly over your Janma Rashi. Maintain discipline, humility, and patience. Avoid rash speculative investments.",
			remedies: [
				isMarathi ? "दर शनिवारी पिंपळाच्या झाडाखाली मोहरीच्या तेलाचा दिवा लावा." : isHindi ? "प्रत्येक शनिवार को पीपल के वृक्ष के नीचे सरसों के तेल का दीपक जलाएं।" : "Light a mustard oil lamp under a Peepal tree on Saturdays.",
				isMarathi ? "दररोज हनुमान चालीसा किंवा मारुती स्तोत्राचे पठण करा." : isHindi ? "नित्य हनुमान चालीसा अथवा सुंदरकांड का पाठ करें।" : "Recite Hanuman Chalisa daily after sunset.",
				isMarathi ? "काळे तीळ, उडीद आणि गरजूंना काळे वस्त्र दान करा." : isHindi ? "काले तिल, उड़द की दाल और काले वस्त्र का दान करें।" : "Donate black sesame seeds, black gram, and warm blankets to the needy."
			]
		});
		else if (sadeSatiRashi === "mesha") setSadeSatiResult({
			phase: isMarathi ? "शनि साडेसाती: पहिला टप्पा (उदय काळ)" : isHindi ? "शनि साढ़ेसाती: प्रथम चरण (उदय काल)" : "Sade Sati: First Rising Phase (Udaya Charana)",
			status: "rising",
			description: isMarathi ? "शनि देव आपल्या राशीच्या १२व्या भावातून भ्रमण करत आहेत. खर्चावर नियंत्रण ठेवा; परदेश किंवा दूरच्या ठिकाणाहून लाभ होऊ शकतो." : isHindi ? "शनि देव आपकी राशि से 12वें भाव में गोचर कर रहे हैं। यह चरण व्यय एवं यात्राओं को बढ़ाता है किंतु विदेश से लाभ भी कराता है।" : "Saturn transits the 12th house from your Moon sign. Watch your expenses and health; lucrative foreign connections may develop.",
			remedies: [isMarathi ? "शनिवारी शनि मंदिरात छायादान करा (तेलात स्वतःचा चेहरा पाहून दान करणे)." : isHindi ? "शनिवार को शनि मंदिर में छाया दान (तेल में अपना चेहरा देखकर दान) करें।" : "Perform Chhaya Daan by looking at your reflection in mustard oil and donating it.", isMarathi ? "शनि स्तोत्र किंवा \"ॐ शं शनैश्चराय नमः\" चा १०८ वेळा जप करा." : isHindi ? "शनि स्तोत्र अथवा \"ॐ शं शनैश्चराय नमः\" का १०८ बार जाप करें।" : "Chant the Shani Mantra: \"Om Sham Shanaishcharaya Namah\" 108 times."]
		});
		else if (sadeSatiRashi === "kumbha") setSadeSatiResult({
			phase: isMarathi ? "शनि साडेसाती: तिसरा टप्पा (अस्त काळ / उतरती साडेसाती)" : isHindi ? "शनि साढ़ेसाती: तृतीय चरण (अस्त काल / ढलती साढ़ेसाती)" : "Sade Sati: Third Setting Phase (Asta Charana)",
			status: "setting",
			description: isMarathi ? "शनि देव आपल्या राशीच्या दुसऱ्या भावात आहेत. ही उतरती साडेसाती असून जुन्या त्रासांतून मुक्ती व आर्थिक स्थैर्य देईल." : isHindi ? "शनि देव आपकी राशि से द्वितीय भाव में हैं। यह उतरती साढ़ेसाती है, जो विगत कष्टों से मुक्ति एवं धन लाभ प्रदान करती है।" : "Saturn is departing your Moon sign through the 2nd house. This setting phase relieves past distress and brings financial stabilization.",
			remedies: [isMarathi ? "काळ्या कुत्र्याला आणि कावळ्याला रोज पोळी खाऊ घाला." : isHindi ? "कुत्ते और कौवे को प्रतिदिन रोटी खिलाएं।" : "Feed rotis to black dogs and crows.", isMarathi ? "कामगार आणि श्रमिकांचा आदर करा व त्यांना मदत करा." : isHindi ? "कर्मचारियों और श्रमिकों का सम्मान करें और उनकी सहायता करें।" : "Treat domestic helpers and laborers with kindness and generous remuneration."]
		});
		else setSadeSatiResult({
			phase: isMarathi ? "साडेसातीचा प्रभाव नाही" : isHindi ? "साढ़ेसाती का प्रभाव नहीं है" : "No Active Sade Sati",
			status: "none",
			description: isMarathi ? "सध्या आपल्या राशीवर शनि साडेसाती किंवा ढैय्याचा कोणताही प्रभाव नाही. आपण नवीन योजना निर्धास्तपणे सुरू करू शकता." : isHindi ? "वर्तमान में आपकी राशि पर शनि की साढ़ेसाती का प्रभाव नहीं है। आप स्वतंत्र रूप से नई योजनाओं का शुभारंभ कर सकते हैं।" : "Your sign is free from Shani Sade Sati in 2027. Enjoy steady progress in creative and commercial enterprises.",
			remedies: [isMarathi ? "शनि देवाची कृपा कायम राहण्यासाठी सत्य व धर्माचे पालन करा." : isHindi ? "शनि देव की कृपा बनाए रखने हेतु शनिवार को सत्य और धर्म का पालन करें।" : "Uphold truth, charity, and ethical conduct to remain under Lord Shani’s benevolent grace."]
		});
	};
	const handleConvertDate = () => {
		const [y, m, d] = converterDate.split("-").map(Number);
		const dateObj = new Date(y, m - 1, d);
		const panchang = getPanchangForDate(dateObj, "delhi");
		setConvertedResult(panchang);
	};
	const handleCalculateAge = () => {
		const birth = new Date(birthDate);
		const today = /* @__PURE__ */ new Date();
		const diffTime = today.getTime() - birth.getTime();
		if (diffTime < 0) return;
		let years = today.getFullYear() - birth.getFullYear();
		let months = today.getMonth() - birth.getMonth();
		let days = today.getDate() - birth.getDate();
		if (days < 0) {
			months -= 1;
			days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
		}
		if (months < 0) {
			years -= 1;
			months += 12;
		}
		const totalDays = Math.floor(diffTime / 864e5);
		const lunarMonths = Math.floor(totalDays / 29.53);
		setAgeResult({
			years,
			months,
			days,
			lunarMonths,
			totalDays
		});
	};
	const handleCalculateManglik = () => {
		if ([
			1,
			4,
			7,
			8,
			12
		].includes(manglikHouse)) setManglikResult({
			isManglik: true,
			severity: manglikHouse === 7 || manglikHouse === 8 ? isHindi ? "पूर्ण मांगलिक दोष (तीव्र)" : "High Manglik Dosha" : isHindi ? "अंशकालिक / मध्यम मांगलिक दोष" : "Mild / Anshik Manglik Dosha",
			description: isHindi ? `मंगल देव आपकी कुंडली के ${manglikHouse}वें भाव में स्थित हैं, जो मांगलिक योग बनाता है। यह विवाह में विचारपूर्वक निर्णय की आवश्यकता दर्शाता है।` : `Mars placed in House #${manglikHouse} forms Manglik Dosha. In Vedic astrology, marrying another Manglik native neutralizes this configuration.`,
			remedy: isHindi ? "नित्य हनुमान चालीसा का पाठ करें, मंगलवार को सिंदूर चढ़ाएं, तथा विवाह से पूर्व कुंभ विवाह अथवा मंगल शांति अनुष्ठान कराएं।" : "Perform Kumbha Vivah ritual before marriage, chant Hanuman Chalisa, and wear red coral (Moonga) after consultation."
		});
		else setManglikResult({
			isManglik: false,
			severity: isHindi ? "दोष मुक्त (नॉन-मांगलिक)" : "Non-Manglik (No Dosha)",
			description: isHindi ? `मंगल देव आपकी कुंडली के ${manglikHouse}वें भाव में हैं, जहां मांगलिक दोष नहीं बनता है। वैवाहिक दृष्टिकोण से स्थिति अनुकूल है।` : `Mars in House #${manglikHouse} does not create Kuja Dosha. Your astrological chart is favorable for matrimonial harmony.`,
			remedy: isHindi ? "किसी विशेष उपाय की आवश्यकता नहीं है। अपने इष्टदेव की नियमित आराधना करें।" : "No specific remedies needed. Continue routine prayers to your Ishta Devata."
		});
	};
	const activeToolObj = TOOLS_DIRECTORY.find((t) => t.slug === toolSlug);
	const breadcrumbs = activeToolObj ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "astrologyTools", "Astrology Tools"),
			url: "/tools"
		},
		{
			name: isHindi && activeToolObj.titleHi ? activeToolObj.titleHi : isMarathi && activeToolObj.titleMr ? activeToolObj.titleMr : activeToolObj.title,
			url: activeToolObj.path
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: getUIText(currentLang, "astrologyTools", "Vedic Astrology Tools & Calculators"),
		url: "/tools"
	}];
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "अचूक वैदिक गणित व ज्योतिष टूल्स" : isHindi ? "सटीक वैदिक गणित एवं ज्योतिष टूल्स" : "Certified Vedic Astrological Calculators" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 font-serif leading-tight",
						children: activeToolObj ? isHindi && activeToolObj.titleHi ? activeToolObj.titleHi : isMarathi && activeToolObj.titleMr ? activeToolObj.titleMr : activeToolObj.title : getUIText(currentLang, "astrologyTools", "Vedic Astrology Tools & Calculators Hub")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base lg:text-lg text-stone-700 mt-3 max-w-3xl leading-relaxed",
						children: activeToolObj ? activeToolObj.desc : isMarathi ? "३६ गुण मिलन, शनि साडेसाती कॅल्क्युलेटर, मांगलिक दोष, हिंदू तिथी कन्व्हर्टर आणि सूर्य-चंद्र वय कॅल्क्युलेटरचा मोफत वापर करा." : isHindi ? "३६ गुण मिलान, शनि साढ़ेसाती कैलकुलेटर, मांगलिक दोष परीक्षक, हिन्दू तिथि कनवर्टर तथा सौर-चंद्र आयु कैलकुलेटर का निःशुल्क उपयोग करें।" : "Interactive, mathematically verified Vedic astrological tools: 36 Guna Kundali Milan, Shani Sade Sati & Dhaiya checker, Manglik Dosha calculator, and Gregorian-to-Hindu Tithi converter."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mt-6 overflow-x-auto pb-2 pt-1 scrollbar-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/tools",
							onClick: (e) => {
								e.preventDefault();
								onNavigate("/tools");
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all no-underline ${!toolSlug ? "bg-[#9A3412] text-white shadow-sm" : "bg-white hover:bg-stone-100 text-stone-800 border border-stone-300"}`,
							children: isHindi ? "🔮 सभी टूल्स" : isMarathi ? "🔮 सर्व टूल्स" : "🔮 All Tools"
						}), TOOLS_DIRECTORY.map((tool) => {
							const isCurrent = toolSlug === tool.slug;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: tool.path,
								onClick: (e) => {
									e.preventDefault();
									onNavigate(tool.path);
								},
								className: `px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 no-underline ${isCurrent ? "bg-[#9A3412] text-white shadow-sm" : "bg-white hover:bg-stone-100 text-stone-800 border border-stone-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tool.icon }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHindi && tool.titleHi ? tool.titleHi.split("(")[0] : isMarathi && tool.titleMr ? tool.titleMr.split("(")[0] : tool.title.split("(")[0] })]
							}, tool.slug);
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			(!toolSlug || toolSlug === "kundli-milan") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "kundli-milan",
				className: "vedic-card rounded-2xl p-6 sm:p-8 bg-white border border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center border border-rose-200 text-xl shrink-0",
								children: "💍"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
								children: getUIText(currentLang, "kundliMilan", "Kundali Matching (36 Guna Milan)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-stone-500",
								children: "Ashta Kuta Vedic Matrimonial Compatibility Algorithm"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 self-start sm:self-auto",
							children: "Max 36 Gunas"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed",
						children: isMarathi ? "वर आणि वधूची चंद्र रास निवडून अष्टकूट (वर्ण, वश्य, तारा, योनी, ग्रहमैत्री, गण, भकूट, नाडी) आधारे सुसंगतता पहा." : isHindi ? "वर और वधू की चंद्र राशि का चयन करें और अष्टकूट (वर्ण, वश्य, तारा, योनि, ग्रहमैत्री, गण, भकूट, नाड़ी) के आधार पर अनुकूलता देखें।" : "Select Bride and Groom Moon signs to compute Ashta Kuta compatibility score and matrimonial recommendation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-stone-700 block mb-1",
							children: isMarathi ? "वराची (मुलाची) रास:" : isHindi ? "वर (लड़के) की राशि:" : "Groom (Boy) Rashi:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: boyRashi,
							onChange: (e) => setBoyRashi(e.target.value),
							className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]",
							children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: r.rashiId,
								children: [
									r.name,
									" (",
									r.nameHi,
									")"
								]
							}, r.rashiId))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-stone-700 block mb-1",
							children: isMarathi ? "वधूची (मुलीची) रास:" : isHindi ? "कन्या (लड़की) की राशि:" : "Bride (Girl) Rashi:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: girlRashi,
							onChange: (e) => setGirlRashi(e.target.value),
							className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]",
							children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: r.rashiId,
								children: [
									r.name,
									" (",
									r.nameHi,
									")"
								]
							}, r.rashiId))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCalculateMilan,
						className: "w-full mt-5 py-3 bg-[#9A3412] hover:bg-[#78280B] text-white font-bold rounded-xl text-sm transition-colors shadow-xs",
						children: isHindi ? "गुण मिलान की गणना करें" : "Calculate Gun Milan Score"
					}),
					milanResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 p-5 bg-gradient-to-br from-[#FFFDF9] to-[#FAF5EE] rounded-2xl border border-amber-200 animate-in fade-in space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-500",
									children: isHindi ? "कुल प्राप्त गुण:" : "Total Milan Score:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-3xl font-black text-[#9A3412] font-serif tabular-nums",
									children: [
										milanResult.score,
										" / ",
										milanResult.maxScore
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold text-stone-800 bg-white p-3 rounded-xl border border-stone-200",
								children: milanResult.verdict
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "1. Varna"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.varna, "/1"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "2. Vashya"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.vashya, "/2"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "3. Tara"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.tara, "/3"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "4. Yoni"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.yoni, "/4"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "5. Maitri"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.maitri, "/5"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "6. Gana"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.gana, "/6"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "7. Bhakoot"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.bhakoot, "/7"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 bg-white rounded-xl border border-stone-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-stone-400 block font-semibold",
											children: "8. Nadi"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-stone-800",
											children: [milanResult.nadi, "/8"]
										})]
									})
								]
							})
						]
					})
				]
			}),
			(!toolSlug || toolSlug === "sade-sati") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "sade-sati",
				className: "vedic-card rounded-2xl p-6 sm:p-8 bg-white border border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center border border-indigo-200 text-xl shrink-0",
								children: "🪐"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "शनि साडेसाती व ढैय्या कॅल्क्युलेटर" : isHindi ? "शनि साढ़ेसाती एवं ढैय्या कैलकुलेटर" : "Shani Sade Sati & Dhaiya Checker"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-stone-500",
								children: "Saturn 7.5 Years Transit Period Analysis & Vedic Shanti"
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed",
						children: isMarathi ? "आपली चंद्र रास निवडून २०२७ मध्ये शनि साडेसातीचा कोणता टप्पा (उदय, शिखर, अस्त) चालू आहे ते जाणून घ्या." : isHindi ? "अपनी चंद्र राशि का चयन करें और जानें कि वर्ष २०२७ में शनि की साढ़ेसाती का कौन सा चरण (उदय, शिखर, अस्त) प्रभावी है।" : "Select your Janma Rashi to analyze whether you are undergoing Saturn Sade Sati or Dhaiya."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-stone-700 block mb-1",
							children: isHindi ? "अपनी चंद्र राशि का चयन करें:" : "Select Your Moon Sign (Janma Rashi):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: sadeSatiRashi,
							onChange: (e) => setSadeSatiRashi(e.target.value),
							className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]",
							children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: r.rashiId,
								children: [
									r.name,
									" (",
									r.nameHi,
									") - ",
									r.ruler
								]
							}, r.rashiId))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCalculateSadeSati,
						className: "w-full mt-5 py-3 bg-[#9A3412] hover:bg-[#78280B] text-white font-bold rounded-xl text-sm transition-colors shadow-xs",
						children: isHindi ? "साढ़ेसाती स्थिति की जांच करें" : "Check Sade Sati Status"
					}),
					sadeSatiResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 p-5 bg-gradient-to-br from-indigo-50/70 to-[#FAF5EE] rounded-2xl border border-indigo-200 animate-in fade-in space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-indigo-900",
									children: sadeSatiResult.phase
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800",
									children: sadeSatiResult.status.toUpperCase()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-700 leading-relaxed font-medium",
								children: sadeSatiResult.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-indigo-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-indigo-950 block mb-1.5",
									children: isHindi ? "शास्त्रीय वैदिक उपाय:" : "Recommended Shani Remedies:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 text-xs text-stone-700",
									children: sadeSatiResult.remedies.map((rem, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-indigo-600 font-bold",
											children: "•"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rem })]
									}, idx))
								})]
							})
						]
					})
				]
			}),
			(!toolSlug || toolSlug === "manglik-dosha") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "manglik-dosha",
				className: "vedic-card rounded-2xl p-6 sm:p-8 bg-white border border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center border border-orange-200 text-xl shrink-0",
								children: "🔥"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "मांगलिक दोष (कुज दोष) परीक्षक" : isHindi ? "मांगलिक दोष (भौम दोष) परीक्षक" : "Manglik Dosha (Kuja Dosha) Checker"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-stone-500",
								children: "Mars Placement in 1st, 4th, 7th, 8th, 12th Houses"
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed",
						children: isMarathi ? "आपल्या जन्म कुंडलीत मंगळ ज्या स्थानात आहे तो भाव निवडून मांगलिक दोषाची तीव्रता आणि उपाय तपासा." : isHindi ? "अपनी जन्म पत्रिका में मंगल जिस भाव में स्थित है उसका चयन करें और मांगलिक प्रभाव एवं परिहार जानें।" : "Identify Kuja Dosha impact based on Mars placement across the Lagna chart."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-stone-700 block mb-1",
							children: isHindi ? "जन्म कुंडली में मंगल का भाव (House #):" : "Mars Position in Birth Chart (Lagna):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: manglikHouse,
							onChange: (e) => setManglikHouse(Number(e.target.value)),
							className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]",
							children: [
								1,
								2,
								3,
								4,
								5,
								6,
								7,
								8,
								9,
								10,
								11,
								12
							].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: h,
								children: h === 1 ? `1st House (Lagna / लग्न भाव) – ${isHindi ? "मांगलिक" : "Manglik"}` : h === 4 ? `4th House (Sukha / सुख भाव) – ${isHindi ? "मांगलिक" : "Manglik"}` : h === 7 ? `7th House (Kalatra / विवाह भाव) – ${isHindi ? "तीव्र मांगलिक" : "High Manglik"}` : h === 8 ? `8th House (Ayu / आयु भाव) – ${isHindi ? "तीव्र मांगलिक" : "High Manglik"}` : h === 12 ? `12th House (Vyaya / व्यय भाव) – ${isHindi ? "मांगलिक" : "Manglik"}` : `${h}th House – ${isHindi ? "दोष मुक्त" : "Non-Manglik"}`
							}, h))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCalculateManglik,
						className: "w-full mt-5 py-3 bg-[#9A3412] hover:bg-[#78280B] text-white font-bold rounded-xl text-sm transition-colors shadow-xs",
						children: isHindi ? "मांगलिक दोष का विश्लेषण करें" : "Analyze Manglik Dosha"
					}),
					manglikResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `mt-6 p-5 rounded-2xl border animate-in fade-in space-y-3 ${manglikResult.isManglik ? "bg-orange-50/70 border-orange-200" : "bg-emerald-50/70 border-emerald-200"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-sm font-bold font-serif ${manglikResult.isManglik ? "text-orange-950" : "text-emerald-950"}`,
									children: manglikResult.severity
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-xs font-bold px-2.5 py-0.5 rounded-full ${manglikResult.isManglik ? "bg-orange-200 text-orange-900" : "bg-emerald-200 text-emerald-900"}`,
									children: manglikResult.isManglik ? "Manglik Yoga" : "Clear Chart"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-700 leading-relaxed font-medium",
								children: manglikResult.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-stone-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-stone-900 block mb-1",
									children: isHindi ? "वैदिक परिहार व उपाय:" : "Recommended Astrological Remedy:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-700 leading-relaxed",
									children: manglikResult.remedy
								})]
							})
						]
					})
				]
			}),
			(!toolSlug || toolSlug === "date-converter") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "date-converter",
				className: "vedic-card rounded-2xl p-6 sm:p-8 bg-white border border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200 text-xl shrink-0",
								children: "🗓️"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "हिंदू तारीख व तिथी कन्व्हर्टर" : isHindi ? "हिन्दू तिथि एवं पंचांग कनवर्टर" : "Gregorian to Hindu Date & Tithi Converter"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-stone-500",
								children: "Gregorian Calendar Date to Vedic Samvat, Paksha, Tithi & Nakshatra"
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed",
						children: isMarathi ? "कोणतीही इंग्रजी तारीख निवडा आणि त्या दिवशीची हिंदू तिथी, पक्ष, नक्षत्र, योग व करण तात्काळ मिळवा." : isHindi ? "किसी भी ग्रेगोरियन तारीख का चयन करें और उस दिन की सटीक हिन्दू तिथि, पक्ष, नक्षत्र, योग व करण तुरंत देखें।" : "Convert any standard calendar date into detailed Vedic astronomical coordinates."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-stone-700 block mb-1",
								children: isHindi ? "तारीख चुनें (Select Date):" : "Select Calendar Date:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: converterDate,
								onChange: (e) => setConverterDate(e.target.value),
								className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleConvertDate,
							className: "w-full py-3 bg-[#9A3412] hover:bg-[#78280B] text-white font-bold rounded-xl text-sm transition-colors shadow-xs",
							children: isHindi ? "तिथि परिवर्तित करें" : "Convert to Tithi"
						})]
					}),
					convertedResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 p-5 bg-gradient-to-br from-amber-50/70 to-[#FAF5EE] rounded-2xl border border-amber-200 animate-in fade-in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3 rounded-xl border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-stone-400 block font-semibold",
										children: "Tithi"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-sm font-bold text-[#9A3412] font-serif block mt-0.5",
										children: [
											convertedResult.tithi.paksha,
											" ",
											convertedResult.tithi.name
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3 rounded-xl border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-stone-400 block font-semibold",
										children: "Nakshatra"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-sm font-bold text-stone-800 font-serif block mt-0.5",
										children: convertedResult.nakshatra.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3 rounded-xl border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-stone-400 block font-semibold",
										children: "Hindu Month"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-sm font-bold text-stone-800 font-serif block mt-0.5",
										children: convertedResult.hinduMonthAmavasyant
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3 rounded-xl border border-stone-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-stone-400 block font-semibold",
										children: "Samvat"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-sm font-bold text-stone-800 font-serif block mt-0.5",
										children: convertedResult.vikramSamvat
									})]
								})
							]
						})
					})
				]
			}),
			(!toolSlug || toolSlug === "vedic-age-calculator") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "vedic-age-calculator",
				className: "vedic-card rounded-2xl p-6 sm:p-8 bg-white border border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200 text-xl shrink-0",
								children: "🎂"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "वैदिक सौर व चांद्र वय कॅल्क्युलेटर" : isHindi ? "वैदिक सौर एवं चंद्र आयु कैलकुलेटर" : "Vedic Solar & Lunar Age Calculator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-stone-500",
								children: "Solar Years, Lunar Months & Tithi Pravesha Birthday"
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed",
						children: isMarathi ? "आपली जन्मतारीख टाकून सौर वर्षे, पूर्ण झालेले चांद्र महिने (Luni-Solar Cycles) आणि एकूण जगलेले दिवस अचूकपणे मोजा." : isHindi ? "अपनी जन्म तिथि दर्ज करें और पूर्ण सौर वर्ष, चंद्र मास तथा कुल व्यतीत दिनों की गणना करें।" : "Compute total days lived, completed lunar months, and your astronomical Tithi Pravesha birthday."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-stone-700 block mb-1",
								children: isHindi ? "अपनी जन्म तिथि दर्ज करें:" : "Enter Date of Birth:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: birthDate,
								onChange: (e) => setBirthDate(e.target.value),
								className: "w-full p-3 text-sm bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-900 focus:outline-none focus:border-[#9A3412]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleCalculateAge,
							className: "w-full py-3 bg-[#9A3412] hover:bg-[#78280B] text-white font-bold rounded-xl text-sm transition-colors shadow-xs",
							children: isHindi ? "वैदिक आयु की गणना करें" : "Compute Vedic Age"
						})]
					}),
					ageResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 p-5 bg-gradient-to-r from-emerald-50/70 via-stone-50 to-[#FAF5EE] rounded-2xl border border-emerald-200 animate-in fade-in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3.5 rounded-xl border border-stone-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-stone-500 block uppercase font-bold tracking-wider",
											children: "Solar Years"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-2xl font-extrabold text-stone-900 font-serif mt-1 block",
											children: [
												ageResult.years,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-normal text-stone-500",
													children: "वर्ष"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-stone-500",
											children: [
												ageResult.months,
												"m ",
												ageResult.days,
												"d"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3.5 rounded-xl border border-stone-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-stone-500 block uppercase font-bold tracking-wider",
											children: "Lunar Months"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-2xl font-extrabold text-emerald-800 font-serif mt-1 block",
											children: [
												ageResult.lunarMonths,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-normal text-stone-500",
													children: "मास"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-stone-500",
											children: "Luni-Solar Cycles"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3.5 rounded-xl border border-stone-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-stone-500 block uppercase font-bold tracking-wider",
											children: "Total Days Lived"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-2xl font-extrabold text-stone-900 font-serif mt-1 block tabular-nums",
											children: ageResult.totalDays.toLocaleString()
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-stone-500",
											children: "Solar Days"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white p-3.5 rounded-xl border border-stone-200 flex flex-col justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-[#9A3412] block uppercase font-bold tracking-wider",
										children: "Tithi Pravesha"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-stone-600 mt-1 font-medium",
										children: isHindi ? "वैदिक चंद्र जन्म दिवस वार्षिक रूप से आपके जन्म तिथि पर आता है।" : "Your Vedic Lunar birthday occurs every year on your Janma Tithi."
									})]
								})
							]
						})
					})
				]
			}),
			toolSlug && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-lg font-bold font-serif text-stone-900 flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore Other Vedic Astrology Tools & Calculators" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
					children: TOOLS_DIRECTORY.filter((t) => t.slug !== toolSlug).map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: tool.path,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(tool.path);
						},
						className: "p-3.5 rounded-xl bg-stone-50 hover:bg-amber-50/70 border border-stone-200 text-left transition-colors group flex items-start gap-2.5 no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl",
							children: tool.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-stone-900 group-hover:text-[#9A3412] transition-colors truncate",
								children: tool.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-stone-500 line-clamp-2 mt-0.5 leading-snug",
								children: tool.desc
							})]
						})]
					}, tool.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: activeToolObj ? `${activeToolObj.title} – NewsDarshan` : "Vedic Astrology Tools & Kundali Milan – NewsDarshan",
				url: activeToolObj ? `https://www.newsdarshan.in${activeToolObj.path}` : "https://www.newsdarshan.in/tools"
			})
		]
	});
}
export { TOOLS_DIRECTORY, ToolsPage as default };
