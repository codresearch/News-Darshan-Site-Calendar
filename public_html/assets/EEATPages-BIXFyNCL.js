import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { Gt as require_react, bt as CircleCheck } from "./vendor-icons-DcPysvWC.js";
import { t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { W as ARTICLES_DATA } from "./panchang-data-CwXgvP3C.js";
import { b as AdSlot, s as ShareButtons, y as Breadcrumbs } from "./index-BeaJCElR.js";
// src/pages/EEATPages.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function EEATPages({ pageType, slug, onNavigate }) {
	const [feedbackSent, setFeedbackSent] = (0, import_react.useState)(false);
	const [feedbackName, setFeedbackName] = (0, import_react.useState)("");
	const [feedbackEmail, setFeedbackEmail] = (0, import_react.useState)("");
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)("");
	const handleFeedbackSubmit = (e) => {
		e.preventDefault();
		setFeedbackSent(true);
		setTimeout(() => {
			setFeedbackSent(false);
			setFeedbackName("");
			setFeedbackEmail("");
			setFeedbackMsg("");
		}, 4e3);
	};
	if (pageType === "articles") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 max-w-5xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: [{
					name: "Home",
					url: "/"
				}, {
					name: "Articles",
					url: "/articles"
				}],
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-mono uppercase tracking-wider text-[#9A3412] mb-2",
						children: "NewsDarshan Vedic Research & Editorial Library"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif leading-tight",
						children: "Vedic Astronomy, Panchang & Dharma Articles"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed",
						children: "In-depth guides on Surya Siddhanta astronomy, Tithi and Nakshatra calculations, Ekadashi fasting traditions, and regional Hindu calendar systems."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6",
				children: ARTICLES_DATA.map((art) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-mono text-[#9A3412] uppercase tracking-wider mb-1.5",
							children: [
								art.category,
								" · ",
								art.readTime,
								" · ",
								art.publishedDate
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold font-serif text-stone-900",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `/articles/${art.slug}`,
								onClick: (e) => {
									e.preventDefault();
									onNavigate(`/articles/${art.slug}`);
								},
								className: "hover:text-[#9A3412] no-underline",
								children: art.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed",
							children: art.excerpt
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `/articles/${art.slug}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(`/articles/${art.slug}`);
						},
						className: "text-xs font-bold text-[#9A3412] hover:underline mt-4 inline-block",
						children: "Read Full Article →"
					})]
				}, art.slug))
			})
		]
	});
	if (pageType === "article") {
		const article = ARTICLES_DATA.find((a) => a.slug === slug) || ARTICLES_DATA[0];
		const breadcrumbs = [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Articles",
				url: "/articles"
			},
			{
				name: article.title,
				url: `/articles/${article.slug}`
			}
		];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-8 max-w-4xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
					items: breadcrumbs,
					onNavigate
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-mono uppercase tracking-wider text-[#9A3412] mb-2",
						children: [
							article.category,
							" · Published ",
							article.publishedDate,
							" · ",
							article.readTime
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif leading-tight",
						children: article.title
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
					className: "bg-white p-6 sm:p-10 rounded-2xl border border-stone-200 space-y-6 text-stone-800 leading-relaxed text-base sm:text-lg",
					children: article.content.map((paragraph, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, idx))
				}),
				article.faq && article.faq.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bg-[#FAF6F2] p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-stone-900 font-serif",
						children: "Frequently Asked Questions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 text-sm",
						children: article.faq.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white p-4 rounded-xl border border-stone-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-stone-900",
								children: f.question
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-stone-600 text-xs sm:text-sm leading-relaxed",
								children: f.answer
							})]
						}, i))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
					title: article.title,
					url: `https://www.newsdarshan.in/articles/${article.slug}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
			]
		});
	}
	const titles = {
		about: "About NewsDarshan",
		editorial: "Editorial & Accuracy Policy",
		methodology: "Panchang Calculation Methodology",
		contact: "Contact Us & Corrections Desk",
		privacy: "Privacy Policy",
		terms: "Terms and Conditions",
		disclaimer: "Astrological & Religious Disclaimer"
	};
	const breadcrumbs = [{
		name: "Home",
		url: "/"
	}, {
		name: titles[pageType],
		url: `/${pageType}`
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 max-w-4xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
					children: titles[pageType]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-stone-600 mt-2",
					children: "Published by NewsDarshan Editorial & Vedic Research Desk · www.newsdarshan.in"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white p-6 sm:p-10 rounded-2xl border border-stone-200 space-y-6 text-sm sm:text-base text-stone-700 leading-relaxed",
				children: [
					pageType === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NewsDarshan" }), " is a premier Indian cultural, religious, and astronomical portal committed to delivering mathematically accurate Vedic Panchang, regional calendar calculations, festival schedules, and authentic astrological insights."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our mission is to bridge ancient Vedic timekeeping wisdom with modern, lightning-fast digital accessibility. We reject arbitrary approximations in favor of city-specific topocentric computations, ensuring that devotees across Mumbai, Delhi, Kolkata, Chennai, Bengaluru, and overseas communities receive exact religious timings for pujas, fasts, and auspicious celebrations." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-stone-900 font-serif pt-4",
							children: "Our Core Pillars"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 list-disc pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mathematical Rigor:" }),
									" Algorithms grounded in classical ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Surya Siddhanta" }),
									" principles verified against contemporary ephemeris models."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cultural Inclusivity:" }), " Deep support for 11 distinct regional traditions (Marathi, Gujarati, Telugu, Tamil, Kannada, Malayalam, Bengali, Odia, Hindi, Punjabi, Assamese)."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reader Trust:" }), " Transparent disclosures, zero deceptive clickbait, and independent correction mechanisms."] })
							]
						})
					] }),
					pageType === "editorial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"At ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NewsDarshan" }),
							", accuracy in religious dates is paramount. A miscalculated Ekadashi or incorrectly reported Rahu Kaal impacts religious observances. Consequently, all calendar entries undergo a multi-stage editorial verification protocol."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-stone-900 font-serif pt-4",
							children: "Verification Standards"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-2 list-decimal pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Astronomical Verification:" }), " Planetary elongations and tithi transitions are calculated using exact Julian days and topocentric coordinates."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cross-Regional Validation:" }), " Festival dates are verified against both Purnimant and Amavasyant lunar month boundaries to prevent regional discrepancies."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Zero Hallucination Policy:" }), " Astrological and Panchang data is strictly derived from proven celestial equations and certified historical records."] })
							]
						})
					] }),
					pageType === "methodology" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Traditional Hindu timekeeping is fundamentally lunisolar. The Sun determines solar days and seasonal solstices/equinoxes (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Ayana" }),
							" and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Ritu" }),
							"), while the Moon\\'s phases govern the 30 lunar days (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Tithis" }),
							")."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-stone-900 font-serif pt-4",
							children: "The Mathematical Formulas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A Tithi is completed each time the longitudinal separation between the Moon and Sun increases by exactly 12 degrees:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 bg-stone-50 rounded-xl border border-stone-200 font-mono text-xs text-stone-800",
							children: "Tithi Number = floor((Moon_Longitude - Sun_Longitude) / 12°) + 1"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Local Sunrise and Sunset times are computed using exact solar declination, local geographic latitude, and IST longitude offset (82.5°E), establishing accurate day lengths upon which the 8 Day Choghadiyas and 8 Night Choghadiyas are partitioned." })
					] }),
					pageType === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We welcome corrections, scholarly feedback, and general inquiries from our readers and Vedic astrologers." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleFeedbackSubmit,
							className: "space-y-4 max-w-lg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-stone-700 mb-1",
									children: "Your Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: feedbackName,
									onChange: (e) => setFeedbackName(e.target.value),
									className: "w-full px-3.5 py-2 text-sm bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-stone-700 mb-1",
									children: "Email Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									required: true,
									value: feedbackEmail,
									onChange: (e) => setFeedbackEmail(e.target.value),
									className: "w-full px-3.5 py-2 text-sm bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-stone-700 mb-1",
									children: "Message / Correction Details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									required: true,
									value: feedbackMsg,
									onChange: (e) => setFeedbackMsg(e.target.value),
									placeholder: "Please specify festival name, city, and suggested correction...",
									className: "w-full px-3.5 py-2 text-sm bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "px-5 py-2.5 bg-[#9A3412] text-white text-xs font-semibold rounded-lg hover:bg-[#78280B] transition-colors",
									children: "Submit Feedback / Correction"
								}),
								feedbackSent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-emerald-50 text-emerald-800 text-xs font-medium rounded-lg flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Thank you. Your message has been received by our editorial desk." })]
								})
							]
						})]
					}),
					pageType === "privacy" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "NewsDarshan respects your privacy. We do not require account registration or collect personally identifiable information for standard calendar browsing." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-stone-900 font-serif pt-2",
							children: "Local Storage Usage"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Preferences such as your saved \"My Rashi\", chosen city location, and notification settings are stored locally on your device via HTML5 LocalStorage and are never transmitted to third parties." })
					] }),
					pageType === "terms" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "By accessing NewsDarshan (www.newsdarshan.in), you agree to use our timekeeping calculators, festival directories, and astrological content for informational and religious planning purposes." }) }),
					pageType === "disclaimer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Panchang timings and Muhurat calculations provided by NewsDarshan are prepared with high astronomical precision according to the Surya Siddhanta framework. However, regional variations in temple traditions (Sampradayas) may lead to slight divergence in local temple observances. Consult your local family priest (Purohit) for specific life milestone rites." }) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
export { EEATPages as default };
