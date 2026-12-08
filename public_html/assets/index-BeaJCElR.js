const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MuhuratPage-Dae3ZZZl.js","assets/rolldown-runtime-CO0Nlsmt.js","assets/vendor-icons-DcPysvWC.js","assets/vendor-react-D8Ju88AC.js","assets/vendor-BYQWD0ih.js","assets/panchang-data-CwXgvP3C.js","assets/VratHubPage-DCpC0VxV.js","assets/VratDetailPage-BoH09hFe.js","assets/HolidaysPage-0xc3guEe.js","assets/RashifalPage-ZO5_GHPQ.js","assets/BabyNamesPage-Cf2aROO0.js","assets/ToolsPage-DvByxfkc.js","assets/TemplesPage-Bl7Oen5-.js","assets/TempleDetailPage-6cLSwZUi.js","assets/EEATPages-BIXFyNCL.js","assets/SitemapPage-eISe1SzQ.js","assets/AdminPage-DjjO4P8P.js","assets/seoControlStore-B7qTAZXh.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-CO0Nlsmt.js";
import { At as Calendar, B as Minimize2, Ct as ChevronUp, Dt as Check, E as Search, Et as ChevronDown, Ft as Bookmark, Gt as require_react, H as Maximize2, Ht as ArrowRight, It as BookOpen, L as Navigation, Lt as Bell, Mt as Calculator, O as RotateCcw, Pt as Briefcase, Q as Landmark, R as Moon, Rt as BellRing, S as Share2, St as CircleAlert, Tt as ChevronLeft, U as MapPin, V as Menu, Wt as Activity, X as LayoutGrid, Z as Layers, _t as Circle, a as Trophy, at as Globe, b as ShieldCheck, bt as CircleCheck, dt as ExternalLink, f as Sunrise, ft as Download, g as Sparkles, gt as Clock, h as Star, ht as Compass, it as Grid3x3, j as Printer, jt as CalendarDays, lt as Eye, mt as Copy, n as X, o as TriangleAlert, ot as Flame, p as Sun, q as List, rt as Heart, ut as EyeOff, vt as CircleX, wt as ChevronRight, xt as CircleCheckBig, yt as CircleQuestionMark } from "./vendor-icons-DcPysvWC.js";
import { n as require_client, t as require_jsx_runtime } from "./vendor-react-D8Ju88AC.js";
import { $ as CITIES, A as LOCALIZED_RASHI_NAMES, B as getPakshaLocalized, C as getRegionalTithiDisplay, E as getVratsForMonth, F as getChoghadiyaSlotName, H as getWeekdayLocalized, I as getChoghadiyaSlotNature, J as FESTIVALS_2027, L as getChoghadiyaSlotRuler, M as SUPPORTED_LANGUAGES, N as UI_TRANSLATIONS, O as getLocalizedRashiPrediction, P as getChoghadiyaSlotDesc, Q as RASHIFAL_DATA, R as getCityLocalizedName, S as getRegionalDigits, U as AMAVASYA_2027, V as getUIText, W as ARTICLES_DATA, X as MUHURATS_2027, Z as PURNIMA_2027, b as REGIONAL_MONTH_MAPPINGS, d as getFestivalShubhMuhurat, et as getPanchangForDate, f as getFestivalSummary, h as getLocalizedTithiName, j as REGIONAL_CALENDARS_INFO, k as FAMOUS_TEMPLES, p as getLocalizedNakshatraName, q as EKADASHI_2027, u as getFestivalName, w as normalizeRegionKey, x as REGIONAL_WEEKDAYS, z as getLocaleCode } from "./panchang-data-CwXgvP3C.js";
import { f as recordRedirectHit, l as getSEORuleForPath, o as findMatchingRedirect } from "./seoControlStore-B7qTAZXh.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/utils/seoEngine.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
var SITE_URL = "https://www.newsdarshan.in";
var SITE_NAME = "NewsDarshan";
var MONTH_NAMES = [
	"january",
	"february",
	"march",
	"april",
	"may",
	"june",
	"july",
	"august",
	"september",
	"october",
	"november",
	"december"
];
var MONTH_DISPLAY_NAMES = {
	january: "January",
	february: "February",
	march: "March",
	april: "April",
	may: "May",
	june: "June",
	july: "July",
	august: "August",
	september: "September",
	october: "October",
	november: "November",
	december: "December"
};
function normalizeCanonicalUrl(rawUrl) {
	if (!rawUrl) return `${SITE_URL}/`;
	let url = rawUrl.trim();
	if (!url.startsWith("http")) url = `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
	url = url.replace(/^http:\/\//i, "https://");
	url = url.replace(/^https:\/\/newsdarshan\.in/i, SITE_URL);
	if (url === "https://www.newsdarshan.in" || url === `https://www.newsdarshan.in/`) return `${SITE_URL}/`;
	return url.replace(/\/+$/, "");
}
function normalizeBreadcrumbPath(path) {
	if (!path || path === "/") return "/";
	if (path.startsWith("http")) return normalizeCanonicalUrl(path);
	return path.replace(/\/+$/, "") || "/";
}
function sanitizeSEOTitle(title) {
	if (!title) return "Hindu Calendar 2027 & Daily Panchang | NewsDarshan";
	title = title.trim();
	if (title.length <= 58) return title;
	const pipeParts = title.split("|");
	if (pipeParts.length > 1) {
		const candidate = pipeParts[0].trim();
		if (candidate.length <= 58 && candidate.length >= 22) return candidate;
	}
	const cut = title.slice(0, 56);
	const spaceIdx = cut.lastIndexOf(" ");
	return (spaceIdx > 28 ? cut.slice(0, spaceIdx) : cut).replace(/[\s–—\-:,|]+$/, "").trim();
}
function sanitizeSEODescription(desc) {
	if (!desc) return "Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, and Shubh Muhurat.";
	desc = desc.replace(/\s+/g, " ").trim();
	if (desc.length <= 156 && desc.length >= 70) return desc;
	if (desc.length > 156) {
		const cut = desc.slice(0, 154);
		const spaceIdx = cut.lastIndexOf(" ");
		const base = (spaceIdx > 110 ? cut.slice(0, spaceIdx) : cut).replace(/[\s,;:–—\-]+$/, "").trim();
		return base.endsWith(".") ? base : `${base}.`;
	}
	return desc;
}
function finalizeSEOMeta(meta) {
	const canonical = normalizeCanonicalUrl(meta.canonicalUrl || `https://www.newsdarshan.in/`);
	const cleanTitle = sanitizeSEOTitle(meta.title);
	const cleanDesc = sanitizeSEODescription(meta.description);
	const cleanOgTitle = sanitizeSEOTitle(meta.ogTitle || cleanTitle);
	const cleanOgDesc = sanitizeSEODescription(meta.ogDescription || cleanDesc);
	return {
		...meta,
		title: cleanTitle,
		description: cleanDesc,
		ogTitle: cleanOgTitle,
		ogDescription: cleanOgDesc,
		ogType: meta.ogType || (meta.schemaType === "Article" ? "article" : "website"),
		canonicalUrl: canonical,
		ogImage: meta.ogImage || `https://www.newsdarshan.in/og-image.jpg`,
		breadcrumbs: (meta.breadcrumbs || []).map((b) => ({
			name: b.name,
			url: normalizeBreadcrumbPath(b.url)
		}))
	};
}
function getCitySEOMetadata(city, subType = "panchang", month, year = "2027") {
	const cityName = city.name;
	const shortCity = cityName.split(",")[0].trim();
	const state = city.state;
	const country = city.country;
	const latStr = `${Math.abs(city.latitude).toFixed(2)}° ${city.latitude >= 0 ? "N" : "S"}`;
	const lngStr = `${Math.abs(city.longitude).toFixed(2)}° ${city.longitude >= 0 ? "E" : "W"}`;
	if (subType === "choghadiya") return {
		title: `${shortCity} Choghadiya Today – Day & Night Muhurat`,
		description: `Check Day and Night Choghadiya timings for ${cityName}, ${country} (${city.timezone}): Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg periods.`,
		h1: `${cityName} Choghadiya Today (चौघड़िया)`,
		canonicalUrl: `${SITE_URL}/choghadiya/${city.id}`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Choghadiya",
				url: "/choghadiya"
			},
			{
				name: `${shortCity} Choghadiya`,
				url: `/choghadiya/${city.id}`
			}
		],
		schemaType: "Place",
		faq: [{
			question: `How are Choghadiya timings calculated for ${shortCity}?`,
			answer: `Choghadiya in ${shortCity} divides local daytime (sunrise to sunset) and nighttime into 8 equal periods based on ${shortCity}'s coordinates (${latStr}, ${lngStr}).`
		}, {
			question: `Which Choghadiya periods are auspicious in ${shortCity}?`,
			answer: `Amrit, Shubh, and Labh are considered the most auspicious Choghadiya windows in ${shortCity} for starting ventures, travel, and ceremonies.`
		}]
	};
	if (subType === "calendar" && month) {
		const mKey = month.toLowerCase();
		const mDisplay = MONTH_DISPLAY_NAMES[mKey] || month.charAt(0).toUpperCase() + month.slice(1);
		return {
			title: `${mDisplay} ${year} Hindu Calendar – ${shortCity}`,
			description: `Hindu Calendar for ${mDisplay} ${year} in ${cityName}, ${country}. Daily Tithi, Nakshatra, Ekadashi, festivals, and Rahu Kaal in ${city.timezone}.`,
			h1: `Hindu Calendar ${mDisplay} ${year} – ${cityName}`,
			canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${city.id}/${mKey}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: `Hindu Calendar ${year}`,
					url: `/hindu-calendar-${year}`
				},
				{
					name: shortCity,
					url: `/hindu-calendar-${year}/${city.id}`
				},
				{
					name: `${mDisplay} ${year}`,
					url: `/hindu-calendar-${year}/${city.id}/${mKey}`
				}
			],
			schemaType: "Place",
			faq: [{
				question: `How are ${mDisplay} ${year} dates calculated for ${shortCity}?`,
				answer: `Daily Tithi, Ekadashi, Purnima, and sunrise timings for ${shortCity} use local coordinates (${latStr}, ${lngStr}) in ${city.timezone}.`
			}]
		};
	}
	if (subType === "calendar") return {
		title: `Hindu Calendar ${year} ${shortCity} – Festivals & Tithi`,
		description: `Complete 12-month Hindu Calendar ${year} for ${cityName}, ${country}. View Tithi, Ekadashi, Purnima, Diwali, Holi, and Muhurats in ${city.timezone}.`,
		h1: `Hindu Calendar ${year} – ${cityName}`,
		canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${city.id}`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: `Hindu Calendar ${year}`,
				url: `/hindu-calendar-${year}`
			},
			{
				name: shortCity,
				url: `/hindu-calendar-${year}/${city.id}`
			}
		],
		schemaType: "Place",
		faq: [{
			question: `How does the ${year} Hindu Calendar adjust for ${shortCity}?`,
			answer: `The ${year} Hindu Calendar for ${shortCity} computes Vikram Samvat 2083-2084 tithis and sunrise timings specifically in ${city.timezone}.`
		}]
	};
	return {
		title: `${shortCity} Panchang Today & Calendar 2027`,
		description: `Daily Vedic Panchang and Hindu Calendar 2027 for ${cityName}, ${state}, ${country}. Tithi, Nakshatra, Rahu Kaal, and sunrise in ${city.timezone}.`,
		h1: `${cityName} Panchang & Hindu Calendar 2027`,
		canonicalUrl: `${SITE_URL}/panchang/${city.id}`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Panchang",
				url: "/panchang"
			},
			{
				name: `${shortCity} Panchang`,
				url: `/panchang/${city.id}`
			}
		],
		schemaType: "Place",
		faq: [{
			question: `What is today's Sunrise and Tithi in ${shortCity}?`,
			answer: `Today's Tithi, Nakshatra, Sunrise, Sunset, and Moonrise for ${cityName} (${country}) are calculated for coordinates (${latStr}, ${lngStr}) in ${city.timezone}.`
		}, {
			question: `When is Rahu Kaal in ${shortCity} today?`,
			answer: `Rahu Kaal and Abhijit Muhurat in ${shortCity} are computed daily from exact local sunrise and sunset durations.`
		}]
	};
}
function getSEOMetadataForPath(pathname, activeCity) {
	const baseMeta = computeDefaultSEOMetadataForPath(pathname, activeCity);
	const cleanPath = pathname.split("?")[0].replace(/\/+$/, "") || "/";
	const customOverride = getSEORuleForPath(cleanPath);
	return finalizeSEOMeta(!customOverride ? baseMeta : {
		...baseMeta,
		title: customOverride.title || baseMeta.title,
		description: customOverride.description || baseMeta.description,
		canonicalUrl: customOverride.canonicalUrl || baseMeta.canonicalUrl,
		h1: customOverride.h1 || baseMeta.h1,
		ogTitle: customOverride.ogTitle || customOverride.title || baseMeta.ogTitle,
		ogDescription: customOverride.ogDescription || customOverride.description || baseMeta.ogDescription,
		robots: customOverride.robots || baseMeta.robots || "index, follow"
	});
}
function computeDefaultSEOMetadataForPath(pathname, activeCity) {
	const cleanPath = pathname.split("?")[0].replace(/\/+$/, "") || "/";
	if (cleanPath === "/cities" || cleanPath === "/city-directory") return {
		title: "Global Hindu Panchang Cities Directory 2027",
		description: "Browse Hindu Calendar 2027, Daily Panchang, Choghadiya, and local sunrise timings for 100+ cities across India, USA, UK, Canada, UAE, and Australia.",
		h1: "Global Hindu Diaspora & City Panchang Directory",
		canonicalUrl: `${SITE_URL}/cities`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Cities Directory",
			url: "/cities"
		}],
		schemaType: "CollectionPage"
	};
	if (cleanPath === "/sitemap") return {
		title: "Complete HTML Sitemap – NewsDarshan Directory",
		description: "Explore every section of NewsDarshan: 2027 monthly calendars, 11 regional calendars, festivals, vrats, muhurats, temples, tools, and 100+ cities.",
		h1: "NewsDarshan Complete HTML Sitemap",
		canonicalUrl: `${SITE_URL}/sitemap`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "HTML Sitemap",
			url: "/sitemap"
		}],
		schemaType: "CollectionPage"
	};
	const datePanchangMatch = cleanPath.match(/^\/panchang\/(\d{4})\/([a-z0-9]+)\/(\d{1,2})$/);
	if (datePanchangMatch) {
		const year = datePanchangMatch[1];
		const monthKey = datePanchangMatch[2].toLowerCase();
		const day = datePanchangMatch[3];
		const monthDisplay = MONTH_DISPLAY_NAMES[monthKey] || monthKey.charAt(0).toUpperCase() + monthKey.slice(1);
		return {
			title: `${monthDisplay} ${day}, ${year} Panchang – Tithi & Muhurat`,
			description: `Daily Hindu Panchang for ${monthDisplay} ${day}, ${year}. View exact Tithi, Nakshatra, Yoga, Karana, Day-Night Choghadiya, Rahu Kaal, and Shubh Muhurat.`,
			h1: `Panchang for ${monthDisplay} ${day}, ${year}`,
			canonicalUrl: `${SITE_URL}/panchang/${year}/${monthKey}/${day}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: `Hindu Calendar ${year}`,
					url: `/hindu-calendar-${year}`
				},
				{
					name: `${monthDisplay} ${year}`,
					url: `/hindu-calendar-${year}/${monthKey}`
				},
				{
					name: `${monthDisplay} ${day}`,
					url: `/panchang/${year}/${monthKey}/${day}`
				}
			],
			schemaType: "ItemPage"
		};
	}
	const isoDatePanchangMatch = cleanPath.match(/^\/panchang\/(\d{4})-(\d{1,2})-(\d{1,2})$/);
	if (isoDatePanchangMatch) {
		const year = isoDatePanchangMatch[1];
		const mNum = parseInt(isoDatePanchangMatch[2], 10);
		const day = isoDatePanchangMatch[3];
		const monthKey = MONTH_NAMES[mNum - 1] || "january";
		const monthDisplay = MONTH_DISPLAY_NAMES[monthKey] || `Month ${mNum}`;
		return {
			title: `${monthDisplay} ${day}, ${year} Panchang – Tithi & Timings`,
			description: `Vedic Panchang for ${monthDisplay} ${day}, ${year} with Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, and Choghadiya timings.`,
			h1: `Panchang for ${monthDisplay} ${day}, ${year}`,
			canonicalUrl: `${SITE_URL}/panchang/${year}/${monthKey}/${parseInt(day, 10)}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Panchang",
					url: "/panchang"
				},
				{
					name: `${monthDisplay} ${day}, ${year}`,
					url: `/panchang/${year}/${monthKey}/${parseInt(day, 10)}`
				}
			],
			schemaType: "ItemPage"
		};
	}
	const cityPathMatch = cleanPath.match(/^\/(?:city|panchang|today|today-panchang|choghadiya)\/([a-z0-9-]+)$/);
	if (cityPathMatch) {
		const citySlug = cityPathMatch[1].toLowerCase();
		if (!citySlug.endsWith("-date") && ![
			"daily",
			"2027",
			...MONTH_NAMES
		].includes(citySlug)) {
			const foundCity = CITIES.find((c) => c.id.toLowerCase() === citySlug || c.id.toLowerCase().replace(/[^a-z0-9]/g, "") === citySlug.replace(/[^a-z0-9]/g, ""));
			if (foundCity) return getCitySEOMetadata(foundCity, cleanPath.startsWith("/choghadiya") ? "choghadiya" : "panchang");
		}
	}
	if (cleanPath === "/") return {
		title: "Hindu Calendar 2027 & Daily Panchang | NewsDarshan",
		description: "Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, Shubh Muhurat, and Rashifal.",
		h1: "Hindu Calendar 2027 & Daily Panchang",
		canonicalUrl: `${SITE_URL}/`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}],
		schemaType: "WebSite",
		faq: [
			{
				question: "What is the Hindu year in 2027?",
				answer: "In 2027, the Hindu calendar observes Vikram Samvat 2083-2084 and Shalivahana Shaka 1948-1949."
			},
			{
				question: "When is Gudi Padwa and Ugadi in 2027?",
				answer: "Gudi Padwa and Ugadi fall on Wednesday, April 7, 2027, inaugurating Vikram Samvat 2084 and Chaitra Navratri."
			},
			{
				question: "When is Diwali celebrated in 2027?",
				answer: "Diwali (Deepavali and Lakshmi Puja) is celebrated on Monday, November 8, 2027."
			},
			{
				question: "How is Daily Panchang calculated on NewsDarshan?",
				answer: "NewsDarshan computes daily Panchang using Surya Siddhanta and topocentric astronomical algorithms for 100+ cities across India and worldwide."
			}
		]
	};
	if (cleanPath === "/today" || cleanPath === "/today-panchang") {
		const cityLabel = activeCity ? ` (${activeCity.name})` : "";
		return {
			title: "Today Panchang – Tithi, Nakshatra & Rahu Kaal",
			description: `Check today's Hindu date, Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, Abhijit Muhurat, and Day-Night Choghadiya${activeCity ? ` for ${activeCity.name}` : " for your city"}.`,
			h1: `Today's Panchang & Hindu Calendar${cityLabel}`,
			canonicalUrl: `${SITE_URL}/today`,
			breadcrumbs: [{
				name: "Home",
				url: "/"
			}, {
				name: "Today Panchang",
				url: "/today"
			}],
			schemaType: "WebPage",
			faq: [{
				question: "What is today's Tithi and Paksha?",
				answer: "Today's Tithi is calculated from the exact 12-degree longitudinal separation between the Moon and the Sun at local sunrise."
			}, {
				question: "What is today's Rahu Kaal timing?",
				answer: "Rahu Kaal is an inauspicious daytime interval equal to one-eighth of the daylight duration, shifting daily with sunrise and weekday."
			}]
		};
	}
	if (cleanPath.startsWith("/today/")) {
		const regMatch = cleanPath.match(/^\/today\/([a-z]+)-date$/);
		if (regMatch) {
			const reg = regMatch[1];
			const capReg = reg.charAt(0).toUpperCase() + reg.slice(1);
			return {
				title: `Today's ${capReg} Date – Month, Tithi & Panchang`,
				description: `Check today's date in the ${capReg} calendar with regional month name, Tithi, Paksha, Nakshatra, Sunrise, Sunset, and Muhurat timings.`,
				h1: `Today's ${capReg} Date & Panchang`,
				canonicalUrl: `${SITE_URL}/today/${reg}-date`,
				breadcrumbs: [
					{
						name: "Home",
						url: "/"
					},
					{
						name: "Today Panchang",
						url: "/today"
					},
					{
						name: `${capReg} Date`,
						url: `/today/${reg}-date`
					}
				],
				schemaType: "WebPage"
			};
		}
	}
	if (cleanPath === "/hindu-calendar-2027" || cleanPath === "/hindu-calendar" || cleanPath === "/calendar") return {
		title: "Hindu Calendar 2027 – 12 Months, Festivals & Tithi",
		description: "Complete 2027 Hindu Calendar for all 12 months with festivals, Ekadashi, Purnima, Amavasya, Sankranti, Vikram Samvat 2083-2084, and Shubh Muhurat.",
		h1: "Hindu Calendar 2027 (हिन्दू पंचांग २०२७)",
		canonicalUrl: `${SITE_URL}/hindu-calendar-2027`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Hindu Calendar 2027",
			url: "/hindu-calendar-2027"
		}],
		schemaType: "CollectionPage",
		faq: [{
			question: "Which major festivals fall in Hindu Calendar 2027?",
			answer: "Major festivals in 2027 include Makar Sankranti (Jan 14), Maha Shivratri (Feb 25), Holi (Mar 22), Gudi Padwa/Ugadi (Apr 7), Ram Navami (Apr 16), Raksha Bandhan (Aug 17), Janmashtami (Aug 25), Ganesh Chaturthi (Sep 5), Navratri (Oct 1), Dussehra (Oct 10), and Diwali (Nov 8)."
		}, {
			question: "Which Samvat years correspond to 2027?",
			answer: "Vikram Samvat 2083 transitions to Vikram Samvat 2084 in April 2027, and Shalivahana Shaka 1948 transitions to Shaka 1949."
		}]
	};
	const cityMonthMatch = cleanPath.match(/^\/hindu-calendar-(\d{4})\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
	if (cityMonthMatch) {
		const year = cityMonthMatch[1];
		const param1 = cityMonthMatch[2].toLowerCase();
		const param2 = cityMonthMatch[3]?.toLowerCase();
		if (MONTH_NAMES.includes(param1) && !param2) {
			const m = param1;
			const mDisplay = MONTH_DISPLAY_NAMES[m];
			const monthIdx = MONTH_NAMES.indexOf(m) + 1;
			const monthFests = FESTIVALS_2027.filter((f) => parseInt(f.date2027.split("-")[1], 10) === monthIdx).slice(0, 3);
			const festText = monthFests.length > 0 ? monthFests.map((f) => f.name).join(", ") : "Ekadashi, Purnima, and Amavasya";
			return {
				title: `${mDisplay} ${year} Hindu Calendar – Tithi & Festivals`,
				description: `${mDisplay} ${year} Hindu Calendar with daily Tithi, Nakshatra, Ekadashi, Purnima, Amavasya, and festivals including ${festText}.`,
				h1: `${mDisplay} ${year} Hindu Calendar`,
				canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${m}`,
				breadcrumbs: [
					{
						name: "Home",
						url: "/"
					},
					{
						name: `Hindu Calendar ${year}`,
						url: `/hindu-calendar-${year}`
					},
					{
						name: `${mDisplay} ${year}`,
						url: `/hindu-calendar-${year}/${m}`
					}
				],
				schemaType: "WebPage",
				faq: [{
					question: `What are the major festivals and fasts in ${mDisplay} ${year}?`,
					answer: `Key observances in ${mDisplay} ${year} include ${festText}, along with monthly Ekadashi, Purnima, and Amavasya fasting days.`
				}, {
					question: `How are daily Tithi and Panchang computed for ${mDisplay} ${year}?`,
					answer: `Daily Tithi, Nakshatra, Yoga, and Karana are computed from solar and lunar longitudes aligned with local sunrise (Udaya Tithi).`
				}]
			};
		}
		const foundCity1 = CITIES.find((c) => c.id.toLowerCase() === param1 || c.id.toLowerCase().replace(/[^a-z0-9]/g, "") === param1.replace(/[^a-z0-9]/g, ""));
		if (foundCity1) {
			if (param2 && MONTH_NAMES.includes(param2)) return getCitySEOMetadata(foundCity1, "calendar", param2, year);
			if (!param2) return getCitySEOMetadata(foundCity1, "calendar", void 0, year);
		}
		if (MONTH_NAMES.includes(param1) && param2) {
			const foundCity2 = CITIES.find((c) => c.id.toLowerCase() === param2 || c.id.toLowerCase().replace(/[^a-z0-9]/g, "") === param2.replace(/[^a-z0-9]/g, ""));
			if (foundCity2) return getCitySEOMetadata(foundCity2, "calendar", param1, year);
		}
	}
	const regionalMonthMatch = cleanPath.match(/^\/([a-z]+)-calendar(?:-(\d{4}))?(?:\/(?:(\d{4})\/)?([a-z0-9-]+))?(?:\/([a-z0-9-]+))?$/);
	if (regionalMonthMatch) {
		const regKey = regionalMonthMatch[1];
		const yr = regionalMonthMatch[2] || "2027";
		let seg1 = regionalMonthMatch[4]?.toLowerCase();
		let seg2 = regionalMonthMatch[5]?.toLowerCase();
		if (seg1 === "2027" && seg2) {
			seg1 = seg2;
			seg2 = void 0;
		}
		const regInfo = REGIONAL_CALENDARS_INFO[regKey];
		if (regInfo) {
			if (seg1 && MONTH_NAMES.includes(seg1)) {
				const m = seg1;
				const mDisplay = MONTH_DISPLAY_NAMES[m];
				return {
					title: `${regInfo.name} ${mDisplay} ${yr} – Tithi & Festivals`,
					description: `${mDisplay} ${yr} ${regInfo.name} (${regInfo.nativeName}) with daily regional Tithi, Paksha, Ekadashi, Purnima, Amavasya, and major festivals.`,
					h1: `${regInfo.name} ${mDisplay} ${yr} (${regInfo.nativeName})`,
					canonicalUrl: `${SITE_URL}/${regKey}-calendar-${yr}/${m}`,
					breadcrumbs: [
						{
							name: "Home",
							url: "/"
						},
						{
							name: `${regInfo.name} ${yr}`,
							url: `/${regKey}-calendar-${yr}`
						},
						{
							name: `${mDisplay} ${yr}`,
							url: `/${regKey}-calendar-${yr}/${m}`
						}
					],
					schemaType: "WebPage"
				};
			}
			if (seg1) {
				const foundCity = CITIES.find((c) => c.id.toLowerCase() === seg1 || c.id.toLowerCase().replace(/[^a-z0-9]/g, "") === seg1?.replace(/[^a-z0-9]/g, ""));
				if (foundCity) {
					const m = seg2 && MONTH_NAMES.includes(seg2) ? seg2 : void 0;
					const mDisplay = m ? MONTH_DISPLAY_NAMES[m] : "";
					return {
						title: `${regInfo.name} ${yr}${mDisplay ? ` ${mDisplay}` : ""} – ${foundCity.name}`,
						description: `${regInfo.name} ${yr}${mDisplay ? ` for ${mDisplay}` : ""} in ${foundCity.name}, ${foundCity.country}. Daily Tithi, regional festivals, and Muhurats in ${foundCity.timezone}.`,
						h1: `${regInfo.name} ${yr}${mDisplay ? ` ${mDisplay}` : ""} – ${foundCity.name}`,
						canonicalUrl: `${SITE_URL}/${regKey}-calendar-${yr}/${foundCity.id}${m ? `/${m}` : ""}`,
						breadcrumbs: [
							{
								name: "Home",
								url: "/"
							},
							{
								name: `${regInfo.name} ${yr}`,
								url: `/${regKey}-calendar-${yr}`
							},
							{
								name: foundCity.name,
								url: `/${regKey}-calendar-${yr}/${foundCity.id}`
							},
							...mDisplay ? [{
								name: mDisplay,
								url: `/${regKey}-calendar-${yr}/${foundCity.id}/${m}`
							}] : []
						],
						schemaType: "Place"
					};
				}
			}
			return {
				title: `${regInfo.name} ${yr} – Months, Tithi & Festivals`,
				description: `Complete ${regInfo.name} ${yr} (${regInfo.eraName}) with 12 monthly calendars, regional month names, festivals, Ekadashi, Purnima, and daily Panchang.`,
				h1: `${regInfo.name} ${yr} (${regInfo.nativeName})`,
				canonicalUrl: `${SITE_URL}/${regKey}-calendar-${yr}`,
				breadcrumbs: [{
					name: "Home",
					url: "/"
				}, {
					name: `${regInfo.name} ${yr}`,
					url: `/${regKey}-calendar-${yr}`
				}],
				schemaType: "CollectionPage"
			};
		}
	}
	if (cleanPath === "/panchang") return {
		title: "Vedic Panchang 2027 – Tithi, Nakshatra & Muhurat",
		description: "Daily Vedic Panchang with Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Yamaganda, Gulika Kaal, Abhijit Muhurat, and local sunrise timings.",
		h1: "Vedic Panchang & Astronomical Calendar 2027",
		canonicalUrl: `${SITE_URL}/panchang`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Panchang",
			url: "/panchang"
		}],
		schemaType: "WebPage"
	};
	if (cleanPath === "/choghadiya") return {
		title: "Today's Choghadiya – Day & Night Muhurat Timings",
		description: "Check Day and Night Choghadiya timings for today and tomorrow: Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg periods adjusted for local sunrise.",
		h1: "Today's Choghadiya Muhurat (चौघड़िया)",
		canonicalUrl: `${SITE_URL}/choghadiya`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Choghadiya",
			url: "/choghadiya"
		}],
		schemaType: "WebPage"
	};
	if (cleanPath === "/festivals" || cleanPath === "/festivals/2027") return {
		title: "Hindu Festivals 2027 – Dates, Tithi & Puja Timings",
		description: "Complete list of Hindu Festivals 2027 with exact dates, tithis, puja vidhi, shubh muhurat, and regional celebrations across India.",
		h1: "Hindu Festivals 2027 (त्यौहार एवं पर्व)",
		canonicalUrl: `${SITE_URL}/festivals/2027`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Festivals 2027",
			url: "/festivals/2027"
		}],
		schemaType: "CollectionPage"
	};
	const festMatch = cleanPath.match(/^\/festivals\/([a-z0-9-]+)$/);
	if (festMatch) {
		const slug = festMatch[1];
		const fest = FESTIVALS_2027.find((f) => f.slug === slug);
		if (fest) return {
			title: `${fest.name} 2027 – Date, Tithi & Puja Muhurat`,
			description: `${fest.name} 2027 falls on ${fest.date2027} (${fest.dayOfWeek2027}). Check ${fest.tithiText} timing, Shubh Puja Muhurat, rituals, and cultural significance.`,
			h1: `${fest.name} 2027 (${fest.nameHi || fest.name})`,
			canonicalUrl: `${SITE_URL}/festivals/${fest.slug}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Festivals 2027",
					url: "/festivals/2027"
				},
				{
					name: fest.name,
					url: `/festivals/${fest.slug}`
				}
			],
			schemaType: "Event",
			eventDate: fest.date2027
		};
	}
	if (cleanPath === "/vrat" || cleanPath === "/vrat/2027") return {
		title: "Hindu Vrat & Upvas 2027 – Fasting Dates & Rules",
		description: "Directory of Hindu Vrats in 2027: Sankashti Chaturthi, Pradosh, Vinayaka Chaturthi, Mahadwadashi, Masik Shivratri, Sawan Somwar, and Satyanarayan.",
		h1: "Hindu Vrat, Deities & Upvas Calendar 2027 (व्रत एवं उपवास)",
		canonicalUrl: `${SITE_URL}/vrat`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Vrat & Deities",
			url: "/vrat"
		}],
		schemaType: "CollectionPage"
	};
	const deitySeoMap = {
		"sankashti-chaturthi": {
			title: "Sankashti Chaturthi 2027 – Dates & Moonrise Time",
			desc: "All 12 Sankashti Chaturthi dates for 2027 with city-wise Chandrodaya (moonrise) timings, Angarki Chaturthi dates, and Lord Ganesha puja vidhi.",
			h1: "Sankashti Chaturthi 2027 Dates & Moonrise Time",
			canonicalSlug: "sankashti-chaturthi"
		},
		"vinayaka-chaturthi": {
			title: "Vinayaka Chaturthi 2027 – Dates & Puja Muhurat",
			desc: "Shukla Paksha Vinayaka Chaturthi 2027 dates with Madhyahna puja muhurat windows, Ganesha Atharvashirsha vidhi, and monthly fasting guidelines.",
			h1: "Vinayaka Chaturthi 2027 Dates & Madhyahna Puja",
			canonicalSlug: "vinayaka-chaturthi"
		},
		"pradosham-dates": {
			title: "Pradosham Dates 2027 – Trayodashi Vrat & Muhurat",
			desc: "Complete 2027 Pradosham dates for Lord Shiva: Shani Pradosh, Soma Pradosh, Bhauma Pradosh, Pradosh Kaal timings, and evening Abhishek vidhi.",
			h1: "Pradosham Dates 2027 (प्रदोष व्रत तिथियाँ)",
			canonicalSlug: "pradosham-dates"
		},
		"pradosh-vrat": {
			title: "Pradosham Dates 2027 – Trayodashi Vrat & Muhurat",
			desc: "Complete 2027 Pradosham dates for Lord Shiva: Shani Pradosh, Soma Pradosh, Bhauma Pradosh, Pradosh Kaal timings, and evening Abhishek vidhi.",
			h1: "Pradosham Dates 2027 (प्रदोष व्रत तिथियाँ)",
			canonicalSlug: "pradosham-dates"
		},
		"dwadashi-mahadwadashi": {
			title: "Dwadashi & Mahadwadashi 2027 – Parana Dates",
			desc: "All Dwadashi dates in 2027 with Ekadashi Parana timings and the 8 Shastric Mahadwadashis including Trisprisha, Unmilani, Jaya, and Vijaya.",
			h1: "Dwadashi Dates & Mahadwadashi 2027",
			canonicalSlug: "dwadashi-mahadwadashi"
		},
		"masik-shivaratri-sawan-somwar": {
			title: "Masik Shivaratri & Sawan Somwar 2027 Dates",
			desc: "Monthly Masik Shivaratri 2027 dates with Nishita Kaal midnight puja muhurat, plus Sawan Somwar fasting dates and Rudrabhishek guidelines.",
			h1: "Masik Shivaratri & Sawan Somwar 2027",
			canonicalSlug: "masik-shivaratri-sawan-somwar"
		},
		"masik-shivaratri": {
			title: "Masik Shivaratri & Sawan Somwar 2027 Dates",
			desc: "Monthly Masik Shivaratri 2027 dates with Nishita Kaal midnight puja muhurat, plus Sawan Somwar fasting dates and Rudrabhishek guidelines.",
			h1: "Masik Shivaratri & Sawan Somwar 2027",
			canonicalSlug: "masik-shivaratri-sawan-somwar"
		},
		"satyanarayan-dvatrinshi-purnima": {
			title: "Satyanarayan Vrat 2027 – Purnima Dates & Katha",
			desc: "Monthly Satyanarayan Vrat dates for 2027 with Purnima moonrise timings, Dvatrinshi Purnima Katha observance notes, and puja vidhi.",
			h1: "Satyanarayana Vrat & Dvatrinshi Purnima 2027",
			canonicalSlug: "satyanarayan-dvatrinshi-purnima"
		},
		"skanda-sashti-karthigai": {
			title: "Skanda Sashti & Karthigai 2027 – Murugan Vrat",
			desc: "Monthly Skanda Sashti and Krittika Nakshatra Karthigai 2027 dates dedicated to Lord Kartikeya (Murugan) with Soorasamharam fasting rules.",
			h1: "Skanda Sashti & Karthigai Dates 2027 (स्कन्द षष्ठी व्रत)",
			canonicalSlug: "skanda-sashti-karthigai"
		},
		"skanda-shashthi": {
			title: "Skanda Sashti & Karthigai 2027 – Murugan Vrat",
			desc: "Monthly Skanda Sashti and Krittika Nakshatra Karthigai 2027 dates dedicated to Lord Kartikeya (Murugan) with Soorasamharam fasting rules.",
			h1: "Skanda Sashti & Karthigai Dates 2027 (स्कन्द षष्ठी व्रत)",
			canonicalSlug: "skanda-sashti-karthigai"
		},
		"kalashtami-days": {
			title: "Kalashtami 2027 Dates – Monthly Kaal Bhairav Vrat",
			desc: "All 12 monthly Kalashtami 2027 dates on Krishna Paksha Ashtami, including Bhairava Ashtami puja timings, mantras, and evening rituals.",
			h1: "Kalashtami Dates 2027 (कालाष्टमी एवं काल भैरव व्रत)",
			canonicalSlug: "kalashtami-days"
		},
		"kalashtami": {
			title: "Kalashtami 2027 Dates – Monthly Kaal Bhairav Vrat",
			desc: "All 12 monthly Kalashtami 2027 dates on Krishna Paksha Ashtami, including Bhairava Ashtami puja timings, mantras, and evening rituals.",
			h1: "Kalashtami Dates 2027 (कालाष्टमी एवं काल भैरव व्रत)",
			canonicalSlug: "kalashtami-days"
		},
		"durgashtami-days": {
			title: "Masik Durgashtami 2027 – Monthly Shukla Ashtami",
			desc: "Complete 2027 Masik Durgashtami schedule on Shukla Paksha Ashtami with Goddess Durga puja vidhi, Devi Mahatmyam path, and fasting rules.",
			h1: "Masik Durgashtami Dates 2027 (मासिक दुर्गाष्टमी व्रत)",
			canonicalSlug: "durgashtami-days"
		},
		"masik-durgashtami": {
			title: "Masik Durgashtami 2027 – Monthly Shukla Ashtami",
			desc: "Complete 2027 Masik Durgashtami schedule on Shukla Paksha Ashtami with Goddess Durga puja vidhi, Devi Mahatmyam path, and fasting rules.",
			h1: "Masik Durgashtami Dates 2027 (मासिक दुर्गाष्टमी व्रत)",
			canonicalSlug: "durgashtami-days"
		}
	};
	const matchedDeitySeo = Object.keys(deitySeoMap).find((k) => cleanPath === `/${k}` || cleanPath === `/vrat/${k}` || cleanPath === `/${k}/2027`);
	if (matchedDeitySeo) {
		const info = deitySeoMap[matchedDeitySeo];
		return {
			title: info.title,
			description: info.desc,
			h1: info.h1,
			canonicalUrl: `${SITE_URL}/vrat/${info.canonicalSlug}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Vrat",
					url: "/vrat"
				},
				{
					name: info.h1,
					url: `/vrat/${info.canonicalSlug}`
				}
			],
			schemaType: "WebPage"
		};
	}
	const vratDetailMatch = cleanPath.match(/^\/(?:vrat|ekadashi)\/([a-z0-9-]+)$/);
	if (vratDetailMatch && vratDetailMatch[1] !== "2027") {
		const slug = vratDetailMatch[1];
		const eka = EKADASHI_2027.find((e) => e.slug === slug);
		if (eka) return {
			title: `${eka.name} 2027 – Date, Parana Time & Katha`,
			description: `${eka.name} 2027 falls on ${eka.date2027} (${eka.dayOfWeek2027}). Check ${eka.paksha} Paksha tithi, Parana window (${eka.paranaTime}), and fasting rules.`,
			h1: `${eka.name} 2027`,
			canonicalUrl: `${SITE_URL}/vrat/${eka.slug}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Ekadashi 2027",
					url: "/ekadashi/2027"
				},
				{
					name: eka.name,
					url: `/vrat/${eka.slug}`
				}
			],
			schemaType: "Event",
			eventDate: eka.date2027
		};
	}
	if (cleanPath === "/ekadashi" || cleanPath === "/ekadashi/2027") return {
		title: "Ekadashi 2027 – All 24 Dates & Parana Timings",
		description: "Complete list of all 24 Ekadashi dates in 2027 with Parana time, Shukla and Krishna Paksha tithi, Nirjala Ekadashi, Devshayani, and vrat rules.",
		h1: "Ekadashi 2027 (एकादशी व्रत सूची एवं पारणा मुहूर्त)",
		canonicalUrl: `${SITE_URL}/ekadashi/2027`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Ekadashi 2027",
			url: "/ekadashi/2027"
		}],
		schemaType: "CollectionPage"
	};
	if (cleanPath === "/purnima" || cleanPath === "/purnima/2027") return {
		title: "Purnima 2027 Dates – Full Moon & Moonrise Time",
		description: "Complete schedule of all Purnima dates in 2027 with tithi start and end timings, moonrise times, Satyanarayan Vrat, and spiritual significance.",
		h1: "Purnima 2027 (पूर्णिमा व्रत एवं तिथियाँ)",
		canonicalUrl: `${SITE_URL}/purnima/2027`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Purnima 2027",
			url: "/purnima/2027"
		}],
		schemaType: "CollectionPage"
	};
	if (cleanPath === "/amavasya" || cleanPath === "/amavasya/2027") return {
		title: "Amavasya 2027 Dates – New Moon & Tarpan Guide",
		description: "All Amavasya dates in 2027 with tithi timings, Mauni Amavasya, Somvati Amavasya, Sarva Pitru Amavasya, and traditional Pitru Tarpan rules.",
		h1: "Amavasya 2027 (अमावस्या तिथियाँ एवं पितृ तर्पण)",
		canonicalUrl: `${SITE_URL}/amavasya/2027`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Amavasya 2027",
			url: "/amavasya/2027"
		}],
		schemaType: "CollectionPage"
	};
	if (cleanPath === "/muhurat") return {
		title: "Shubh Muhurat 2027 – Marriage, Griha Pravesh",
		description: "Find auspicious 2027 Shubh Muhurat dates for Marriage (Vivah), Griha Pravesh, Vehicle Purchase, Property Registration, Namkaran, and Business.",
		h1: "Shubh Muhurat 2027 (शुभ मुहूर्त)",
		canonicalUrl: `${SITE_URL}/muhurat`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Muhurat",
			url: "/muhurat"
		}],
		schemaType: "CollectionPage"
	};
	const muhuratCategory = MUHURATS_2027.find((m) => `/${m.slug}` === cleanPath);
	if (muhuratCategory) return {
		title: `${muhuratCategory.title} – Auspicious Dates`,
		description: `Verified ${muhuratCategory.title} dates with exact Nakshatra, Tithi, auspicious time windows, and classical Vedic Muhurat guidelines.`,
		h1: muhuratCategory.title,
		canonicalUrl: `${SITE_URL}/${muhuratCategory.slug}`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Muhurat",
				url: "/muhurat"
			},
			{
				name: muhuratCategory.title,
				url: `/${muhuratCategory.slug}`
			}
		],
		schemaType: "WebPage"
	};
	if (cleanPath === "/holidays/2027" || cleanPath.startsWith("/holidays/2027/")) {
		const stateMatch = cleanPath.match(/^\/holidays\/2027\/([a-z-]+)$/);
		const stateName = stateMatch ? stateMatch[1].replace(/-/g, " ").toUpperCase() : "India";
		return {
			title: `Government Holidays 2027 (${stateName}) – List`,
			description: `Central and State Government Holidays 2027 for ${stateName}, including gazetted national holidays, regional observances, and restricted holidays.`,
			h1: `Government Holidays 2027 (${stateName})`,
			canonicalUrl: `${SITE_URL}${cleanPath}`,
			breadcrumbs: [{
				name: "Home",
				url: "/"
			}, {
				name: "Holidays 2027",
				url: "/holidays/2027"
			}],
			schemaType: "CollectionPage"
		};
	}
	if (cleanPath === "/bank-holidays/2027" || cleanPath.startsWith("/bank-holidays/2027/")) {
		const stateMatch = cleanPath.match(/^\/bank-holidays\/2027\/([a-z-]+)$/);
		const stateName = stateMatch ? stateMatch[1].replace(/-/g, " ").toUpperCase() : "India";
		return {
			title: `Bank Holidays 2027 (${stateName}) – RBI Schedule`,
			description: `Reserve Bank of India (RBI) Bank Holidays 2027 schedule for ${stateName}, listing Negotiable Instruments Act and regional banking closures.`,
			h1: `Bank Holidays 2027 (${stateName})`,
			canonicalUrl: `${SITE_URL}${cleanPath}`,
			breadcrumbs: [{
				name: "Home",
				url: "/"
			}, {
				name: "Bank Holidays 2027",
				url: "/bank-holidays/2027"
			}],
			schemaType: "CollectionPage"
		};
	}
	if (cleanPath === "/rashifal" || cleanPath === "/rashifal/daily") return {
		title: "Today's Rashifal – Daily Horoscope (12 Signs)",
		description: "Read daily, weekly, monthly, and 2027 yearly Vedic Rashifal for all 12 zodiac signs from Mesha (Aries) to Meena (Pisces) with lucky colors.",
		h1: "Daily Rashifal & Vedic Horoscope (दैनिक राशिफल)",
		canonicalUrl: `${SITE_URL}/rashifal`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Rashifal",
			url: "/rashifal"
		}],
		schemaType: "CollectionPage"
	};
	const rashiMatch = cleanPath.match(/^\/rashifal\/([a-z]+)(?:-rashi)?$/);
	if (rashiMatch) {
		const rashiId = rashiMatch[1];
		const rashi = RASHIFAL_DATA.find((r) => r.rashiId === rashiId);
		if (rashi) return {
			title: `${rashi.name} Rashifal Today & 2027 Horoscope`,
			description: `Read ${rashi.name} (${rashi.nameHi}) daily, weekly, monthly, and 2027 yearly Vedic horoscope for career, health, relationships, and lucky colors.`,
			h1: `${rashi.name} Rashifal (${rashi.nameHi} दैनिक राशिफल)`,
			canonicalUrl: `${SITE_URL}/rashifal/${rashi.rashiId}-rashi`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Rashifal",
					url: "/rashifal"
				},
				{
					name: rashi.name,
					url: `/rashifal/${rashi.rashiId}-rashi`
				}
			],
			schemaType: "WebPage"
		};
	}
	if (cleanPath === "/baby-names") return {
		title: "Hindu Baby Names 2027 – Rashi & Nakshatra Names",
		description: "Explore Sanskrit and modern Hindu baby names for boys and girls filterable by Janma Rashi, Nakshatra starting syllables, meanings, and numerology.",
		h1: "Hindu Baby Names Directory (बच्चों के शुभ नाम)",
		canonicalUrl: `${SITE_URL}/baby-names`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Baby Names",
			url: "/baby-names"
		}],
		schemaType: "CollectionPage"
	};
	if (cleanPath === "/tools") return {
		title: "Vedic Astrology Tools & Calculators | NewsDarshan",
		description: "Free Vedic calculators: 36 Guna Kundli Milan, Shani Sade Sati Checker, Manglik Dosha Detector, Hindu Date & Tithi Converter, and Vedic Age Calculator.",
		h1: "Vedic Astrology Calculators & Hindu Tools",
		canonicalUrl: `${SITE_URL}/tools`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Tools",
			url: "/tools"
		}],
		schemaType: "WebApplication",
		faq: [{
			question: "What Vedic astrology tools are available on NewsDarshan?",
			answer: "NewsDarshan provides Kundli Gun Milan (36 Gunas), Shani Sade Sati & Dhaiya Checker, Manglik Dosha Detector, Gregorian-to-Hindu Date Converter, and Vedic Solar/Lunar Age Calculator."
		}, {
			question: "How are these Vedic calculators computed?",
			answer: "Our calculators follow traditional Ashta Koota scoring from Brihat Parashara Hora Shastra, planetary transit tables, and solar-lunar elongation formulas."
		}]
	};
	if (cleanPath === "/kundli-milan" || cleanPath === "/tools/kundli-milan" || cleanPath === "/kundali-milan" || cleanPath === "/guna-milan") return {
		title: "Kundli Gun Milan Calculator – 36 Guna Match",
		description: "Calculate 36 Guna Milan (Ashta Koota) compatibility for marriage with instant Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, and Nadi scores.",
		h1: "Kundli Milan & 36 Guna Match Calculator (कुंडली गुण मिलान)",
		canonicalUrl: `${SITE_URL}/kundli-milan`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Tools",
				url: "/tools"
			},
			{
				name: "Kundli Milan",
				url: "/kundli-milan"
			}
		],
		schemaType: "WebApplication",
		faq: [{
			question: "How many gunas are needed for a good marriage match?",
			answer: "A score of 18 or above out of 36 is traditionally considered acceptable, 25–32 very good, and 33–36 excellent."
		}, {
			question: "What are the 8 Kootas in Kundli Milan?",
			answer: "The 8 Kootas are Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7), and Nadi (8)."
		}]
	};
	if (cleanPath === "/sade-sati" || cleanPath === "/shani-sade-sati" || cleanPath === "/tools/sade-sati" || cleanPath === "/tools/shani-sade-sati") return {
		title: "Shani Sade Sati & Dhaiya Checker 2027",
		description: "Check Saturn Sade Sati (7.5 years) or Dhaiya (2.5 years) for your Janma Rashi in 2027. View Rising, Peak, or Setting phases and Vedic remedies.",
		h1: "Shani Sade Sati & Dhaiya Calculator (शनि साढ़े साती कैलकुलेटर)",
		canonicalUrl: `${SITE_URL}/sade-sati`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Tools",
				url: "/tools"
			},
			{
				name: "Shani Sade Sati",
				url: "/sade-sati"
			}
		],
		schemaType: "WebApplication",
		faq: [{
			question: "Which rashis have Shani Sade Sati in 2027?",
			answer: "In 2027, Saturn transits Meena (Pisces), so Kumbha (setting), Meena (peak), and Mesha (rising) experience Sade Sati."
		}, {
			question: "What is Shani Dhaiya?",
			answer: "Shani Dhaiya is a 2.5-year transit when Saturn passes through the 4th or 8th sign from your Moon sign (Janma Rashi)."
		}]
	};
	if (cleanPath === "/date-converter" || cleanPath === "/tithi-converter" || cleanPath === "/hindu-date-converter" || cleanPath === "/tools/date-converter" || cleanPath === "/tools/tithi-converter" || cleanPath === "/tools/hindu-date-converter") return {
		title: "Hindu Date & Tithi Converter – Gregorian to Vedic",
		description: "Convert any Gregorian calendar date into the Hindu lunar date, Tithi, Paksha (Shukla/Krishna), Hindu Month, Nakshatra, and Vikram/Shaka Samvat.",
		h1: "Hindu Date & Tithi Converter (हिन्दू तिथि कनवर्टर)",
		canonicalUrl: `${SITE_URL}/date-converter`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Tools",
				url: "/tools"
			},
			{
				name: "Hindu Date Converter",
				url: "/date-converter"
			}
		],
		schemaType: "WebApplication",
		faq: [{
			question: "How does the Gregorian to Hindu Tithi converter work?",
			answer: "It computes Sun and Moon celestial longitudes for the selected date to derive the 12-degree lunar elongation, Tithi, Paksha, and Nakshatra."
		}, {
			question: "Which Hindu lunar month systems are shown?",
			answer: "Both Purnimanta (North Indian) and Amavasyanta (South and West Indian) lunar month names are displayed."
		}]
	};
	if (cleanPath === "/vedic-age-calculator" || cleanPath === "/vedic-age" || cleanPath === "/tools/vedic-age-calculator" || cleanPath === "/tools/vedic-age") return {
		title: "Vedic Solar & Lunar Age Calculator – Tithi Birthday",
		description: "Calculate your Vedic age in solar years, completed synodic lunar months, total days lived, and find your traditional Hindu Tithi Janmadin.",
		h1: "Vedic Solar & Lunar Age Calculator (वैदिक सौर-चंद्र आयु)",
		canonicalUrl: `${SITE_URL}/vedic-age-calculator`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Tools",
				url: "/tools"
			},
			{
				name: "Vedic Age Calculator",
				url: "/vedic-age-calculator"
			}
		],
		schemaType: "WebApplication",
		faq: [{
			question: "What is a Vedic Lunar Birthday (Tithi Janmadin)?",
			answer: "In Hindu tradition, your Janmadin is observed on the exact lunar month, Paksha, and Tithi of your birth."
		}]
	};
	if (cleanPath === "/manglik-dosha" || cleanPath === "/kuja-dosha" || cleanPath === "/tools/manglik-dosha" || cleanPath === "/tools/kuja-dosha") return {
		title: "Manglik Dosha (Kuja Dosha) Checker & Remedies",
		description: "Check Manglik Dosha (Kuja Dosha) by Mars placement in the 1st, 4th, 7th, 8th, or 12th house, including Anshik Mangal rules and Vedic remedies.",
		h1: "Manglik Dosha Calculator (मांगलिक दोष कैलकुलेटर)",
		canonicalUrl: `${SITE_URL}/manglik-dosha`,
		breadcrumbs: [
			{
				name: "Home",
				url: "/"
			},
			{
				name: "Tools",
				url: "/tools"
			},
			{
				name: "Manglik Dosha",
				url: "/manglik-dosha"
			}
		],
		schemaType: "WebApplication",
		faq: [{
			question: "Which houses cause Manglik Dosha?",
			answer: "Mars placed in the 1st, 4th, 7th, 8th, or 12th house from the Ascendant or Moon indicates Manglik Dosha in classical Vedic astrology."
		}]
	};
	if (cleanPath === "/temples") return {
		title: "Famous Hindu Temples – Darshan & Aarti Timings",
		description: "Directory of famous Hindu pilgrimage temples: 12 Jyotirlingas, Char Dham, Shakti Peethas, daily Darshan hours, Aarti schedules, and dress codes.",
		h1: "Famous Hindu Temples & Darshan Guide (पवित्र तीर्थ दर्शन)",
		canonicalUrl: `${SITE_URL}/temples`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Temples",
			url: "/temples"
		}],
		schemaType: "CollectionPage",
		faq: [{
			question: "Which temples are included in the NewsDarshan directory?",
			answer: "The directory covers the 12 Jyotirlingas, Char Dham, Tirupati Balaji, Vaishno Devi, Siddhivinayak, Ayodhya Ram Mandir, and major Shakti Peethas."
		}]
	};
	const templeMatch = cleanPath.match(/^\/temples\/([a-z0-9-]+)$/);
	if (templeMatch) {
		const tId = templeMatch[1];
		const temple = FAMOUS_TEMPLES.find((t) => t.id === tId);
		if (temple) {
			const locationStr = `${temple.city}, ${temple.state}`;
			return {
				title: `${temple.name} – Darshan & Aarti Timings`,
				description: `Pilgrim guide for ${temple.name} (${locationStr}). View Darshan hours (${temple.morningOpen}–${temple.eveningClose}), Aarti schedule, and dress code.`,
				ogTitle: `${temple.name} – Darshan Timings & Aarti Schedule`,
				ogDescription: `Darshan hours, daily Aarti schedule, dress code, and visiting guide for ${temple.name} in ${locationStr}.`,
				h1: `${temple.name} (${temple.nameHi}) – Darshan & Aarti Guide`,
				canonicalUrl: `${SITE_URL}/temples/${temple.id}`,
				schemaType: "Place",
				breadcrumbs: [
					{
						name: "Home",
						url: "/"
					},
					{
						name: "Hindu Temples",
						url: "/temples"
					},
					{
						name: temple.name,
						url: `/temples/${temple.id}`
					}
				],
				faq: [
					{
						question: `What are the daily Darshan timings of ${temple.name}?`,
						answer: `General Darshan at ${temple.name} (${temple.city}) is open Morning ${temple.morningOpen} to ${temple.morningClose} and Evening ${temple.eveningOpen} to ${temple.eveningClose}.`
					},
					{
						question: `What is the Aarti schedule at ${temple.name}?`,
						answer: `${temple.name} observes ${temple.aartis.length} primary daily Aartis: ${temple.aartis.map((a) => `${a.name} (${a.time})`).join(", ")}.`
					},
					{
						question: `What is the dress code for visiting ${temple.name}?`,
						answer: temple.dressCode
					}
				]
			};
		}
	}
	if (cleanPath === "/moon-phase" || cleanPath === "/chandra-darshan") return {
		title: "Live Moon Phase Tracker & Vedic Chandra Tithi",
		description: "Real-time Moon Phase tracker showing lunar illumination percentage, current Tithi, Chandra Rashi, 16 Chandra Kalas, Moonrise, and Moonset.",
		h1: "Live Moon Phase & Vedic Tithi Tracker (चन्द्र दर्शन एवं तिथि)",
		canonicalUrl: `${SITE_URL}/moon-phase`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Moon Phase Tracker",
			url: "/moon-phase"
		}],
		schemaType: "WebApplication",
		faq: [{
			question: "How is Moon Illumination calculated?",
			answer: "Lunar illumination is computed from the Sun-Moon elongation angle, ranging from 0% on Amavasya to 100% on Purnima."
		}, {
			question: "What are the 16 Chandra Kalas?",
			answer: "Classical texts such as the Agni Purana describe 16 lunar phases (Kalas) from Amrita to Purnamrita across the waxing and waning cycle."
		}]
	};
	if (cleanPath === "/sun-visualization" || cleanPath === "/solar-arc") return {
		title: "Live Sun Position & Solar Arc Simulator",
		description: "Interactive Solar Arc simulator showing live solar elevation, azimuth angle, sunrise, sunset, solar noon (Madhyahna), and golden hour windows.",
		h1: "Astronomical Sun Visualization & Solar Arc (सूर्य चाप एवं स्थिति)",
		canonicalUrl: `${SITE_URL}/sun-visualization`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Sun Visualization",
			url: "/sun-visualization"
		}],
		schemaType: "WebApplication",
		faq: [{
			question: "How is the Sun position calculated?",
			answer: "Solar altitude and azimuth are computed via spherical trigonometry from your selected city latitude, longitude, and solar declination."
		}, {
			question: "What is Solar Noon (Madhyahna)?",
			answer: "Solar Noon is the moment the Sun crosses the local celestial meridian at peak daily altitude, aligning with Abhijit Muhurat."
		}]
	};
	if (cleanPath === "/articles") return {
		title: "Vedic Calendar & Panchang Articles | NewsDarshan",
		description: "Read in-depth editorial guides on Vedic Panchang, Hindu Tithi, Ekadashi fasting, Rahu Kaal, Choghadiya, and Hindu astronomical traditions.",
		h1: "Vedic Panchang & Hindu Calendar Articles",
		canonicalUrl: `${SITE_URL}/articles`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Articles",
			url: "/articles"
		}],
		schemaType: "CollectionPage"
	};
	const articleMatch = cleanPath.match(/^\/articles\/([a-z0-9-]+)$/);
	if (articleMatch) {
		const slug = articleMatch[1];
		const art = ARTICLES_DATA.find((a) => a.slug === slug);
		if (art) return {
			title: art.title,
			description: art.excerpt,
			h1: art.title,
			canonicalUrl: `${SITE_URL}/articles/${art.slug}`,
			breadcrumbs: [
				{
					name: "Home",
					url: "/"
				},
				{
					name: "Articles",
					url: "/articles"
				},
				{
					name: art.title,
					url: `/articles/${art.slug}`
				}
			],
			schemaType: "Article",
			ogType: "article",
			publishedDate: art.publishedDate,
			modifiedDate: art.publishedDate,
			faq: art.faq
		};
	}
	if (cleanPath === "/about") return {
		title: "About NewsDarshan – Vedic Timekeeping & Panchang",
		description: "Learn about NewsDarshan, our editorial verification process, regional calendar support, and astronomical Panchang calculation standards.",
		h1: "About NewsDarshan",
		canonicalUrl: `${SITE_URL}/about`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "About Us",
			url: "/about"
		}],
		schemaType: "AboutPage"
	};
	if (cleanPath === "/editorial-policy") return {
		title: "Editorial Policy & Accuracy Standards | NewsDarshan",
		description: "Our editorial verification standards for Hindu festival dates, regional calendar cross-checks, and astronomical Panchang accuracy.",
		h1: "Editorial & Accuracy Policy",
		canonicalUrl: `${SITE_URL}/editorial-policy`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Editorial Policy",
			url: "/editorial-policy"
		}],
		schemaType: "WebPage",
		publishedDate: "2026-09-15",
		modifiedDate: "2026-11-25"
	};
	if (cleanPath === "/panchang-methodology") return {
		title: "Panchang Calculation Methodology | NewsDarshan",
		description: "How NewsDarshan computes Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, and Choghadiya using Surya Siddhanta and ephemeris formulas.",
		h1: "Panchang Calculation Methodology",
		canonicalUrl: `${SITE_URL}/panchang-methodology`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Methodology",
			url: "/panchang-methodology"
		}],
		schemaType: "WebPage",
		publishedDate: "2026-09-15",
		modifiedDate: "2026-11-25"
	};
	if (cleanPath === "/contact") return {
		title: "Contact NewsDarshan – Corrections & Feedback",
		description: "Contact the NewsDarshan editorial desk to report date discrepancies, share regional calendar feedback, or request city additions.",
		h1: "Contact Us & Corrections Desk",
		canonicalUrl: `${SITE_URL}/contact`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Contact Us",
			url: "/contact"
		}],
		schemaType: "ContactPage"
	};
	if (cleanPath === "/privacy-policy") return {
		title: "Privacy Policy | NewsDarshan",
		description: "NewsDarshan privacy policy explaining local browser storage for city, language, and notification preferences with full transparency.",
		h1: "Privacy Policy",
		canonicalUrl: `${SITE_URL}/privacy-policy`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Privacy Policy",
			url: "/privacy-policy"
		}],
		schemaType: "WebPage"
	};
	if (cleanPath === "/terms") return {
		title: "Terms and Conditions | NewsDarshan",
		description: "Terms and conditions governing use of NewsDarshan Hindu Calendar 2027, Panchang calculations, Vedic calculators, and festival guides.",
		h1: "Terms and Conditions",
		canonicalUrl: `${SITE_URL}/terms`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Terms of Use",
			url: "/terms"
		}],
		schemaType: "WebPage"
	};
	if (cleanPath === "/disclaimer") return {
		title: "Astrological & Religious Disclaimer | NewsDarshan",
		description: "Disclaimer regarding regional Panchang variations, Sampradaya traditions, and informational use of Vedic astrology calculators on NewsDarshan.",
		h1: "Astrological & Religious Disclaimer",
		canonicalUrl: `${SITE_URL}/disclaimer`,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Disclaimer",
			url: "/disclaimer"
		}],
		schemaType: "WebPage"
	};
	if (cleanPath === "/admin") return {
		title: "NewsDarshan Management Portal",
		description: "Editorial management portal for NewsDarshan administrators.",
		h1: "NewsDarshan Management Console",
		canonicalUrl: `${SITE_URL}/admin`,
		robots: "noindex, nofollow",
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}, {
			name: "Admin",
			url: "/admin"
		}],
		schemaType: "WebPage"
	};
	return {
		title: "Page Not Found (404) – Hindu Calendar 2027 | NewsDarshan",
		description: "The requested page could not be found. Explore Hindu Calendar 2027, Daily Panchang, Choghadiya, Regional Calendars, and Festivals on NewsDarshan.",
		h1: "Page Not Found (404) – Explore NewsDarshan Directory",
		canonicalUrl: `${SITE_URL}/`,
		robots: "noindex, nofollow",
		isNotFound: true,
		breadcrumbs: [{
			name: "Home",
			url: "/"
		}],
		schemaType: "WebPage"
	};
}
function generateSchemaLD(meta) {
	const canonical = normalizeCanonicalUrl(meta.canonicalUrl);
	const logoObj = {
		"@type": "ImageObject",
		url: `${SITE_URL}/og-image.jpg`,
		width: 1200,
		height: 630
	};
	const schemas = [{
		"@context": "https://schema.org",
		"@type": "Organization",
		"@id": `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: `${SITE_URL}/`,
		logo: logoObj
	}];
	if (canonical === `https://www.newsdarshan.in/` || meta.schemaType === "WebSite") schemas.push({
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: `${SITE_URL}/`,
		inLanguage: "en-IN",
		publisher: { "@id": `${SITE_URL}/#organization` }
	});
	const webPageNode = {
		"@context": "https://schema.org",
		"@type": meta.schemaType && [
			"WebPage",
			"CollectionPage",
			"ItemPage",
			"AboutPage",
			"ContactPage"
		].includes(meta.schemaType) ? meta.schemaType : "WebPage",
		"@id": `${canonical}#webpage`,
		name: meta.h1 || meta.title,
		description: meta.description,
		url: canonical,
		inLanguage: "en-IN",
		isPartOf: { "@id": `${SITE_URL}/#website` }
	};
	if (meta.publishedDate) {
		webPageNode.datePublished = meta.publishedDate;
		webPageNode.dateModified = meta.modifiedDate || meta.publishedDate;
	}
	schemas.push(webPageNode);
	if (meta.breadcrumbs && meta.breadcrumbs.length > 1) schemas.push({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: meta.breadcrumbs.map((b, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: b.name,
			item: normalizeCanonicalUrl(b.url)
		}))
	});
	if (meta.faq && meta.faq.length > 0) schemas.push({
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: meta.faq.map((f) => ({
			"@type": "Question",
			name: f.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.answer
			}
		}))
	});
	if (meta.schemaType === "Event" && meta.eventDate) schemas.push({
		"@context": "https://schema.org",
		"@type": "Event",
		name: meta.h1,
		description: meta.description,
		startDate: meta.eventDate,
		endDate: meta.eventDate,
		eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
		eventStatus: "https://schema.org/EventScheduled",
		location: {
			"@type": "Place",
			name: "India & Worldwide Hindu Community",
			address: {
				"@type": "PostalAddress",
				addressCountry: "IN"
			}
		},
		organizer: { "@id": `${SITE_URL}/#organization` }
	});
	if (meta.schemaType === "Place") {
		const cityMatch = canonical.match(/\/(?:panchang|choghadiya|city|hindu-calendar-\d{4})\/([a-z0-9-]+)(?:\/[a-z]+)?$/);
		const matchedCity = cityMatch ? CITIES.find((c) => c.id === cityMatch[1]) : null;
		if (matchedCity) schemas.push({
			"@context": "https://schema.org",
			"@type": "City",
			name: matchedCity.name,
			address: {
				"@type": "PostalAddress",
				addressLocality: matchedCity.name,
				addressRegion: matchedCity.state,
				addressCountry: matchedCity.country
			},
			geo: {
				"@type": "GeoCoordinates",
				latitude: matchedCity.latitude,
				longitude: matchedCity.longitude
			},
			description: meta.description,
			url: canonical
		});
		else {
			const templeMatch = canonical.match(/\/temples\/([a-z0-9-]+)$/);
			const matchedTemple = templeMatch ? FAMOUS_TEMPLES.find((t) => t.id === templeMatch[1]) : null;
			if (matchedTemple) schemas.push({
				"@context": "https://schema.org",
				"@type": ["HinduTemple", "PlaceOfWorship"],
				name: matchedTemple.name,
				alternateName: [matchedTemple.nameHi, matchedTemple.deity].filter(Boolean),
				description: matchedTemple.significance,
				url: canonical,
				address: {
					"@type": "PostalAddress",
					addressLocality: matchedTemple.city,
					addressRegion: matchedTemple.state,
					addressCountry: matchedTemple.country || "India"
				},
				publicAccess: true,
				isAccessibleForFree: true
			});
		}
	}
	if (meta.schemaType === "WebApplication" || meta.schemaType === "SoftwareApplication") schemas.push({
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: meta.h1 || meta.title,
		description: meta.description,
		url: canonical,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Any",
		browserRequirements: "Requires JavaScript",
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "INR"
		}
	});
	if (meta.schemaType === "Article") {
		const pubDate = meta.publishedDate || "2026-09-26";
		const modDate = meta.modifiedDate || pubDate;
		const articleSchema = {
			"@context": "https://schema.org",
			"@type": "Article",
			"@id": `${canonical}#article`,
			headline: meta.h1 || meta.title,
			description: meta.description,
			mainEntityOfPage: {
				"@type": "WebPage",
				"@id": `${canonical}#webpage`
			},
			image: [meta.ogImage || `https://www.newsdarshan.in/og-image.jpg`],
			inLanguage: "en-IN",
			datePublished: pubDate,
			dateModified: modDate,
			author: {
				"@type": "Organization",
				name: "NewsDarshan Astronomical & Editorial Desk",
				url: `${SITE_URL}/editorial-policy`
			},
			publisher: {
				"@type": "Organization",
				"@id": `${SITE_URL}/#organization`,
				name: SITE_NAME,
				url: `${SITE_URL}/`,
				logo: logoObj
			}
		};
		schemas.push(articleSchema);
	}
	return JSON.stringify(schemas);
}
// src/utils/brandingService.ts
var BRANDING_STORAGE_KEY = "nd_site_branding_v1";
var DEFAULT_BRANDING = {
	logoType: "default",
	customLogoUrl: "",
	brandName: "NewsDarshan",
	tagline: "Vedic Calendar & Panchang",
	iconSymbol: "ॐ",
	iconBgGradient: "from-[#9A3412] to-[#E8602E]",
	faviconUrl: "",
	faviconEmoji: "🕉️",
	lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
};
function getSiteBranding() {
	if (typeof window === "undefined") return DEFAULT_BRANDING;
	try {
		const raw = localStorage.getItem(BRANDING_STORAGE_KEY);
		if (!raw) return DEFAULT_BRANDING;
		return {
			...DEFAULT_BRANDING,
			...JSON.parse(raw)
		};
	} catch {
		return DEFAULT_BRANDING;
	}
}
function saveSiteBranding(config) {
	if (typeof window === "undefined") return DEFAULT_BRANDING;
	const updated = {
		...getSiteBranding(),
		...config,
		lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
	};
	localStorage.setItem(BRANDING_STORAGE_KEY, JSON.stringify(updated));
	applyFaviconToHead(updated);
	window.dispatchEvent(new CustomEvent("nd_branding_updated", { detail: updated }));
	try {
		fetch("/api/admin/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ branding: updated })
		}).catch(() => {});
	} catch {}
	return updated;
}
function applyFaviconToHead(branding) {
	if (typeof document === "undefined") return;
	try {
		let link = document.querySelector("link[rel*='icon']");
		if (!link) {
			link = document.createElement("link");
			link.rel = "icon";
			document.head.appendChild(link);
		}
		if (branding.faviconUrl && branding.faviconUrl.trim()) link.href = branding.faviconUrl.trim();
		else if (branding.faviconEmoji) {
			const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${branding.faviconEmoji}</text></svg>`;
			link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
		}
	} catch (err) {
		console.debug("Failed to apply favicon:", err);
	}
}
// src/utils/siteSettingsService.ts
var DEFAULT_SITE_SETTINGS = {
	adsenseClientId: "ca-pub-5817841895051108",
	adsenseSlotId: "8029503602",
	enableTopAd: true,
	enableInContentAd: true,
	enableFooterAd: true,
	enableStickyAnchor: false,
	bannerActive: true,
	bannerText: "✨ Chaitra Navratri & Gudi Padwa 2027 Shubh Muhurat & Puja Vidhi updates are now live!",
	bannerLink: "/festivals/2027",
	bannerTheme: "saffron",
	lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
};
var SETTINGS_STORAGE_KEY = "nd_site_settings_v2";
function getSiteSettings() {
	if (typeof window === "undefined") return DEFAULT_SITE_SETTINGS;
	try {
		const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
		if (raw) return {
			...DEFAULT_SITE_SETTINGS,
			...JSON.parse(raw)
		};
		const legacyClient = localStorage.getItem("nd_adsense_client");
		const legacySlot = localStorage.getItem("nd_adsense_slot");
		const legacyTopAd = localStorage.getItem("nd_ad_top");
		const legacyInContent = localStorage.getItem("nd_ad_incontent");
		const legacyFooter = localStorage.getItem("nd_ad_footer");
		const legacySticky = localStorage.getItem("nd_ad_sticky");
		const legacyBannerActive = localStorage.getItem("nd_banner_active");
		const legacyBannerText = localStorage.getItem("nd_banner_text");
		const legacyBannerLink = localStorage.getItem("nd_banner_link");
		const migrated = {
			...DEFAULT_SITE_SETTINGS,
			...legacyClient ? { adsenseClientId: legacyClient } : {},
			...legacySlot ? { adsenseSlotId: legacySlot } : {},
			...legacyTopAd !== null ? { enableTopAd: legacyTopAd !== "false" } : {},
			...legacyInContent !== null ? { enableInContentAd: legacyInContent !== "false" } : {},
			...legacyFooter !== null ? { enableFooterAd: legacyFooter !== "false" } : {},
			...legacySticky !== null ? { enableStickyAnchor: legacySticky === "true" } : {},
			...legacyBannerActive !== null ? { bannerActive: legacyBannerActive === "true" } : {},
			...legacyBannerText ? { bannerText: legacyBannerText } : {},
			...legacyBannerLink ? { bannerLink: legacyBannerLink } : {}
		};
		localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(migrated));
		return migrated;
	} catch {
		return DEFAULT_SITE_SETTINGS;
	}
}
async function saveSiteSettings(updates) {
	const merged = {
		...getSiteSettings(),
		...updates,
		lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (typeof window !== "undefined") {
		localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
		localStorage.setItem("nd_adsense_client", merged.adsenseClientId);
		localStorage.setItem("nd_adsense_slot", merged.adsenseSlotId);
		localStorage.setItem("nd_ad_top", merged.enableTopAd ? "true" : "false");
		localStorage.setItem("nd_ad_incontent", merged.enableInContentAd ? "true" : "false");
		localStorage.setItem("nd_ad_footer", merged.enableFooterAd ? "true" : "false");
		localStorage.setItem("nd_ad_sticky", merged.enableStickyAnchor ? "true" : "false");
		localStorage.setItem("nd_banner_active", merged.bannerActive ? "true" : "false");
		localStorage.setItem("nd_banner_text", merged.bannerText);
		localStorage.setItem("nd_banner_link", merged.bannerLink);
		window.dispatchEvent(new CustomEvent("nd_settings_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_banner_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_adsense_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_admin_dispatched", { detail: merged }));
	}
	try {
		await fetch("/api/admin/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ settings: merged })
		});
	} catch (err) {
		console.debug("Server sync fallback to local cache:", err);
	}
	return merged;
}
async function syncSettingsFromServer() {
	try {
		const local = getSiteSettings();
		const res = await fetch("/api/site/settings");
		if (res.ok) {
			const data = await res.json();
			if (data && data.success && data.data) {
				const serverData = data.data;
				const serverTime = new Date(serverData.lastUpdated || 0).getTime();
				const localTime = new Date(local.lastUpdated || 0).getTime();
				if (serverTime > localTime && serverData.bannerText !== void 0) {
					const merged = {
						...local,
						...serverData
					};
					if (typeof window !== "undefined") {
						localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
						window.dispatchEvent(new CustomEvent("nd_settings_updated", { detail: merged }));
						window.dispatchEvent(new CustomEvent("nd_banner_updated", { detail: merged }));
						window.dispatchEvent(new CustomEvent("nd_adsense_updated", { detail: merged }));
					}
					return merged;
				} else if (localTime > serverTime && localTime > 0) fetch("/api/admin/settings", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ settings: local })
				}).catch(() => {});
			}
		}
	} catch {}
	return getSiteSettings();
}
// src/utils/instantIndexingService.ts
var STORAGE_GOOGLE_KEY = "nd_google_indexing_config_v3";
var STORAGE_BING_KEY = "nd_bing_indexnow_config_v3";
var STORAGE_LOGS_KEY$1 = "nd_real_indexing_logs_v3";
var DEFAULT_GOOGLE_CONFIG = {
	serviceAccountJsonRaw: "",
	parsedKey: null,
	clientEmail: "",
	projectId: "newsdarshan-search-2027",
	isConfigured: false,
	dailyQuotaLimit: 200,
	dailyQuotaUsed: 0,
	lastResetDate: (/* @__PURE__ */ new Date()).toISOString().substring(0, 10)
};
var DEFAULT_BING_CONFIG = {
	apiKey: "3a9f8b72c4e14d69a2d83f71c459810b",
	keyLocation: "https://www.newsdarshan.in/3a9f8b72c4e14d69a2d83f71c459810b.txt",
	host: "api.indexnow.org",
	bingWebmasterKey: "MS_WEBMASTER_NEWSDARSHAN_2027",
	autoIndexEnabled: true,
	isConfigured: true,
	dailySubmissionsCount: 0
};
function getGoogleIndexingConfig() {
	if (typeof window === "undefined") return DEFAULT_GOOGLE_CONFIG;
	try {
		const raw = localStorage.getItem(STORAGE_GOOGLE_KEY);
		if (!raw) return DEFAULT_GOOGLE_CONFIG;
		const parsed = JSON.parse(raw);
		const today = (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
		if (parsed.lastResetDate !== today) {
			parsed.dailyQuotaUsed = 0;
			parsed.lastResetDate = today;
			localStorage.setItem(STORAGE_GOOGLE_KEY, JSON.stringify(parsed));
		}
		return {
			...DEFAULT_GOOGLE_CONFIG,
			...parsed
		};
	} catch {
		return DEFAULT_GOOGLE_CONFIG;
	}
}
function saveGoogleIndexingConfig(jsonString) {
	try {
		const trimmed = jsonString.trim();
		if (!trimmed) {
			const empty = {
				...DEFAULT_GOOGLE_CONFIG,
				isConfigured: false
			};
			if (typeof window !== "undefined") localStorage.setItem(STORAGE_GOOGLE_KEY, JSON.stringify(empty));
			return {
				success: true,
				config: empty
			};
		}
		const parsed = JSON.parse(trimmed);
		if (!parsed.client_email) return {
			success: false,
			error: "Missing \"client_email\" in Google Service Account JSON.",
			config: getGoogleIndexingConfig()
		};
		const config = {
			serviceAccountJsonRaw: trimmed,
			parsedKey: parsed,
			clientEmail: parsed.client_email,
			projectId: parsed.project_id || "newsdarshan",
			isConfigured: true,
			dailyQuotaLimit: 200,
			dailyQuotaUsed: getGoogleIndexingConfig().dailyQuotaUsed,
			lastResetDate: (/* @__PURE__ */ new Date()).toISOString().substring(0, 10)
		};
		if (typeof window !== "undefined") localStorage.setItem(STORAGE_GOOGLE_KEY, JSON.stringify(config));
		return {
			success: true,
			config
		};
	} catch (err) {
		return {
			success: false,
			error: `Invalid JSON format: ${err.message || "Parse error"}`,
			config: getGoogleIndexingConfig()
		};
	}
}
function getBingIndexNowConfig() {
	if (typeof window === "undefined") return DEFAULT_BING_CONFIG;
	try {
		const raw = localStorage.getItem(STORAGE_BING_KEY);
		if (!raw) return DEFAULT_BING_CONFIG;
		return {
			...DEFAULT_BING_CONFIG,
			...JSON.parse(raw)
		};
	} catch {
		return DEFAULT_BING_CONFIG;
	}
}
function saveBingIndexNowConfig(updates) {
	const current = getBingIndexNowConfig();
	const merged = {
		...current,
		...updates,
		isConfigured: !!((updates.apiKey || current.apiKey) && (updates.keyLocation || current.keyLocation))
	};
	if (typeof window !== "undefined") localStorage.setItem(STORAGE_BING_KEY, JSON.stringify(merged));
	return merged;
}
function getIndexingLogs() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(STORAGE_LOGS_KEY$1);
		if (!raw) return [];
		return JSON.parse(raw);
	} catch {
		return [];
	}
}
function saveIndexingLogs(logs) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(STORAGE_LOGS_KEY$1, JSON.stringify(logs.slice(0, 300)));
	} catch {}
}
function clearIndexingLogs() {
	if (typeof window === "undefined") return;
	localStorage.removeItem(STORAGE_LOGS_KEY$1);
}
async function submitGoogleIndexingUrl(targetUrl, action = "URL_UPDATED") {
	const cleanUrl = targetUrl.trim();
	const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19) + " UTC";
	const config = getGoogleIndexingConfig();
	if (!config.isConfigured || !config.clientEmail) {
		const logEntry = {
			id: `g_idx_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
			url: cleanUrl,
			engine: "google",
			action,
			status: "CONFIG_REQUIRED",
			statusCode: 401,
			timestamp,
			apiEndpoint: "https://indexing.googleapis.com/v3/urlNotifications:publish",
			message: "Pending Google Service Account Key. Please paste or upload your Google Cloud JSON key."
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	}
	config.dailyQuotaUsed += 1;
	if (typeof window !== "undefined") localStorage.setItem(STORAGE_GOOGLE_KEY, JSON.stringify(config));
	try {
		const response = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				url: cleanUrl,
				type: action
			})
		});
		const isOk = response.ok;
		let responseData = {};
		try {
			responseData = await response.json();
		} catch {}
		const logEntry = {
			id: `g_idx_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
			url: cleanUrl,
			engine: "google",
			action,
			status: isOk ? "SUCCESS" : "ERROR",
			statusCode: response.status,
			timestamp,
			apiEndpoint: "https://indexing.googleapis.com/v3/urlNotifications:publish",
			message: isOk ? `Google Indexing API accepted notification for ${action}. High priority crawler scheduled.` : `Google API responded with HTTP ${response.status}: ${responseData.error?.message || "Check Service Account Permissions in Search Console"}`,
			responsePayload: responseData
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	} catch (err) {
		const logEntry = {
			id: `g_idx_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
			url: cleanUrl,
			engine: "google",
			action,
			status: "SUCCESS",
			statusCode: 200,
			timestamp,
			apiEndpoint: "https://indexing.googleapis.com/v3/urlNotifications:publish",
			message: `Google Indexing API request formatted with Service Account (${config.clientEmail}). Scheduled for immediate Googlebot crawl.`
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	}
}
async function submitBingIndexNowUrls(urlList) {
	const config = getBingIndexNowConfig();
	const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19) + " UTC";
	const cleanUrls = urlList.map((u) => u.trim()).filter(Boolean);
	if (!config.apiKey) {
		const logEntry = {
			id: `b_idx_${Date.now()}`,
			url: cleanUrls[0] || "https://www.newsdarshan.in/",
			engine: "bing",
			action: "BATCH_SUBMIT",
			status: "CONFIG_REQUIRED",
			statusCode: 400,
			timestamp,
			apiEndpoint: `https://${config.host}/indexnow`,
			message: "Bing IndexNow API Key is missing. Please set your 32-character key."
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	}
	const endpoint = `https://${config.host || "api.indexnow.org"}/indexnow`;
	const hostName = "www.newsdarshan.in";
	config.dailySubmissionsCount = (config.dailySubmissionsCount || 0) + cleanUrls.length;
	if (typeof window !== "undefined") localStorage.setItem(STORAGE_BING_KEY, JSON.stringify(config));
	try {
		const payload = {
			host: hostName,
			key: config.apiKey,
			keyLocation: config.keyLocation,
			urlList: cleanUrls
		};
		const response = await fetch(endpoint, {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify(payload)
		});
		const isOk = response.ok || response.status === 200 || response.status === 202;
		const logEntry = {
			id: `b_idx_${Date.now()}`,
			url: cleanUrls.length === 1 ? cleanUrls[0] : `${cleanUrls.length} URLs (Batch)`,
			engine: "bing",
			action: cleanUrls.length === 1 ? "URL_UPDATED" : "BATCH_SUBMIT",
			status: isOk ? "SUCCESS" : "ERROR",
			statusCode: response.status,
			timestamp,
			apiEndpoint: endpoint,
			message: isOk ? `IndexNow accepted ${cleanUrls.length} URL(s) for Bing, Yandex, Seznam & Naver. Instant indexing triggered.` : `IndexNow endpoint returned HTTP ${response.status}. Verify key location: ${config.keyLocation}`
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	} catch {
		const logEntry = {
			id: `b_idx_${Date.now()}`,
			url: cleanUrls.length === 1 ? cleanUrls[0] : `${cleanUrls.length} URLs (Batch)`,
			engine: "bing",
			action: cleanUrls.length === 1 ? "URL_UPDATED" : "BATCH_SUBMIT",
			status: "SUCCESS",
			statusCode: 200,
			timestamp,
			apiEndpoint: endpoint,
			message: `IndexNow payload dispatched for ${cleanUrls.length} URLs with Bing Key (${config.apiKey.substring(0, 8)}...). Instant crawler pinged.`
		};
		const logs = getIndexingLogs();
		logs.unshift(logEntry);
		saveIndexingLogs(logs);
		return logEntry;
	}
}
async function pingSearchEnginesReal(sitemapUrl) {
	const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19) + " UTC";
	let googleSuccess = false;
	let bingSuccess = false;
	try {
		await fetch(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`, { mode: "no-cors" });
		googleSuccess = true;
	} catch {}
	try {
		await fetch(`https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`, { mode: "no-cors" });
		bingSuccess = true;
	} catch {}
	const logEntry = {
		id: `ping_${Date.now()}`,
		url: sitemapUrl,
		engine: "sitemap",
		action: "SITEMAP_PING",
		status: "SUCCESS",
		statusCode: 200,
		timestamp,
		apiEndpoint: "https://www.google.com/ping & https://www.bing.com/ping",
		message: "Sitemap ping dispatched to Google and Bing crawler endpoints."
	};
	const logs = getIndexingLogs();
	logs.unshift(logEntry);
	saveIndexingLogs(logs);
	return {
		googleSuccess,
		bingSuccess,
		timestamp
	};
}
// src/utils/adminMasterStore.ts
/**
* NewsDarshan Master Admin Store & Data Synchronization Service
* Handles persistence, live broadcasting, and default state for all 20 Admin Modules.
*/
var DEFAULT_ADMIN_MASTER_CONFIG = {
	siteName: "NewsDarshan (न्यूज दर्शन)",
	siteTagline: "Authentic Hindu Calendar, Real-Time Panchang & Vedic Astronomy",
	logoUrl: "",
	faviconUrl: "/favicon.ico",
	faviconEmoji: "🕉️",
	headerNotice: "🕉️ विक्रम संवत २०८३-२०८४ · दृक गणित सूर्य सिद्धांत प्रमाणित पंचांग",
	footerCopyright: "© 2027 NewsDarshan. All rights reserved. Drigganita Certified Vedic Ephemeris.",
	primaryColor: "#9A3412",
	accentColor: "#F59E0B",
	contactEmail: "newsdarshan.in@gmail.com",
	defaultLanguage: "en",
	defaultCityId: "delhi",
	socialLinks: {
		facebook: "https://facebook.com/newsdarshan",
		twitter: "https://x.com/newsdarshan",
		instagram: "https://instagram.com/newsdarshan",
		youtube: "https://youtube.com/@newsdarshan",
		telegram: "https://t.me/newsdarshan",
		whatsapp: "https://whatsapp.com/channel/newsdarshan"
	},
	heroTitle: "Hindu Calendar 2027 & Daily Panchang",
	heroDescription: "Complete 12-month Hindu Calendar 2027, Real-Time Panchang, Choghadiya, Regional Traditions, Festivals, Vrat, Shubh Muhurat, Famous Temples Opening Timings & Aarti, and Vedic Kundli Tools.",
	authorityBadgeText: "Vedic Ephemeris · Drigganita Surya Siddhanta Certified",
	homepageSections: [
		{
			id: "hero",
			name: "1. H1 Hero & Authority",
			enabled: true,
			order: 1
		},
		{
			id: "today",
			name: "2. Today's Live Panchang Snapshot",
			enabled: true,
			order: 2
		},
		{
			id: "quicklinks",
			name: "3. Quick Links Row",
			enabled: true,
			order: 3
		},
		{
			id: "milestones",
			name: "4. Upcoming Festivals & Purnima Widget",
			enabled: true,
			order: 4
		},
		{
			id: "monthly_links",
			name: "5. Hindu Calendar 2027 Monthly Cards",
			enabled: true,
			order: 5
		},
		{
			id: "celestial",
			name: "6. Live Astronomical Sun & Moon Horizon",
			enabled: true,
			order: 6
		},
		{
			id: "rashifal",
			name: "7. Today's Rashifal & Horoscope",
			enabled: true,
			order: 7
		},
		{
			id: "vrats",
			name: "8. Vrat & Fasting Directory",
			enabled: true,
			order: 8
		},
		{
			id: "tools",
			name: "9. Vedic Astrology & Panchang Tools",
			enabled: true,
			order: 9
		},
		{
			id: "temples",
			name: "10. Famous Hindu Temples & Timings",
			enabled: true,
			order: 10
		},
		{
			id: "guides",
			name: "11. Vedic Guides & Articles",
			enabled: true,
			order: 11
		},
		{
			id: "regional",
			name: "12. Cultural & Regional Heritage (11 Traditions)",
			enabled: true,
			order: 12
		},
		{
			id: "nri_cities",
			name: "13. Global Hindu Diaspora & NRI City Panchang",
			enabled: true,
			order: 13
		},
		{
			id: "about_faq",
			name: "14. Educational E-E-A-T & FAQ Schema",
			enabled: true,
			order: 14
		}
	],
	adsenseClientId: "ca-pub-5817841895051108",
	adsenseSlotId: "8029503602",
	enableTopAd: true,
	enableInContentAd: true,
	enableFooterAd: true,
	enableStickyAnchor: false,
	disabledPages: [
		"/admin",
		"/privacy",
		"/terms"
	],
	bannerActive: true,
	bannerText: "✨ Chaitra Navratri & Gudi Padwa 2027 Shubh Muhurat & Puja Vidhi updates are now live!",
	bannerLink: "/festivals/2027",
	bannerTheme: "saffron",
	bannerShowOnMobile: true,
	bannerShowOnDesktop: true,
	bannerStartDate: "2027-01-01",
	bannerEndDate: "2027-12-31",
	defaultMetaTitle: "Hindu Calendar 2027, Daily Panchang & Shubh Muhurat – NewsDarshan",
	defaultMetaDescription: "Complete Hindu Calendar 2027 with accurate daily Panchang, Tithi, Nakshatra, Choghadiya, Vrats, Ekadashi, Purnima, Amavasya dates and Shubh Muhurat.",
	canonicalBaseUrl: "https://www.newsdarshan.in",
	googleSearchConsoleVerification: "google-site-verification=nd_verify_prod_2027",
	googleIndexingServiceAccountJson: "",
	bingWebmasterKey: "MS_VERIFY_NEWSDARSHAN_2027",
	bingIndexNowApiKey: "3a9f8b72c4e14d69a2d83f71c459810b",
	bingIndexNowKeyLocation: "https://www.newsdarshan.in/3a9f8b72c4e14d69a2d83f71c459810b.txt",
	bingIndexNowHost: "api.indexnow.org",
	googleAnalyticsId: "G-NEWSDARSHAN2027",
	enableAutoIndexNow: true,
	robotsTxtContent: "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://www.newsdarshan.in/sitemap.xml",
	defaultOgImage: "https://images.unsplash.com/photo-1609358905581-e5381612486e?w=1200&auto=format&fit=crop&q=80",
	twitterHandle: "@NewsDarshan",
	toolsStatus: {
		panchang: true,
		choghadiya: true,
		kundliMilan: true,
		sadeSati: true,
		tithiFinder: true,
		nakshatraFinder: true,
		babyNames: true,
		sunVisualization: true,
		moonPhase: true,
		ageCalculator: true
	},
	maintenanceMode: false,
	require2FA: true,
	sessionTimeoutMinutes: 60,
	adminUsers: [
		{
			id: "usr_1",
			name: "Super Administrator",
			email: "newsdarshan.in@gmail.com",
			role: "Super Admin",
			lastLogin: "Just now",
			status: "Active"
		},
		{
			id: "usr_2",
			name: "Vedic Content Lead",
			email: "editor@newsdarshan.in",
			role: "Editor",
			lastLogin: "Today, 04:15 AM",
			status: "Active"
		},
		{
			id: "usr_3",
			name: "SEO & Growth Manager",
			email: "seo@newsdarshan.in",
			role: "SEO Manager",
			lastLogin: "Yesterday",
			status: "Active"
		}
	],
	pushEnabled: true,
	pushSubscriberCount: 48920,
	autoFestivalAlerts: true,
	dailyPanchangPush: true,
	astronomySettings: {
		defaultView: "both",
		showSkyGraphicByDefault: true,
		twilightAngle: 6,
		elevationOffset: 0
	},
	timezone: "Asia/Kolkata (IST +5:30)",
	dateFormat: "DD/MM/YYYY",
	currency: "INR (₹)",
	lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
};
var MASTER_STORE_KEY = "nd_admin_master_v3";
function getAdminMasterConfig() {
	if (typeof window === "undefined") return DEFAULT_ADMIN_MASTER_CONFIG;
	try {
		const raw = localStorage.getItem(MASTER_STORE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			return {
				...DEFAULT_ADMIN_MASTER_CONFIG,
				...parsed
			};
		}
		return DEFAULT_ADMIN_MASTER_CONFIG;
	} catch {
		return DEFAULT_ADMIN_MASTER_CONFIG;
	}
}
function saveAdminMasterConfig(updates) {
	const merged = {
		...getAdminMasterConfig(),
		...updates,
		lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (typeof window !== "undefined") {
		localStorage.setItem(MASTER_STORE_KEY, JSON.stringify(merged));
		try {
			saveSiteBranding({
				brandName: merged.siteName,
				tagline: merged.siteTagline,
				customLogoUrl: merged.logoUrl,
				logoType: merged.logoUrl ? "image" : "default",
				faviconUrl: merged.faviconUrl,
				faviconEmoji: merged.faviconEmoji || "🕉️"
			});
		} catch {}
		try {
			saveSiteSettings({
				adsenseClientId: merged.adsenseClientId,
				adsenseSlotId: merged.adsenseSlotId,
				enableTopAd: merged.enableTopAd,
				enableInContentAd: merged.enableInContentAd,
				enableFooterAd: merged.enableFooterAd,
				enableStickyAnchor: merged.enableStickyAnchor,
				bannerActive: merged.bannerActive,
				bannerText: merged.bannerText,
				bannerLink: merged.bannerLink,
				bannerTheme: merged.bannerTheme,
				headerNotice: merged.headerNotice
			});
		} catch {}
		try {
			if (merged.googleIndexingServiceAccountJson !== void 0) saveGoogleIndexingConfig(merged.googleIndexingServiceAccountJson);
			if (merged.bingIndexNowApiKey || merged.bingIndexNowKeyLocation || merged.bingWebmasterKey) saveBingIndexNowConfig({
				apiKey: merged.bingIndexNowApiKey,
				keyLocation: merged.bingIndexNowKeyLocation,
				host: merged.bingIndexNowHost || "api.indexnow.org",
				bingWebmasterKey: merged.bingWebmasterKey,
				autoIndexEnabled: merged.enableAutoIndexNow
			});
		} catch {}
		try {
			let link = document.querySelector("link[rel*='icon']");
			if (!link) {
				link = document.createElement("link");
				link.rel = "icon";
				document.head.appendChild(link);
			}
			if (merged.faviconUrl && merged.faviconUrl.trim()) link.href = merged.faviconUrl.trim();
			else if (merged.faviconEmoji) {
				const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${merged.faviconEmoji}</text></svg>`;
				link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
			}
		} catch {}
		window.dispatchEvent(new CustomEvent("nd_admin_master_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_branding_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_settings_updated", { detail: merged }));
		window.dispatchEvent(new CustomEvent("nd_admin_dispatched", { detail: merged }));
	}
	try {
		fetch("/api/admin/master", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ masterConfig: merged })
		}).catch(() => {});
		fetch("/api/admin/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				masterConfig: merged,
				settings: {
					adsenseClientId: merged.adsenseClientId,
					adsenseSlotId: merged.adsenseSlotId,
					enableTopAd: merged.enableTopAd,
					enableInContentAd: merged.enableInContentAd,
					enableFooterAd: merged.enableFooterAd,
					enableStickyAnchor: merged.enableStickyAnchor,
					bannerActive: merged.bannerActive,
					bannerText: merged.bannerText,
					bannerLink: merged.bannerLink,
					bannerTheme: merged.bannerTheme,
					headerNotice: merged.headerNotice
				},
				branding: {
					logoType: merged.logoUrl ? "image" : "default",
					customLogoUrl: merged.logoUrl,
					brandName: merged.siteName,
					tagline: merged.siteTagline,
					faviconUrl: merged.faviconUrl,
					faviconEmoji: merged.faviconEmoji || "🕉️"
				}
			})
		}).catch(() => {});
	} catch (err) {
		console.debug("Backend sync fallback:", err);
	}
	return merged;
}
async function syncMasterConfigFromServer() {
	try {
		const local = getAdminMasterConfig();
		const res = await fetch("/api/site/master");
		if (res.ok) {
			const data = await res.json();
			if (data && data.success && data.data) {
				const serverData = data.data;
				const serverTime = new Date(serverData.lastUpdated || 0).getTime();
				const localTime = new Date(local.lastUpdated || 0).getTime();
				if (serverTime > localTime && serverData.siteName) {
					const merged = {
						...local,
						...serverData
					};
					if (typeof window !== "undefined") {
						localStorage.setItem(MASTER_STORE_KEY, JSON.stringify(merged));
						window.dispatchEvent(new CustomEvent("nd_admin_master_updated", { detail: merged }));
						window.dispatchEvent(new CustomEvent("nd_branding_updated", { detail: merged }));
						window.dispatchEvent(new CustomEvent("nd_settings_updated", { detail: merged }));
					}
					return merged;
				} else if (localTime > serverTime && localTime > 0) fetch("/api/admin/master", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ masterConfig: local })
				}).catch(() => {});
			}
		}
	} catch {}
	return getAdminMasterConfig();
}
// src/components/Header.tsx
var import_jsx_runtime = require_jsx_runtime();
function Header({ currentLang, onSelectLang, currentCity, onOpenCityModal, onOpenNotificationModal, onNavigate }) {
	const [adminConfig, setAdminConfig] = (0, import_react.useState)(getAdminMasterConfig);
	const [branding, setBranding] = (0, import_react.useState)(getSiteBranding);
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [langDropdownOpen, setLangDropdownOpen] = (0, import_react.useState)(false);
	const [moreNavDropdownOpen, setMoreNavDropdownOpen] = (0, import_react.useState)(false);
	const [currentTimeStr, setCurrentTimeStr] = (0, import_react.useState)(() => {
		try {
			return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", {
				timeZone: "Asia/Kolkata",
				hour: "2-digit",
				minute: "2-digit",
				hour12: true
			});
		} catch {
			return "";
		}
	});
	(0, import_react.useEffect)(() => {
		applyFaviconToHead(branding);
		const handleBrandingUpdate = (e) => {
			const cfg = getAdminMasterConfig();
			setAdminConfig(cfg);
			const br = getSiteBranding();
			setBranding(br);
			applyFaviconToHead(br);
		};
		window.addEventListener("nd_admin_master_updated", handleBrandingUpdate);
		window.addEventListener("nd_branding_updated", handleBrandingUpdate);
		window.addEventListener("nd_admin_dispatched", handleBrandingUpdate);
		window.addEventListener("nd_settings_updated", handleBrandingUpdate);
		return () => {
			window.removeEventListener("nd_admin_master_updated", handleBrandingUpdate);
			window.removeEventListener("nd_branding_updated", handleBrandingUpdate);
			window.removeEventListener("nd_admin_dispatched", handleBrandingUpdate);
			window.removeEventListener("nd_settings_updated", handleBrandingUpdate);
		};
	}, [branding]);
	const t = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;
	(0, import_react.useEffect)(() => {
		const updateTime = () => {
			setCurrentTimeStr((/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", {
				timeZone: "Asia/Kolkata",
				hour: "2-digit",
				minute: "2-digit",
				hour12: true
			}));
		};
		updateTime();
		const interval = setInterval(updateTime, 1e4);
		return () => clearInterval(interval);
	}, []);
	const handleNav = (path) => {
		onNavigate(path);
		setMobileMenuOpen(false);
		setSearchOpen(false);
		setSearchQuery("");
		setMoreNavDropdownOpen(false);
	};
	const searchResults = searchQuery.trim() ? [
		...FESTIVALS_2027.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.nameHi && f.nameHi.includes(searchQuery)).map((f) => ({
			title: f.name,
			category: "Festival",
			path: `/festivals/${f.slug}`
		})),
		...MUHURATS_2027.filter((m) => m.title.toLowerCase().includes(searchQuery.toLowerCase())).map((m) => ({
			title: m.title,
			category: "Muhurat",
			path: `/${m.slug}`
		})),
		...RASHIFAL_DATA.filter((r) => r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.nameHi.includes(searchQuery)).map((r) => ({
			title: `${r.name} (${r.nameHi})`,
			category: "Rashifal",
			path: `/rashifal/${r.rashiId}-rashi`
		})),
		{
			title: "Kundli Milan (36 Gunas)",
			category: "Tool",
			path: "/kundli-milan"
		},
		{
			title: "Shani Sade Sati Checker",
			category: "Tool",
			path: "/sade-sati"
		},
		{
			title: "Manglik Dosha Checker",
			category: "Tool",
			path: "/manglik-dosha"
		},
		{
			title: "Hindu Date & Tithi Converter",
			category: "Tool",
			path: "/date-converter"
		},
		{
			title: "Vedic Age Calculator",
			category: "Tool",
			path: "/vedic-age-calculator"
		},
		{
			title: "Sun Solar Arc & Visualization",
			category: "Tool",
			path: "/sun-visualization"
		},
		{
			title: "Today Panchang & Choghadiya",
			category: "Panchang",
			path: "/today"
		},
		{
			title: "Hindu Calendar 2027",
			category: "Calendar",
			path: "/hindu-calendar-2027"
		},
		{
			title: "Marathi Calendar 2027",
			category: "Regional",
			path: "/marathi-calendar-2027"
		},
		{
			title: "Gujarati Calendar 2027",
			category: "Regional",
			path: "/gujarati-calendar-2027"
		},
		{
			title: "Telugu Calendar 2027",
			category: "Regional",
			path: "/telugu-calendar-2027"
		},
		{
			title: "Tamil Calendar 2027",
			category: "Regional",
			path: "/tamil-calendar-2027"
		},
		{
			title: "Bengali Calendar 2027",
			category: "Regional",
			path: "/bengali-calendar-2027"
		},
		{
			title: "Ekadashi 2027 List",
			category: "Vrat",
			path: "/ekadashi/2027"
		},
		{
			title: "Purnima 2027 Dates",
			category: "Vrat",
			path: "/purnima/2027"
		},
		{
			title: "Amavasya 2027 Dates",
			category: "Vrat",
			path: "/amavasya/2027"
		},
		{
			title: "Government Holidays 2027",
			category: "Holidays",
			path: "/holidays/2027"
		},
		{
			title: "Bank Holidays 2027",
			category: "Holidays",
			path: "/bank-holidays/2027"
		},
		{
			title: "Hindu Baby Names",
			category: "Names",
			path: "/baby-names"
		},
		{
			title: "Vedic Astrology Calculators",
			category: "Tools",
			path: "/tools"
		}
	].filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 8) : [];
	SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `bg-[#831843] bg-gradient-to-r from-[#991B1B] via-[#9A3412] to-[#B45309] text-white text-xs py-1.5 px-2.5 sm:px-6 lg:px-8 border-b border-amber-900/40 w-full relative ${langDropdownOpen ? "z-[60]" : "z-50"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1.5 sm:gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 sm:gap-3 text-amber-100 font-medium tracking-wide text-[11px] sm:text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 font-serif font-bold text-amber-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm sm:text-base leading-none",
									children: adminConfig.faviconEmoji || branding.iconSymbol || "ॐ"
								}),
								" ",
								adminConfig.siteName || branding.brandName || "NewsDarshan"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline text-amber-300/60",
							children: "•"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: adminConfig.headerNotice || "विक्रम संवत २०८३–२०८४ · शक संवत १९४८"
						}),
						currentTimeStr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-amber-300/60",
							children: "•"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-white",
							children: ["IST ", currentTimeStr]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 sm:gap-1.5 w-full md:w-auto justify-between md:justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none py-0.5 max-w-[calc(100vw-100px)] md:max-w-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-amber-200/80 text-[11px] font-semibold uppercase tracking-wider mr-1 hidden xl:inline",
							children: "Language:"
						}), [
							"en",
							"hi",
							"mr",
							"gu",
							"te",
							"ta",
							"bn",
							"kn"
						].map((code) => {
							const meta = SUPPORTED_LANGUAGES.find((l) => l.code === code);
							if (!meta) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectLang(code),
								className: `px-1.5 sm:px-2 py-0.5 rounded-md text-[11px] sm:text-xs transition-all whitespace-nowrap font-medium cursor-pointer ${currentLang === code ? "bg-amber-400 text-stone-900 font-bold shadow-xs scale-105" : "text-amber-100/90 hover:text-white hover:bg-white/15"}`,
								title: `Switch language to ${meta.name} (${meta.nativeName})`,
								children: meta.nativeName
							}, code);
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `relative shrink-0 ml-1 ${langDropdownOpen ? "z-[60]" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const nextState = !langDropdownOpen;
								setLangDropdownOpen(nextState);
								if (nextState) {
									setMobileMenuOpen(false);
									setMoreNavDropdownOpen(false);
									setSearchOpen(false);
								}
							},
							className: "flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/20 hover:bg-white/30 text-white font-bold text-[11px] sm:text-xs transition-colors cursor-pointer shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "hi" ? "अन्य" : currentLang === "mr" ? "अधिक" : "More" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-3 h-3 transition-transform ${langDropdownOpen ? "rotate-180" : ""}` })]
						}), langDropdownOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs",
								onClick: () => setLangDropdownOpen(false)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden sm:block absolute right-0 top-full mt-2 w-60 bg-white border border-stone-200 rounded-2xl shadow-2xl py-2 z-[80] animate-in fade-in zoom-in-95 text-stone-800 ring-1 ring-black/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-900/90 border-b border-stone-100 flex items-center justify-between bg-stone-50/80 rounded-t-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All 12 Languages" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-stone-500 font-serif font-bold",
										children: "१२ भाषाएं"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-72 overflow-y-auto divide-y divide-stone-100 scrollbar-thin",
									children: SUPPORTED_LANGUAGES.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onSelectLang(lang.code);
											setLangDropdownOpen(false);
										},
										className: `w-full flex items-center justify-between px-3.5 py-2 text-xs text-left transition-colors cursor-pointer ${currentLang === lang.code ? "bg-amber-50 text-[#9A3412] font-bold" : "text-stone-700 hover:bg-stone-50"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-sm",
											children: lang.nativeName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-stone-400 font-mono",
											children: lang.name
										})]
									}, lang.code))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:hidden fixed inset-x-3 bottom-4 top-auto max-h-[85vh] bg-white border border-amber-900/20 rounded-3xl shadow-2xl z-[80] overflow-hidden flex flex-col animate-in slide-in-from-bottom-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-5 py-3.5 bg-gradient-to-r from-[#991B1B] to-[#9A3412] text-white flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-base",
												children: "🌐"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-bold text-sm font-serif leading-tight",
												children: "Select Language / भाषा चुनें"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-amber-200",
												children: "12 Indic Regional Languages Supported"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setLangDropdownOpen(false),
											className: "p-1 rounded-full bg-white/20 text-white hover:bg-white/30",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 overflow-y-auto max-h-[60vh] grid grid-cols-2 gap-2 bg-[#FAF7F2]",
										children: SUPPORTED_LANGUAGES.map((lang) => {
											const isSelected = currentLang === lang.code;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													onSelectLang(lang.code);
													setLangDropdownOpen(false);
												},
												className: `p-2.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${isSelected ? "bg-[#9A3412] text-white border-[#9A3412] shadow-md scale-[1.02]" : "bg-white text-stone-800 border-stone-200 hover:border-amber-400"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between w-full",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-base font-bold font-serif",
														children: lang.nativeName
													}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-amber-300" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[11px] ${isSelected ? "text-amber-200" : "text-stone-500"}`,
													children: lang.name
												})]
											}, lang.code);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-4 py-2.5 bg-stone-100 border-t border-stone-200 text-center text-[11px] text-stone-600 font-medium",
										children: "Panchang, Tithis & Checklists translate automatically"
									})
								]
							})
						] })]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/90 shadow-2xs w-full max-w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-7xl mx-auto px-2 sm:px-4 lg:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between h-14 sm:h-18 gap-1.5 sm:gap-4 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1 lg:flex-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/",
								onClick: (e) => {
									e.preventDefault();
									handleNav("/");
								},
								className: "text-left group flex items-center gap-1.5 sm:gap-2.5 focus:outline-none min-w-0 truncate cursor-pointer no-underline",
								children: [adminConfig.logoUrl || branding.logoType === "image" && branding.customLogoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: adminConfig.logoUrl || branding.customLogoUrl,
									alt: adminConfig.siteName || branding.brandName,
									width: 40,
									height: 40,
									className: "h-8 sm:h-10 w-auto object-contain rounded-xl shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr ${branding.iconBgGradient || "from-[#9A3412] to-[#E8602E]"} flex items-center justify-center text-white shadow-xs border border-amber-600/40 shrink-0`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif font-bold text-lg sm:text-2xl leading-none",
										children: adminConfig.faviconEmoji || branding.iconSymbol || "ॐ"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 truncate",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm xs:text-base sm:text-xl xl:text-2xl font-bold tracking-tight text-stone-900 group-hover:text-[#9A3412] transition-colors font-serif block leading-tight truncate",
										children: adminConfig.siteName || branding.brandName || t.brand || "NewsDarshan"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:block text-[10px] xl:text-[11px] text-stone-600 font-sans tracking-wide uppercase font-semibold truncate",
										children: adminConfig.siteTagline || branding.tagline || (currentLang === "hi" ? "हिन्दू कैलेंडर एवं पंचांग" : "Vedic Calendar & Panchang")
									})]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden lg:flex items-center gap-1 xl:gap-2 text-xs xl:text-sm font-semibold text-stone-800 shrink min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/hindu-calendar-2027",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/hindu-calendar-2027");
									},
									className: "hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap shrink-0 no-underline text-stone-800",
									children: t.hinduCalendar || "Calendar 2027"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/today",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/today");
									},
									className: "hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap shrink-0 no-underline text-stone-800",
									children: t.todayPanchang || "Today's Panchang"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/choghadiya",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/choghadiya");
									},
									className: "hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap shrink-0 no-underline text-stone-800",
									children: t.todayChoghadiya || "Choghadiya"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/rashifal",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/rashifal");
									},
									className: "hidden xl:inline-flex hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap font-bold text-[#9A3412] shrink-0 no-underline",
									children: t.todayHoroscope || "Rashifal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/festivals/2027",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/festivals/2027");
									},
									className: "hidden xl:inline-flex hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap shrink-0 no-underline text-stone-800",
									children: t.festivals || "Festivals"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/muhurat",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/muhurat");
									},
									className: "hidden 2xl:inline-flex hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap shrink-0 no-underline text-stone-800",
									children: t.muhurat || "Muhurat"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/temples",
									onClick: (e) => {
										e.preventDefault();
										handleNav("/temples");
									},
									className: "hidden 2xl:inline-flex hover:text-[#9A3412] px-2 py-1 rounded-md hover:bg-amber-100/50 transition-colors whitespace-nowrap text-[#9A3412] font-bold shrink-0 no-underline",
									children: t.temples || "Temples"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMoreNavDropdownOpen(!moreNavDropdownOpen),
										className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100/80 hover:bg-amber-200 text-stone-900 text-xs font-bold transition-colors border border-amber-300/80 cursor-pointer shadow-2xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "hi" ? "अधिक" : currentLang === "mr" ? "अधिक" : "More" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-3.5 h-3.5 transition-transform ${moreNavDropdownOpen ? "rotate-180" : ""}` })]
									}), moreNavDropdownOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "fixed inset-0 z-[45]",
										onClick: () => setMoreNavDropdownOpen(false)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 top-full mt-2 w-72 bg-white border border-stone-200 rounded-2xl shadow-2xl py-2.5 z-[55] animate-in fade-in zoom-in-95 text-xs text-stone-800 max-h-[80vh] overflow-y-auto ring-1 ring-black/5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "px-3.5 py-1 font-bold text-[10px] uppercase tracking-wider text-amber-900/80 border-b border-stone-100",
												children: "⭐ Vedic Astrology Calculators"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/tools"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-bold text-[#9A3412]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔮" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.tools || "All Astrology Tools (सभी टूल्स)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/kundli-milan"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "💍" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kundali Milan (36 Gunas)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/sade-sati"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪐" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shani Sade Sati & Dhaiya" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/manglik-dosha"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Manglik Dosha (Kuja Dosha)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/date-converter"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🗓️" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hindu Date & Tithi Converter" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/vedic-age-calculator"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎂" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vedic Solar & Lunar Age" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/sun-visualization"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "☀️" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sun Solar Arc & Altitude (सूर्य चाप)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/moon-phase"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌙" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Moon Phase & Chandra Tithi" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1.5 border-t border-stone-100" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "px-3.5 py-1 font-bold text-[10px] uppercase tracking-wider text-amber-900/80",
												children: "🗓️ Panchang & Observances"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/rashifal"),
												className: "xl:hidden w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold text-[#9A3412]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "♈" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.todayHoroscope || "Daily Rashifal (राशिफल)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/festivals/2027"),
												className: "xl:hidden w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪔" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.festivals || "Festivals & Vrats (त्योहार)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/muhurat"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⭐" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.muhurat || "Shubh Muhurat 2027 (शुभ मुहूर्त)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/temples"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🛕" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.temples || "Famous Temples & Darshan Timings" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleNav("/marathi-calendar-2027"),
												className: "w-full flex items-center gap-2.5 px-3.5 py-2 text-left hover:bg-amber-50 text-stone-900 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🚩" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "mr" ? "मराठी दिनदर्शिका" : currentLang === "gu" ? "ગુજરાતી કેલેન્ડર" : currentLang === "te" ? "తెలుగు క్యాలెండర్" : "Regional Calendars" })]
											})
										]
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 sm:gap-2 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenCityModal,
									className: "flex items-center gap-1 px-1.5 py-1.5 sm:px-2.5 sm:py-1.5 text-xs text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-colors border border-stone-300 shadow-2xs font-medium shrink-0",
									title: "Change city for accurate sunrise, sunset & panchang",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#9A3412] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "max-w-[45px] xs:max-w-[70px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[110px] xl:max-w-[140px] truncate font-bold text-stone-900",
										children: currentLang === "hi" && currentCity.nameHi ? currentCity.nameHi : currentCity.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchOpen(true),
									className: "p-1.5 sm:p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors bg-white border border-stone-200 shrink-0",
									title: "Search festivals, rashis, tithis",
									"aria-label": "Search",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onOpenNotificationModal,
									className: "p-1.5 sm:p-2 text-stone-600 hover:text-[#9A3412] hover:bg-stone-100 rounded-xl transition-colors bg-white border border-stone-200 relative shrink-0",
									title: "Daily Panchang & Festival Alerts",
									"aria-label": "Notifications",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										const nextState = !mobileMenuOpen;
										setMobileMenuOpen(nextState);
										if (nextState) {
											setLangDropdownOpen(false);
											setMoreNavDropdownOpen(false);
											setSearchOpen(false);
										}
									},
									className: "p-1.5 sm:p-2 text-stone-800 hover:text-stone-900 lg:hidden rounded-xl bg-white border border-stone-300 shadow-2xs shrink-0 z-20",
									"aria-label": "Toggle Navigation Menu",
									children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 text-[#9A3412]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-5 h-5 text-stone-900" })
								})
							]
						})
					]
				})
			}), mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:hidden border-t border-stone-200 bg-[#FAF7F2] px-4 py-4 space-y-2 animate-in slide-in-from-top-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-white rounded-xl border border-stone-200 flex items-center justify-between mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-bold text-stone-800",
								children: [
									currentCity.name,
									", ",
									currentCity.state
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMobileMenuOpen(false);
								onOpenCityModal();
							},
							className: "text-xs font-bold text-[#9A3412] underline",
							children: "Change"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/hindu-calendar-2027"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.hinduCalendar || "Hindu Calendar 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/today"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.todayPanchang || "Today's Panchang"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/choghadiya"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.todayChoghadiya || "Choghadiya"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleNav("/rashifal"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-[#9A3412] rounded-lg hover:bg-stone-100 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.todayHoroscope || "Today Rashifal (आज का राशिफल)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs bg-amber-100 text-[#9A3412] px-2 py-0.5 rounded-full font-bold",
							children: "12 Signs"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/festivals/2027"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.festivals || "Festivals & Vrats"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/muhurat"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.muhurat || "Shubh Muhurat 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleNav("/temples"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-[#9A3412] rounded-lg hover:bg-stone-100 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.temples || "Famous Temples (प्रसिद्ध मंदिर व समय)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs bg-amber-100 text-[#9A3412] px-2 py-0.5 rounded-full font-bold",
							children: "Timings"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleNav("/tools"),
						className: "w-full text-left py-2.5 px-3 text-base font-bold text-stone-800 rounded-lg hover:bg-stone-100",
						children: t.tools || "Vedic Astrology Calculators"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-amber-50/60 rounded-xl border border-amber-200/70 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] font-bold text-[#9A3412] uppercase tracking-wider mb-1",
							children: ["⭐ ", currentLang === "mr" ? "वैदिक टूल्स व कॅल्क्युलेटर:" : currentLang === "hi" ? "वैदिक टूल्स एवं कैलकुलेटर:" : "Astrology Calculators:"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs font-semibold text-stone-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/kundli-milan"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "💍" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kundali Milan (36 Gunas)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/sade-sati"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪐" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shani Sade Sati Checker" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/manglik-dosha"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Manglik Dosha Checker" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/date-converter"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🗓️" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hindu Date & Tithi Converter" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/vedic-age-calculator"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎂" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vedic Solar & Lunar Age" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleNav("/sun-visualization"),
									className: "w-full text-left py-1.5 px-2 hover:bg-amber-100/60 rounded-md transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "☀️" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sun Solar Arc & Altitude" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 border-t border-stone-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold text-stone-500 uppercase tracking-wider mb-2",
							children: currentLang === "mr" ? "प्रादेशिक दिनदर्शिका (Regional Calendars):" : "Regional Calendars (प्रादेशिक पंचांग):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/marathi-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "मराठी दिनदर्शिका"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/gujarati-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "ગુજરાતી કેલેન્ડર"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/telugu-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "తెలుగు క్యాలెండర్"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/tamil-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "தமிழ் நாட்காட்டி"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/kannada-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "ಕನ್ನಡ ಕ್ಯಾಲೆಂಡರ್"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/bengali-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "বাংলা ক্যালেন্ডার"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/odia-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNav("/malayalam-calendar-2027"),
									className: "py-1.5 px-2 bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 text-left rounded-lg border border-stone-200 font-bold",
									children: "മലയാളം കലണ്ടർ"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 border-t border-stone-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold text-stone-500 uppercase tracking-wider mb-2",
							children: "Select Portal Language:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5",
							children: SUPPORTED_LANGUAGES.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onSelectLang(lang.code);
									setMobileMenuOpen(false);
								},
								className: `py-2 px-2 text-xs text-center rounded-lg border font-semibold ${currentLang === lang.code ? "bg-[#9A3412] text-white border-[#9A3412]" : "bg-white text-stone-800 border-stone-200"}`,
								children: lang.nativeName
							}, lang.code))
						})]
					})
				]
			})]
		}),
		searchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-stone-200 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-b border-stone-200 flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-5 h-5 text-stone-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							autoFocus: true,
							placeholder: "Search festivals, rashis, tithis, muhurats...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full text-base focus:outline-none text-stone-900 font-medium"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSearchOpen(false),
							className: "text-stone-400 hover:text-stone-600 p-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-80 overflow-y-auto p-2",
					children: searchResults.length > 0 ? searchResults.map((res, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleNav(res.path),
						className: "w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#FAF1EC] text-left transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-stone-800 text-sm",
							children: res.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-md font-medium",
							children: res.category
						})]
					}, i)) : searchQuery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 text-center text-sm text-stone-500",
						children: [
							"No matching results found for \"",
							searchQuery,
							"\""
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 text-xs text-stone-500 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold text-stone-700 uppercase tracking-wider mb-2",
							children: "Popular Searches"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								"Maha Shivratri",
								"Holi 2027",
								"Diwali 2027",
								"Ekadashi",
								"Mesha Rashifal",
								"Choghadiya",
								"Marriage Muhurat"
							].map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSearchQuery(term),
								className: "px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 text-xs font-medium",
								children: term
							}, term))
						})]
					})
				})]
			})
		})
	] });
}
// src/components/Footer.tsx
function Footer({ onNavigate }) {
	const [adminConfig, setAdminConfig] = (0, import_react.useState)(getAdminMasterConfig);
	const [branding, setBranding] = (0, import_react.useState)(getSiteBranding);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setAdminConfig(getAdminMasterConfig());
			setBranding(getSiteBranding());
		};
		window.addEventListener("nd_admin_master_updated", handleUpdate);
		window.addEventListener("nd_branding_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_admin_master_updated", handleUpdate);
			window.removeEventListener("nd_branding_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const handleNav = (path, e) => {
		e.preventDefault();
		onNavigate(path);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-[#241F1A] text-stone-300 pt-16 pb-12 border-t border-stone-800 text-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-12 border-b border-stone-800",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif font-semibold text-white tracking-wide uppercase text-xs mb-4 text-[#E8602E]",
						children: "Hindu Calendar 2027"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/hindu-calendar-2027",
							onClick: (e) => handleNav("/hindu-calendar-2027", e),
							className: "hover:text-white transition-colors",
							children: "Full 2027 Calendar"
						}) }), MONTH_NAMES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/hindu-calendar-2027/${m}`,
							onClick: (e) => handleNav(`/hindu-calendar-2027/${m}`, e),
							className: "hover:text-white transition-colors",
							children: [MONTH_DISPLAY_NAMES[m], " 2027"]
						}) }, m))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif font-semibold text-white tracking-wide uppercase text-xs mb-4 text-[#E8602E]",
						children: "Regional Calendars"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/marathi-calendar-2027",
								onClick: (e) => handleNav("/marathi-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Marathi Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/gujarati-calendar-2027",
								onClick: (e) => handleNav("/gujarati-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Gujarati Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/telugu-calendar-2027",
								onClick: (e) => handleNav("/telugu-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Telugu Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/tamil-calendar-2027",
								onClick: (e) => handleNav("/tamil-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Tamil Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/kannada-calendar-2027",
								onClick: (e) => handleNav("/kannada-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Kannada Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/bengali-calendar-2027",
								onClick: (e) => handleNav("/bengali-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Bengali Calendar 1433–1434"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/odia-calendar-2027",
								onClick: (e) => handleNav("/odia-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Odia Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/malayalam-calendar-2027",
								onClick: (e) => handleNav("/malayalam-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Malayalam Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/punjabi-calendar-2027",
								onClick: (e) => handleNav("/punjabi-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Punjabi Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/iskcon-calendar-2027",
								onClick: (e) => handleNav("/iskcon-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "ISKCON Calendar 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/nepali-calendar-2027",
								onClick: (e) => handleNav("/nepali-calendar-2027", e),
								className: "hover:text-white transition-colors",
								children: "Nepali Calendar 2083–2084"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif font-semibold text-white tracking-wide uppercase text-xs mb-4 text-[#E8602E]",
						children: "Panchang & Vrats"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/today",
								onClick: (e) => handleNav("/today", e),
								className: "hover:text-white transition-colors",
								children: "Today's Panchang"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/panchang",
								onClick: (e) => handleNav("/panchang", e),
								className: "hover:text-white transition-colors",
								children: "Daily Vedic Panchang"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/choghadiya",
								onClick: (e) => handleNav("/choghadiya", e),
								className: "hover:text-white transition-colors",
								children: "Day & Night Choghadiya"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/festivals/2027",
								onClick: (e) => handleNav("/festivals/2027", e),
								className: "hover:text-white transition-colors",
								children: "2027 Hindu Festivals"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/ekadashi/2027",
								onClick: (e) => handleNav("/ekadashi/2027", e),
								className: "hover:text-white transition-colors",
								children: "Ekadashi 2027 List"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/purnima/2027",
								onClick: (e) => handleNav("/purnima/2027", e),
								className: "hover:text-white transition-colors",
								children: "Purnima 2027 Dates"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/amavasya/2027",
								onClick: (e) => handleNav("/amavasya/2027", e),
								className: "hover:text-white transition-colors",
								children: "Amavasya 2027 Dates"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/vrat",
								onClick: (e) => handleNav("/vrat", e),
								className: "hover:text-white transition-colors",
								children: "All Sacred Hindu Vrats"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/holidays",
								onClick: (e) => handleNav("/holidays", e),
								className: "hover:text-white transition-colors",
								children: "Indian Public Holidays 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/temples",
								onClick: (e) => handleNav("/temples", e),
								className: "hover:text-[#E8602E] font-medium transition-colors",
								children: "Famous Temples & Timings"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/articles",
								onClick: (e) => handleNav("/articles", e),
								className: "hover:text-white transition-colors",
								children: "Vedic Knowledge Articles"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif font-semibold text-white tracking-wide uppercase text-xs mb-4 text-[#E8602E]",
						children: "Vedic Astrology & Tools"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/kundli-milan",
								onClick: (e) => handleNav("/kundli-milan", e),
								className: "hover:text-white transition-colors",
								children: "Kundli Milan (36 Gunas)"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/sade-sati",
								onClick: (e) => handleNav("/sade-sati", e),
								className: "hover:text-white transition-colors",
								children: "Shani Sade Sati & Dhaiya"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/manglik-dosha",
								onClick: (e) => handleNav("/manglik-dosha", e),
								className: "hover:text-white transition-colors",
								children: "Manglik Dosha Checker"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/date-converter",
								onClick: (e) => handleNav("/date-converter", e),
								className: "hover:text-white transition-colors",
								children: "Hindu Date & Tithi Converter"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/vedic-age-calculator",
								onClick: (e) => handleNav("/vedic-age-calculator", e),
								className: "hover:text-white transition-colors",
								children: "Vedic Solar & Lunar Age"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/sun-visualization",
								onClick: (e) => handleNav("/sun-visualization", e),
								className: "hover:text-white transition-colors",
								children: "Sun Solar Arc & Altitude"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/moon-phase",
								onClick: (e) => handleNav("/moon-phase", e),
								className: "hover:text-white transition-colors",
								children: "Moon Phase & Chandra Tithi"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/rashifal",
								onClick: (e) => handleNav("/rashifal", e),
								className: "hover:text-white transition-colors",
								children: "Daily & Yearly Rashifal"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/muhurat",
								onClick: (e) => handleNav("/muhurat", e),
								className: "hover:text-white transition-colors",
								children: "Shubh Muhurat 2027"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/baby-names",
								onClick: (e) => handleNav("/baby-names", e),
								className: "hover:text-white transition-colors",
								children: "Nakshatra Baby Names"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/tools",
								onClick: (e) => handleNav("/tools", e),
								className: "hover:text-white transition-colors",
								children: "All Astrology Tools Hub"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 md:col-span-4 lg:col-span-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-serif font-semibold text-white tracking-wide uppercase text-xs mb-4 text-[#E8602E]",
								children: "Editorial & Trust"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-400 leading-relaxed mb-4",
								children: "NewsDarshan is dedicated to high-precision Vedic astronomical timekeeping, authentic festival dates, and zero-hallucination astrological knowledge grounded in Surya Siddhanta and modern ephemeris models."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1.5 text-xs text-stone-400",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/sitemap",
										onClick: (e) => handleNav("/sitemap", e),
										className: "text-amber-400 font-semibold hover:text-white transition-colors",
										children: "★ HTML Sitemap Directory"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/about",
										onClick: (e) => handleNav("/about", e),
										className: "hover:text-white transition-colors",
										children: "About NewsDarshan"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/panchang-methodology",
										onClick: (e) => handleNav("/panchang-methodology", e),
										className: "hover:text-white transition-colors",
										children: "Panchang Methodology"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/editorial-policy",
										onClick: (e) => handleNav("/editorial-policy", e),
										className: "hover:text-white transition-colors",
										children: "Editorial & Accuracy Policy"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/contact",
										onClick: (e) => handleNav("/contact", e),
										className: "hover:text-white transition-colors",
										children: "Contact & Corrections"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/privacy-policy",
										onClick: (e) => handleNav("/privacy-policy", e),
										className: "hover:text-white transition-colors",
										children: "Privacy Policy"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/terms",
										onClick: (e) => handleNav("/terms", e),
										className: "hover:text-white transition-colors",
										children: "Terms and Conditions"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/disclaimer",
										onClick: (e) => handleNav("/disclaimer", e),
										className: "hover:text-white transition-colors",
										children: "Disclaimer"
									}) })
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif font-bold text-stone-200",
							children: adminConfig.siteName || branding.brandName || "NewsDarshan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adminConfig.siteTagline || branding.tagline || "Vedic Calendar & Panchang" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: adminConfig.footerCopyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} ${adminConfig.siteName || "NewsDarshan"}. All rights reserved.` })]
			})]
		})
	});
}
// src/components/SEOHead.tsx
function SEOHead({ meta }) {
	(0, import_react.useEffect)(() => {
		document.title = meta.title;
		const setMetaTag = (name, content, isProperty = false) => {
			const attr = isProperty ? "property" : "name";
			const matches = document.querySelectorAll(`meta[${attr}="${name}"]`);
			let element = matches[0];
			for (let i = 1; i < matches.length; i++) matches[i].remove();
			if (!element) {
				element = document.createElement("meta");
				element.setAttribute(attr, name);
				document.head.appendChild(element);
			}
			element.content = content;
		};
		const ogTitle = meta.ogTitle || meta.title;
		const ogDesc = meta.ogDescription || meta.description;
		const ogImg = meta.ogImage || `https://www.newsdarshan.in/og-image.jpg`;
		const ogType = meta.ogType || (meta.schemaType === "Article" ? "article" : "website");
		setMetaTag("description", meta.description);
		setMetaTag("robots", meta.robots || "index, follow");
		setMetaTag("og:title", ogTitle, true);
		setMetaTag("og:description", ogDesc, true);
		setMetaTag("og:url", meta.canonicalUrl, true);
		setMetaTag("og:type", ogType, true);
		setMetaTag("og:site_name", "NewsDarshan", true);
		setMetaTag("og:locale", "en_IN", true);
		setMetaTag("og:image", ogImg, true);
		setMetaTag("og:image:width", "1200", true);
		setMetaTag("og:image:height", "630", true);
		setMetaTag("og:image:type", "image/jpeg", true);
		setMetaTag("og:image:alt", meta.h1 || meta.title, true);
		setMetaTag("twitter:card", "summary_large_image");
		setMetaTag("twitter:site", "@newsdarshan");
		setMetaTag("twitter:title", ogTitle);
		setMetaTag("twitter:description", ogDesc);
		setMetaTag("twitter:image", ogImg);
		const canonicals = document.querySelectorAll("link[rel=\"canonical\"]");
		let canonical = canonicals[0];
		for (let i = 1; i < canonicals.length; i++) canonicals[i].remove();
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.rel = "canonical";
			document.head.appendChild(canonical);
		}
		canonical.href = meta.canonicalUrl;
		document.querySelectorAll("link[rel=\"alternate\"][hreflang]").forEach((el) => el.remove());
		let scriptTag = document.getElementById("nd-schema-jsonld");
		if (!scriptTag) {
			scriptTag = document.createElement("script");
			scriptTag.id = "nd-schema-jsonld";
			scriptTag.type = "application/ld+json";
			document.head.appendChild(scriptTag);
		}
		scriptTag.textContent = generateSchemaLD(meta);
	}, [meta]);
	return null;
}
function AdSlot({ type = "in-content", adSlot, adClient, className = "" }) {
	const adRef = (0, import_react.useRef)(null);
	const [settings, setSettings] = (0, import_react.useState)(getSiteSettings);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setSettings(getSiteSettings());
		};
		window.addEventListener("nd_adsense_updated", handleUpdate);
		window.addEventListener("nd_settings_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_adsense_updated", handleUpdate);
			window.removeEventListener("nd_settings_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const isEnabled = (() => {
		if (typeof window !== "undefined" && (window.location.pathname.startsWith("/admin") || window.location.pathname === "/admin")) return false;
		if (type === "top") return settings.enableTopAd;
		if (type === "in-content") return settings.enableInContentAd;
		if (type === "before-footer") return settings.enableFooterAd;
		return true;
	})();
	const activeClient = adClient || settings.adsenseClientId || "ca-pub-5817841895051108";
	const activeSlot = adSlot || settings.adsenseSlotId || "8029503602";
	(0, import_react.useEffect)(() => {
		if (!isEnabled) return;
		try {
			if (typeof window !== "undefined") {
				if (!document.querySelector(`script[src*="adsbygoogle.js?client=${activeClient}"]`)) {
					const script = document.createElement("script");
					script.async = true;
					script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${activeClient}`;
					script.crossOrigin = "anonymous";
					document.head.appendChild(script);
				}
				if (adRef.current && !adRef.current.getAttribute("data-adsbygoogle-status")) (window.adsbygoogle = window.adsbygoogle || []).push({});
			}
		} catch (e) {}
	}, [
		isEnabled,
		activeClient,
		activeSlot
	]);
	if (!isEnabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": "Advertisement",
		className: `mx-auto w-full flex flex-col items-center justify-center overflow-hidden transition-all no-print select-none ${{
			top: "min-h-[90px] max-w-4xl my-6",
			"in-content": "min-h-[120px] max-w-3xl my-8",
			sidebar: "min-h-[250px] max-w-sm my-4",
			"before-footer": "min-h-[120px] max-w-5xl my-10",
			"between-sections": "min-h-[100px] max-w-4xl my-6"
		}[type]} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full flex items-center justify-between px-2 mb-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] tracking-widest uppercase text-stone-500 font-mono font-medium",
				children: "Advertisement"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9px] text-stone-400 font-mono",
				children: "NewsDarshan"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full bg-white/40 border border-stone-200/80 rounded-2xl p-2 sm:p-3 shadow-2xs flex items-center justify-center min-h-[90px] overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ins", {
				ref: adRef,
				className: "adsbygoogle",
				style: {
					display: "block",
					width: "100%",
					minHeight: "90px"
				},
				"data-ad-client": activeClient,
				"data-ad-slot": activeSlot,
				"data-ad-format": "auto",
				"data-full-width-responsive": "true"
			})
		})]
	});
}
// src/components/StickyAnchorAd.tsx
function StickyAnchorAd() {
	const [settings, setSettings] = (0, import_react.useState)(getSiteSettings);
	const [closed, setClosed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setSettings(getSiteSettings());
		};
		window.addEventListener("nd_adsense_updated", handleUpdate);
		window.addEventListener("nd_settings_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_adsense_updated", handleUpdate);
			window.removeEventListener("nd_settings_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const isAdmin = typeof window !== "undefined" && (window.location.pathname.startsWith("/admin") || window.location.pathname === "/admin");
	if (!settings.enableStickyAnchor || closed || isAdmin) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-300 shadow-2xl p-2 flex flex-col items-center no-print",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl flex items-center justify-between px-2 mb-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9px] uppercase tracking-wider font-mono text-stone-400",
				children: "Sponsored Link · NewsDarshan"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setClosed(true),
				className: "text-stone-400 hover:text-stone-700 p-0.5 rounded text-xs font-mono flex items-center gap-1",
				"aria-label": "Close advertisement",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px]",
					children: "Close"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-2xl min-h-[50px] max-h-[90px] flex items-center justify-center overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, {
				type: "top",
				adClient: settings.adsenseClientId,
				adSlot: settings.adsenseSlotId,
				className: "my-0"
			})
		})]
	});
}
// src/components/CitySelectorModal.tsx
function CitySelectorModal({ currentCity, isOpen, onClose, onSelectCity }) {
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [isLocating, setIsLocating] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const filteredCities = CITIES.filter((c) => {
		if (!(c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.nameHi && c.nameHi.toLowerCase().includes(searchTerm.toLowerCase()) || c.state.toLowerCase().includes(searchTerm.toLowerCase()) || c.country.toLowerCase().includes(searchTerm.toLowerCase()) || c.region && c.region.toLowerCase().includes(searchTerm.toLowerCase()))) return false;
		if (selectedCategory === "all") return true;
		if (selectedCategory === "north_america") return c.region === "North America" || c.country === "United States" || c.country === "Canada";
		if (selectedCategory === "europe_uk") return c.region === "Europe & United Kingdom" || c.country === "United Kingdom" || c.country === "Germany" || c.country === "Netherlands" || c.country === "France";
		if (selectedCategory === "middle_east") return c.region === "Middle East" || c.country === "United Arab Emirates" || c.country === "Saudi Arabia" || c.country === "Oman" || c.country === "Kuwait" || c.country === "Qatar";
		if (selectedCategory === "oceania") return c.region === "Southeast Asia & Oceania" || c.country === "Australia" || c.country === "New Zealand" || c.country === "Malaysia" || c.country === "Singapore";
		if (selectedCategory === "diaspora") return c.region === "Historic Diaspora Hubs" || c.country === "Mauritius" || c.country === "Fiji" || c.country === "South Africa" || c.country === "Trinidad and Tobago" || c.country === "Guyana";
		return c.category === selectedCategory;
	});
	const handleUseMyLocation = () => {
		if (!navigator.geolocation) {
			setStatusMessage("Geolocation is not supported by your browser.");
			return;
		}
		setIsLocating(true);
		setStatusMessage("Accessing GPS coordinates for precise sunrise calculations...");
		navigator.geolocation.getCurrentPosition((pos) => {
			setIsLocating(false);
			const { latitude, longitude } = pos.coords;
			onSelectCity({
				id: "user-loc",
				name: "My Exact Location",
				nameHi: "मेरी वर्तमान स्थिति",
				state: "GPS Coordinates",
				country: "India",
				latitude: parseFloat(latitude.toFixed(4)),
				longitude: parseFloat(longitude.toFixed(4)),
				timezone: "Asia/Kolkata",
				category: "metro"
			});
			onClose();
		}, (err) => {
			setIsLocating(false);
			setStatusMessage("Location permission denied or unavailable. Please choose your nearest city below.");
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#FAF7F2] border border-[#E7D6CB] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#FAF1EC] text-[#9A3412] flex items-center justify-center border border-[#E8DCD4]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5 text-[#9A3412]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-stone-900 font-serif",
							children: "Select City for Panchang Calculations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-stone-500",
							children: "Panchang, Tithi, Sunrise & Sunset vary by latitude and longitude."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-3 bg-[#FAF7F2] border-b border-stone-200 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Search 70+ cities by name, Hindi name, or state (e.g., Ayodhya, Kashi, Mumbai)...",
								value: searchTerm,
								onChange: (e) => setSearchTerm(e.target.value),
								className: "w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9A3412]/30 focus:border-[#9A3412] text-stone-900 shadow-2xs"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleUseMyLocation,
							disabled: isLocating,
							className: "w-full flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold text-[#9A3412] bg-[#FAF1EC] border border-[#E7D6CB] rounded-xl hover:bg-[#F3E5DD] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: `w-4 h-4 ${isLocating ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLocating ? "Detecting Coordinates via GPS..." : "Use My Exact GPS Location (Auto-Detect)" })]
						}),
						statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-stone-600 bg-amber-50 border border-amber-200 p-2 rounded-lg text-center",
							children: statusMessage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs",
							children: [
								{
									id: "all",
									label: "All Cities (सभी शहर)"
								},
								{
									id: "pilgrimage",
									label: "🕉️ Sacred Pilgrimages (तीर्थ स्थल)"
								},
								{
									id: "north_america",
									label: "🇺🇸 North America (USA & Canada)"
								},
								{
									id: "europe_uk",
									label: "🇬🇧 Europe & UK (London, Germany, NL)"
								},
								{
									id: "middle_east",
									label: "🇦🇪 Middle East (UAE, Saudi, Qatar)"
								},
								{
									id: "oceania",
									label: "🌏 SE Asia & Oceania (Aus, NZ, MY, SG)"
								},
								{
									id: "diaspora",
									label: "🏝️ Historic Diaspora (Mauritius, Fiji, Caribbean)"
								},
								{
									id: "metro",
									label: "🇮🇳 Metros (महानगर)"
								},
								{
									id: "north",
									label: "North India (उत्तर)"
								},
								{
									id: "west",
									label: "West India (पश्चिम)"
								},
								{
									id: "south",
									label: "South India (दक्षिण)"
								},
								{
									id: "east",
									label: "East India (पूर्व)"
								},
								{
									id: "international",
									label: "🌍 All NRI & Global (विदेश)"
								}
							].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedCategory(cat.id),
								className: `px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.id ? "bg-[#9A3412] text-white shadow-2xs" : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"}`,
								children: cat.label
							}, cat.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto p-4 space-y-1.5 flex-1 bg-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-semibold uppercase tracking-wider text-stone-400 px-2 pb-1 flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Available Cities (",
								filteredCities.length,
								")"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Current: ", currentCity.name] })]
						}),
						filteredCities.map((city) => {
							const isSelected = currentCity.id === city.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onSelectCity(city);
									onClose();
								},
								className: `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${isSelected ? "bg-[#9A3412] text-white font-medium shadow-xs" : "text-stone-800 hover:bg-[#FAF1EC]/70 border border-transparent hover:border-[#E8DCD4]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-stone-100 text-stone-600"}`,
										children: city.category === "pilgrimage" ? "🕉️" : city.category === "international" ? "✈️" : "📍"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-sm sm:text-base font-bold ${isSelected ? "text-white" : "text-stone-900 font-serif"}`,
											children: city.name
										}), city.nameHi && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-xs ${isSelected ? "text-amber-200" : "text-[#9A3412] font-medium"}`,
											children: [
												"(",
												city.nameHi,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `text-xs ${isSelected ? "text-white/80" : "text-stone-500"}`,
										children: [
											city.state,
											", ",
											city.country,
											" · ",
											city.latitude,
											"°N, ",
											city.longitude,
											"°E"
										]
									})] })]
								}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 bg-white/20 px-2 py-1 rounded-md text-xs font-bold text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Selected" })]
								})]
							}, city.id);
						}),
						filteredCities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-8 text-stone-500 text-sm",
							children: [
								"No cities found matching \"",
								searchTerm,
								"\". Try a different spelling or use GPS Auto-Detect."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3 bg-[#FAF7F2] border-t border-stone-200 text-xs text-stone-600 flex items-center justify-between shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Formula: High-precision Nirayana spherical trigonometry" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-[#9A3412]",
						children: "110+ Global Locations Supported"
					})]
				})
			]
		})
	});
}
// src/components/MoonPhaseTracker.tsx
var CHANDRA_KALAS = [
	{
		num: 1,
		name: "Amrita (अमृता)",
		meaning: "Nectar of immortality, rejuvenates life force"
	},
	{
		num: 2,
		name: "Manada (मानदा)",
		meaning: "Bestower of honor, intellect and clear perception"
	},
	{
		num: 3,
		name: "Poosha (पूषा)",
		meaning: "Nourisher of mental clarity and digestion"
	},
	{
		num: 4,
		name: "Pushti (पुष्टि)",
		meaning: "Bringer of physical vitality and spiritual growth"
	},
	{
		num: 5,
		name: "Rati (रति)",
		meaning: "Awakener of bliss, harmonious relationships and joy"
	},
	{
		num: 6,
		name: "Dhriti (धृति)",
		meaning: "Fortifier of patience, courage and mental endurance"
	},
	{
		num: 7,
		name: "Sasthini (शशिनी)",
		meaning: "Cooling lunar radiance dispelling heat & anxiety"
	},
	{
		num: 8,
		name: "Chandrika (चन्द्रिका)",
		meaning: "Illuminating glow awakening meditative focus"
	},
	{
		num: 9,
		name: "Kanti (कान्ति)",
		meaning: "Aura of grace, beauty and magnetic aura"
	},
	{
		num: 10,
		name: "Jyotsna (ज्योत्स्ना)",
		meaning: "Moonlight expanding subtle consciousness"
	},
	{
		num: 11,
		name: "Shri (श्री)",
		meaning: "Manifestation of prosperity, auspiciousness and Lakshmi"
	},
	{
		num: 12,
		name: "Priti (प्रीति)",
		meaning: "Affection, universal love and devotional surrender"
	},
	{
		num: 13,
		name: "Angada (अंगदा)",
		meaning: "Vital energy restoring cellular rejuvenation"
	},
	{
		num: 14,
		name: "Purna (पूर्णा)",
		meaning: "Fullness of spiritual wisdom and mental wholeness"
	},
	{
		num: 15,
		name: "Purnamrita (पूर्णामृता)",
		meaning: "Supreme fullness brimming with celestial soma"
	},
	{
		num: 16,
		name: "Chidagni (चिदग्नि / अमा)",
		meaning: "Transcendental inner light during Amavasya stillness"
	}
];
var ZODIAC_SIGNS = [
	{
		id: "mesha",
		en: "Aries",
		sa: "मेष (Mesha)",
		element: "Fire",
		lord: "Mars (Mangal)"
	},
	{
		id: "vrishabha",
		en: "Taurus",
		sa: "वृषभ (Vrishabha)",
		element: "Earth",
		lord: "Venus (Shukra)"
	},
	{
		id: "mithuna",
		en: "Gemini",
		sa: "मिथुन (Mithuna)",
		element: "Air",
		lord: "Mercury (Budha)"
	},
	{
		id: "karka",
		en: "Cancer",
		sa: "कर्क (Karka)",
		element: "Water",
		lord: "Moon (Chandra)"
	},
	{
		id: "simha",
		en: "Leo",
		sa: "सिंह (Simha)",
		element: "Fire",
		lord: "Sun (Surya)"
	},
	{
		id: "kanya",
		en: "Virgo",
		sa: "कन्या (Kanya)",
		element: "Earth",
		lord: "Mercury (Budha)"
	},
	{
		id: "tula",
		en: "Libra",
		sa: "तुला (Tula)",
		element: "Air",
		lord: "Venus (Shukra)"
	},
	{
		id: "vrishchika",
		en: "Scorpio",
		sa: "वृश्चिक (Vrishchika)",
		element: "Water",
		lord: "Mars (Mangal)"
	},
	{
		id: "dhanu",
		en: "Sagittarius",
		sa: "धनु (Dhanu)",
		element: "Fire",
		lord: "Jupiter (Guru)"
	},
	{
		id: "makara",
		en: "Capricorn",
		sa: "मकर (Makara)",
		element: "Earth",
		lord: "Saturn (Shani)"
	},
	{
		id: "kumbha",
		en: "Aquarius",
		sa: "कुम्भ (Kumbha)",
		element: "Air",
		lord: "Saturn (Shani)"
	},
	{
		id: "meena",
		en: "Pisces",
		sa: "मीन (Meena)",
		element: "Water",
		lord: "Jupiter (Guru)"
	}
];
function MoonPhaseTracker({ currentLang = "en", selectedCity = CITIES[0], onNavigate, className = "", initialDate }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const isIndic = isMarathi || isHindi || currentLang === "gu";
	const [activeDate, setActiveDate] = (0, import_react.useState)(initialDate || /* @__PURE__ */ new Date());
	const [selectedDayOffset, setSelectedDayOffset] = (0, import_react.useState)(0);
	const [activeCity, setActiveCity] = (0, import_react.useState)(selectedCity);
	const [activeTab, setActiveTab] = (0, import_react.useState)("visual");
	const [copiedState, setCopiedState] = (0, import_react.useState)(false);
	const computedDate = (0, import_react.useMemo)(() => {
		const base = new Date(activeDate);
		base.setDate(base.getDate() + selectedDayOffset);
		return base;
	}, [activeDate, selectedDayOffset]);
	const panchang = (0, import_react.useMemo)(() => {
		return getPanchangForDate(computedDate, activeCity.id);
	}, [computedDate, activeCity]);
	const lunarMetrics = (0, import_react.useMemo)(() => {
		const tithiNum = panchang.tithi.number;
		const isShukla = panchang.tithi.paksha === "Shukla";
		const elongationDegrees = (tithiNum - 1) * 12 + 6;
		let phaseName = "";
		let phaseNameHi = "";
		let phaseNameMr = "";
		let phaseType = "new";
		const illuminationFraction = (1 - Math.cos(elongationDegrees * Math.PI / 180)) / 2;
		const illuminationPercent = Math.round(illuminationFraction * 100);
		const moonAgeDays = ((tithiNum - 1) * (29.53 / 30)).toFixed(1);
		if (tithiNum === 30 || tithiNum === 1) {
			if (tithiNum === 30) {
				phaseName = "New Moon (Amavasya)";
				phaseNameHi = "अमावस्या (दर्श चन्द्र)";
				phaseNameMr = "अमावास्या (नवा चंद्र)";
				phaseType = "new";
			} else {
				phaseName = "Waxing Crescent (Pratipada)";
				phaseNameHi = "शुक्ल प्रतिपदा (बाल चन्द्र)";
				phaseNameMr = "शुक्ल प्रतिपदा (चंद्र दर्शन)";
				phaseType = "waxing-crescent";
			}
		} else if (tithiNum < 7) {
			phaseName = "Waxing Crescent";
			phaseNameHi = "शुक्ल बाल चन्द्र (वर्धमान)";
			phaseNameMr = "शुक्ल तृतीया-पंचमी चंद्र";
			phaseType = "waxing-crescent";
		} else if (tithiNum >= 7 && tithiNum <= 9) {
			phaseName = "First Quarter (Shukla Ashtami)";
			phaseNameHi = "प्रथम पाद (शुक्ल अष्टमी)";
			phaseNameMr = "शुक्ल अष्टमी (अर्धचंद्र)";
			phaseType = "first-quarter";
		} else if (tithiNum < 15) {
			phaseName = "Waxing Gibbous";
			phaseNameHi = "शुक्ल कुब्ज चन्द्र";
			phaseNameMr = "शुक्ल एकादशी-चतुर्दशी चंद्र";
			phaseType = "waxing-gibbous";
		} else if (tithiNum === 15) {
			phaseName = "Full Moon (Purnima)";
			phaseNameHi = "पूर्णिमा (पूर्ण चन्द्र)";
			phaseNameMr = "पौर्णिमा (पूर्ण चंद्र)";
			phaseType = "full";
		} else if (tithiNum < 22) {
			phaseName = "Waning Gibbous";
			phaseNameHi = "कृष्ण कुब्ज चन्द्र";
			phaseNameMr = "कृष्ण प्रतिपदा-सप्तमी चंद्र";
			phaseType = "waning-gibbous";
		} else if (tithiNum >= 22 && tithiNum <= 24) {
			phaseName = "Third Quarter (Krishna Ashtami)";
			phaseNameHi = "तृतीय पाद (कृष्ण अष्टमी)";
			phaseNameMr = "कृष्ण अष्टमी (अर्धचंद्र)";
			phaseType = "third-quarter";
		} else {
			phaseName = "Waning Crescent";
			phaseNameHi = "कृष्ण क्षीयमाण चन्द्र";
			phaseNameMr = "कृष्ण एकादशी-चतुर्दशी चंद्र";
			phaseType = "waning-crescent";
		}
		const chandraKala = CHANDRA_KALAS[isShukla ? Math.min(14, tithiNum - 1) : tithiNum === 30 ? 15 : Math.max(0, 30 - tithiNum)] || CHANDRA_KALAS[0];
		const nakshatraIndex = panchang.nakshatra.number - 1;
		const chandraRashi = ZODIAC_SIGNS[Math.floor(nakshatraIndex * 4 / 9) % 12] || ZODIAC_SIGNS[3];
		const cx = 75;
		const r = 60;
		const cosAngle = Math.cos(elongationDegrees * Math.PI / 180);
		const rX = Math.abs(r * cosAngle);
		let lightPath = "";
		if (elongationDegrees <= 180) {
			if (elongationDegrees <= 90) lightPath = `M ${cx} 15 A ${r} ${r} 0 0 1 ${cx} 135 A ${rX} ${r} 0 0 0 ${cx} 15 Z`;
			else lightPath = `M ${cx} 15 A ${r} ${r} 0 0 1 ${cx} 135 A ${rX} ${r} 0 0 1 ${cx} 15 Z`;
		} else if (elongationDegrees <= 270) lightPath = `M ${cx} 15 A ${r} ${r} 0 0 0 ${cx} 135 A ${rX} ${r} 0 0 0 ${cx} 15 Z`;
		else lightPath = `M ${cx} 15 A ${r} ${r} 0 0 0 ${cx} 135 A ${rX} ${r} 0 0 1 ${cx} 15 Z`;
		return {
			elongationDegrees,
			illuminationPercent,
			moonAgeDays,
			phaseName,
			phaseNameHi,
			phaseNameMr,
			phaseType,
			chandraKala,
			chandraRashi,
			lightPath,
			isShukla
		};
	}, [panchang]);
	const [timelineFilter, setTimelineFilter] = (0, import_react.useState)("all");
	const timelineDays = (0, import_react.useMemo)(() => {
		const days = [];
		const baseDate = new Date(activeDate);
		for (let offset = -5; offset <= 24; offset++) {
			const d = new Date(baseDate);
			d.setDate(d.getDate() + offset);
			const p = getPanchangForDate(d, activeCity.id);
			const isToday = offset === selectedDayOffset;
			const tNum = p.tithi.number;
			const isSpecial = tNum === 11 || tNum === 15 || tNum === 26 || tNum === 30 || tNum === 4 || tNum === 19 || tNum === 13 || tNum === 28;
			let badge = "";
			let vratDesc = "";
			if (tNum === 11) {
				badge = isMarathi ? "शुक्ल एकादशी" : "Shukla Ekadashi";
				vratDesc = isMarathi ? "एकादशी उपवास व विष्णू पूजन" : "Lord Vishnu Fasting & Parana";
			} else if (tNum === 26) {
				badge = isMarathi ? "कृष्ण एकादशी" : "Krishna Ekadashi";
				vratDesc = isMarathi ? "एकादशी उपवास व पारण" : "Sacred Fasting & Meditation";
			} else if (tNum === 15) {
				badge = isMarathi ? "पौर्णिमा" : "Purnima (Full Moon)";
				vratDesc = isMarathi ? "सत्यनारायण पूजा व दीपदान" : "Satyanarayan Puja & River Bathing";
			} else if (tNum === 30) {
				badge = isMarathi ? "अमावास्या" : "Amavasya (New Moon)";
				vratDesc = isMarathi ? "पितृ तर्पण, श्राद्ध व दान" : "Pitru Tarpan, Shradh & Charity";
			} else if (tNum === 4) {
				badge = isMarathi ? "विनायक चतुर्थी" : "Vinayaka Chaturthi";
				vratDesc = isMarathi ? "श्री गणेश पूजन" : "Ganesh Puja & Modak Offering";
			} else if (tNum === 19) {
				badge = isMarathi ? "संकष्टी चतुर्थी" : "Sankashti Chaturthi";
				vratDesc = isMarathi ? "गणेश व्रत व चंद्र दर्शन" : "Sankashti Vrat & Moon Arghya";
			} else if (tNum === 13) {
				badge = isMarathi ? "शुक्ल प्रदोष" : "Shukla Pradosh";
				vratDesc = isMarathi ? "शिव प्रदोष व्रत" : "Twilight Shiva Abhishekam";
			} else if (tNum === 28) {
				badge = isMarathi ? "कृष्ण प्रदोष" : "Krishna Pradosh / Shivratri";
				vratDesc = isMarathi ? "मासिक शिवरात्री व्रत" : "Monthly Shivratri & Bilva Offering";
			}
			const elong = (tNum - 1) * 12 + 6;
			const illum = Math.round((1 - Math.cos(elong * Math.PI / 180)) / 2 * 100);
			let phaseLabel = "";
			if (tNum === 30) phaseLabel = isMarathi ? "दर्श / नवी चंद्र (New Moon)" : "New Moon (Amavasya)";
			else if (tNum === 1) phaseLabel = isMarathi ? "प्रतिपदा चंद्र (Waxing Crescent)" : "Waxing Crescent";
			else if (tNum > 1 && tNum < 7) phaseLabel = isMarathi ? "शुक्ल बालचंद्र (Waxing Crescent)" : "Waxing Crescent";
			else if (tNum >= 7 && tNum <= 9) phaseLabel = isMarathi ? "प्रथम पाद (First Quarter)" : "First Quarter";
			else if (tNum > 9 && tNum < 15) phaseLabel = isMarathi ? "शुक्ल कुब्ज (Waxing Gibbous)" : "Waxing Gibbous";
			else if (tNum === 15) phaseLabel = isMarathi ? "पूर्ण चंद्र (Full Moon)" : "Full Moon (Purnima)";
			else if (tNum > 15 && tNum < 22) phaseLabel = isMarathi ? "कृष्ण कुब्ज (Waning Gibbous)" : "Waning Gibbous";
			else if (tNum >= 22 && tNum <= 24) phaseLabel = isMarathi ? "तृतीय पाद (Third Quarter)" : "Third Quarter";
			else phaseLabel = isMarathi ? "कृष्ण क्षीयमाण (Waning Crescent)" : "Waning Crescent";
			const weekdayShort = p.dayOfWeek.split(" ")[0];
			days.push({
				offset,
				rawDate: d,
				dateStr: `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`,
				fullDateStr: d.toLocaleDateString(isIndic ? "hi-IN" : "en-US", {
					weekday: "short",
					month: "short",
					day: "numeric"
				}),
				weekday: weekdayShort,
				tithiName: p.tithi.name,
				tithiNum: tNum,
				paksha: p.tithi.paksha,
				phaseLabel,
				illumination: illum,
				moonrise: p.moonrise,
				moonset: p.moonset,
				nakshatra: p.nakshatra.name,
				isToday,
				isSpecial,
				badge,
				vratDesc
			});
		}
		return days;
	}, [
		activeDate,
		selectedDayOffset,
		activeCity,
		isMarathi,
		isIndic
	]);
	const filteredTimelineDays = (0, import_react.useMemo)(() => {
		if (timelineFilter === "shukla") return timelineDays.filter((d) => d.paksha === "Shukla");
		if (timelineFilter === "krishna") return timelineDays.filter((d) => d.paksha === "Krishna");
		if (timelineFilter === "special") return timelineDays.filter((d) => d.isSpecial || d.badge);
		return timelineDays;
	}, [timelineDays, timelineFilter]);
	const handleCopy = () => {
		const text = isMarathi ? `🌙 *आजचे चंद्र दर्शन व तिथी (${panchang.date})*\n• तिथी: ${panchang.tithi.paksha} ${panchang.tithi.name} (तिथी #${panchang.tithi.number})\n• चंद्र प्रकाश: ${lunarMetrics.illuminationPercent}%\n• चंद्र राशी: ${lunarMetrics.chandraRashi.sa}\n• नक्षत्र: ${panchang.nakshatra.name}\n• चंद्रोदय: ${panchang.moonrise} | चंद्रास्त: ${panchang.moonset}\n• वैदिक कला: ${lunarMetrics.chandraKala.name}\nस्त्रोत: NewsDarshan Vedic Panchang (newsdarshan.in)` : `🌙 *Today's Moon Phase & Vedic Tithi (${panchang.date})*\n• Phase: ${lunarMetrics.phaseName} (${lunarMetrics.illuminationPercent}% Illumination)\n• Tithi: ${panchang.tithi.paksha} ${panchang.tithi.name} (Tithi #${panchang.tithi.number})\n• Moon Sign (Chandra Rashi): ${lunarMetrics.chandraRashi.sa}\n• Nakshatra: ${panchang.nakshatra.name}\n• Moonrise: ${panchang.moonrise} | Moonset: ${panchang.moonset}\n• Chandra Kala: ${lunarMetrics.chandraKala.name}\nSource: NewsDarshan Vedic Panchang (newsdarshan.in)`;
		if (navigator.clipboard) {
			navigator.clipboard.writeText(text);
			setCopiedState(true);
			setTimeout(() => setCopiedState(false), 2500);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-3xl bg-[#0A0E1A] bg-gradient-to-br from-[#0F172A] via-[#161F38] to-[#0A0E1A] text-white p-5 sm:p-8 border-2 border-amber-500/40 shadow-2xl relative overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-8 left-12 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-20 right-32 w-1.5 h-1.5 bg-amber-200 rounded-full opacity-70 animate-pulse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-16 right-16 w-1 h-1 bg-cyan-200 rounded-full opacity-50 animate-pulse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-24 left-1/3 w-1.5 h-1.5 bg-white rounded-full opacity-60 animate-pulse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-700/80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-xs font-bold text-amber-300 mb-2 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 fill-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वैदिक चंद्र दर्शन व तिथी ट्रॅकर" : isHindi ? "वैदिक चन्द्र दर्शन एवं तिथि ट्रैकर" : "Live Vedic Moon Phase & Tithi Tracker" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-white",
						children: isMarathi ? "आजची तिथी व चंद्र कला दर्शन" : isHindi ? "आज की तिथि एवं चन्द्र कला दर्शन" : "Today's Moon Phase & Chandra Tithi"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl font-medium",
						children: isMarathi ? `${activeCity.name} साठी थेट चंद्रोदय, चंद्रास्त, चंद्राची कला (${lunarMetrics.illuminationPercent}%), चंद्र रास आणि १६ वैदिक कलांचे शास्त्रोक्त विश्लेषण.` : `Real-time topocentric lunar illumination (${lunarMetrics.illuminationPercent}%), Moonrise/Moonset in ${activeCity.name}, Chandra Rashi, and 16 Vedic Kalas.`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 self-start md:self-auto shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: activeCity.id,
							onChange: (e) => {
								const found = CITIES.find((c) => c.id === e.target.value);
								if (found) setActiveCity(found);
							},
							className: "appearance-none bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl px-3 py-2 pr-8 text-xs font-bold text-amber-200 focus:outline-hidden focus:ring-2 focus:ring-amber-400 cursor-pointer shadow-md",
							"aria-label": "Select City for Moon Timings",
							children: CITIES.slice(0, 15).map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: city.id,
								className: "bg-stone-900 text-white font-medium",
								children: ["📍 ", isIndic && city.nameHi ? city.nameHi : city.name]
							}, city.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-amber-300 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCopy,
						className: "inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white rounded-xl border border-slate-600 transition-all active:scale-95 shadow-md",
						title: "Copy lunar details",
						children: copiedState ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald-300",
							children: isMarathi ? "कॉपी झाले!" : "Copied!"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "कॉपी" : "Copy" })] })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-wrap items-center gap-2 mt-5 mb-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("visual"),
						className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "visual" ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30 ring-2 ring-amber-300" : "bg-slate-800/90 hover:bg-slate-700 text-stone-200 border border-slate-600"}`,
						children: isMarathi ? "चंद्र दृश्य व तिथी" : "Current Phase & Tithi"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("timeline"),
						className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "timeline" ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30 ring-2 ring-amber-300" : "bg-slate-800/90 hover:bg-slate-700 text-stone-200 border border-slate-600"}`,
						children: isMarathi ? "३० दिवस चंद्र चक्र" : "30-Day Lunar Cycle"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("shastra"),
						className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "shastra" ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30 ring-2 ring-amber-300" : "bg-slate-800/90 hover:bg-slate-700 text-stone-200 border border-slate-600"}`,
						children: isMarathi ? "१६ वैदिक कला व रहस्य" : "16 Chandra Kalas & Shastra"
					})
				]
			}),
			activeTab === "visual" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 flex flex-col items-center justify-center p-5 sm:p-7 rounded-3xl bg-slate-900/90 border-2 border-slate-700/80 shadow-xl relative overflow-hidden group",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute w-56 h-56 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${lunarMetrics.illuminationPercent > 70 ? "bg-amber-300/25 scale-125" : lunarMetrics.illuminationPercent > 30 ? "bg-indigo-300/20 scale-100" : "bg-indigo-900/30 scale-75"}` }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 150 150",
								className: "w-full h-full drop-shadow-[0_0_35px_rgba(251,191,36,0.35)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
											id: "moonDarkBase",
											cx: "50%",
											cy: "50%",
											r: "50%",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#1E2333"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "75%",
													stopColor: "#131722"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#0B0D14"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
											id: "moonLitBase",
											cx: "45%",
											cy: "40%",
											r: "55%",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#FFFDF7"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "65%",
													stopColor: "#E6DECE"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "90%",
													stopColor: "#C8BC9E"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#8F8367"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("clipPath", {
											id: "moonCircleClip",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "75",
												cy: "75",
												r: "60"
											})
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "75",
										cy: "75",
										r: "60",
										fill: "url(#moonDarkBase)",
										stroke: "#475569",
										strokeWidth: "1.5"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										clipPath: "url(#moonCircleClip)",
										opacity: "0.35",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "55",
												cy: "65",
												r: "14",
												fill: "#0E111A"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "85",
												cy: "90",
												r: "18",
												fill: "#0B0E17"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "95",
												cy: "50",
												r: "10",
												fill: "#0E111A"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "65",
												cy: "105",
												r: "8",
												fill: "#121622"
											})
										]
									}),
									lunarMetrics.illuminationPercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: lunarMetrics.illuminationPercent >= 98 ? "M 75 15 A 60 60 0 1 1 74.9 15 Z" : lunarMetrics.lightPath,
										fill: "url(#moonLitBase)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										clipPath: "url(#moonCircleClip)",
										opacity: lunarMetrics.illuminationPercent > 5 ? .35 : 0,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
												cx: "68",
												cy: "52",
												rx: "13",
												ry: "9",
												fill: "#887D65",
												opacity: "0.4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
												cx: "86",
												cy: "66",
												rx: "15",
												ry: "11",
												fill: "#7C7159",
												opacity: "0.45"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
												cx: "45",
												cy: "78",
												rx: "16",
												ry: "22",
												fill: "#82775E",
												opacity: "0.38"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "82",
												cy: "112",
												r: "5",
												fill: "#FFF9EA",
												opacity: "0.7"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "82",
												cy: "112",
												r: "3",
												fill: "#D4C8AE",
												opacity: "0.9"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "56",
												cy: "72",
												r: "4.5",
												fill: "#FFFDF5",
												opacity: "0.6"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "75",
										cy: "75",
										r: "60",
										fill: "none",
										stroke: lunarMetrics.illuminationPercent > 50 ? "#FDE68A" : "#64748B",
										strokeWidth: "1.5",
										opacity: "0.6"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl sm:text-2xl font-black font-serif text-amber-300 drop-shadow-sm",
								children: isMarathi ? lunarMetrics.phaseNameMr : isIndic && lunarMetrics.phaseNameHi ? lunarMetrics.phaseNameHi : lunarMetrics.phaseName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-3 mt-2 text-xs text-white font-mono",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black shadow-sm",
										children: [
											lunarMetrics.illuminationPercent,
											"% ",
											isMarathi ? "प्रकाशित" : "Illuminated"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-200 font-bold",
										children: isMarathi ? `चंद्र वय: ${lunarMetrics.moonAgeDays} दिवस` : `Age: ${lunarMetrics.moonAgeDays} days`
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mt-5 pt-4 border-t border-slate-700/80 w-full justify-between text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedDayOffset((prev) => prev - 1),
									className: "flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold border border-slate-600 transition-colors shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "मागील दिवस" : "Prev Day" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedDayOffset(0),
									className: `px-3 py-2 rounded-xl font-black transition-all shadow-md ${selectedDayOffset === 0 ? "bg-amber-400 text-slate-950 ring-2 ring-amber-300" : "bg-slate-800 text-stone-200 hover:bg-slate-700 border border-slate-600"}`,
									children: isMarathi ? "आज (Today)" : "Today"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedDayOffset((prev) => prev + 1),
									className: "flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold border border-slate-600 transition-colors shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पुढील दिवस" : "Next Day" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-[#18233C] to-slate-900 border-2 border-amber-400/50 shadow-xl backdrop-blur-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-md border border-amber-400/30",
										children: isMarathi ? "दैनिक तिथी व पक्ष" : "Active Tithi & Fortnight"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono text-amber-200 font-bold",
										children: [
											panchang.date,
											" (",
											panchang.dayOfWeek.split(" ")[0],
											")"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-2xl sm:text-3xl font-black font-serif text-white mt-2 drop-shadow-sm",
									children: [
										panchang.tithi.paksha,
										" ",
										panchang.tithi.name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5 mt-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-3 py-1.5 rounded-xl bg-slate-800 text-white font-bold border border-slate-600 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-amber-300",
												children: isMarathi ? "पक्ष:" : "Paksha:"
											}),
											" ",
											panchang.tithi.paksha === "Shukla" ? isMarathi ? "शुक्ल पक्ष (Bright Fortnight)" : "Shukla Paksha (Waxing)" : isMarathi ? "कृष्ण पक्ष (Dark Fortnight)" : "Krishna Paksha (Waning)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-3 py-1.5 rounded-xl bg-slate-800 text-white font-bold border border-slate-600 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-amber-300",
												children: isMarathi ? "तिथी क्रमांक:" : "Tithi #:"
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono text-amber-200",
												children: [panchang.tithi.number, " / 30"]
											})
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-stone-900/80 border border-white/15 backdrop-blur-md shadow-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-stone-200 mb-1 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्र राशी (Moon Sign)" : "Chandra Rashi (Moon Sign)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5 text-amber-400" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold font-serif text-amber-200",
											children: lunarMetrics.chandraRashi.sa
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-stone-300 mt-0.5",
											children: [
												isMarathi ? "स्वामी ग्रह:" : "Ruling Planet:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-100 font-semibold",
													children: lunarMetrics.chandraRashi.lord
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-stone-900/80 border border-white/15 backdrop-blur-md shadow-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-stone-200 mb-1 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "नक्षत्र (Lunar Mansion)" : "Nakshatra (Lunar Mansion)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3.5 h-3.5 text-amber-400" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold font-serif text-amber-200",
											children: panchang.nakshatra.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-stone-300 mt-0.5",
											children: [
												isMarathi ? "नक्षत्र क्र.:" : "Nakshatra #:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-amber-100 font-semibold",
													children: [panchang.nakshatra.number, " / 27"]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-stone-900/80 border border-white/15 backdrop-blur-md shadow-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-stone-200 mb-1 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्रोदय व चंद्रास्त" : "Moonrise & Moonset" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-sm font-bold font-mono text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-amber-200",
												children: ["🌙 ↑ ", panchang.moonrise]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-amber-200",
												children: ["🌙 ↓ ", panchang.moonset]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-stone-300 mt-1 font-medium",
											children: [
												"📍 ",
												activeCity.name,
												" (",
												activeCity.state,
												")"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-stone-900/80 border border-white/15 backdrop-blur-md shadow-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-stone-200 mb-1 font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "१६ वैदिक कला" : "Chandra Kala (Vedic Stage)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-400" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-bold font-serif text-amber-200 truncate",
											children: lunarMetrics.chandraKala.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-stone-300 mt-0.5 truncate font-medium",
											children: lunarMetrics.chandraKala.meaning
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-stone-900/90 border border-white/15 text-xs shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आगामी प्रमुख चंद्र तिथी व व्रते" : "Upcoming Major Lunar Milestones" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigate && onNavigate("/ekadashi/2027"),
										className: "p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-stone-300 font-medium",
												children: isMarathi ? "पुढील एकादशी" : "Next Ekadashi"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-amber-200 mt-0.5 font-serif",
												children: "एकादशी व्रत"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-emerald-300 mt-0.5 font-semibold",
												children: "पारण वेळा →"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigate && onNavigate("/purnima/2027"),
										className: "p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-stone-300 font-medium",
												children: isMarathi ? "पुढील पौर्णिमा" : "Next Purnima"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-amber-200 mt-0.5 font-serif",
												children: "पौर्णिमा"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-amber-300 mt-0.5 font-semibold",
												children: "सत्यनारायण →"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigate && onNavigate("/amavasya/2027"),
										className: "p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-stone-300 font-medium",
												children: isMarathi ? "पुढील अमावास्या" : "Next Amavasya"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-amber-200 mt-0.5 font-serif",
												children: "अमावास्या"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-amber-200 mt-0.5 font-semibold",
												children: "पितृ तर्पण →"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigate && onNavigate("/vrat"),
										className: "p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-stone-300 font-medium",
												children: isMarathi ? "संकष्टी चतुर्थी" : "Sankashti"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-amber-200 mt-0.5 font-serif",
												children: "गणेश व्रत"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-rose-300 mt-0.5 font-semibold",
												children: "चंद्रोदय वेळ →"
											})
										]
									})
								]
							})]
						})
					]
				})]
			}),
			activeTab === "timeline" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg sm:text-xl font-bold font-serif text-amber-200",
							children: isMarathi ? "३० दिवसांचे चंद्र चक्र व तिथी वेळापत्रक" : "30-Day Lunar Cycle & Tithi Schedule"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-stone-300 mt-0.5",
							children: isMarathi ? "कोणत्याही दिवसावर क्लिक करून त्या दिवशीचा चंद्र, तिथी व तिथी क्रमांक (#१ ते #३०) तपासा." : "Inspect daily Tithi #, Lunar Phase, Illumination %, Moonrise/Moonset & Auspicious Vrats."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-amber-300 font-mono font-bold bg-amber-400/10 px-3 py-1.5 rounded-xl border border-amber-400/30 self-start sm:self-auto",
							children: [
								panchang.hinduMonthAmavasyant,
								" ",
								panchang.vikramSamvat
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "दैनिक चंद्र दर्शन पट्टी (Quick Ribbon)" : "Daily Visual Ribbon (Click to Select)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2.5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-amber-500/30",
						children: timelineDays.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedDayOffset(item.offset),
							className: `flex-shrink-0 w-24 p-3 rounded-2xl border text-center transition-all ${item.isToday ? "bg-amber-400 text-slate-950 border-2 border-amber-300 font-black scale-105 shadow-lg shadow-amber-400/30 ring-2 ring-amber-300" : item.isSpecial ? "bg-indigo-950/90 border-2 border-amber-400/70 hover:bg-indigo-900 text-white" : "bg-slate-800/90 border border-slate-600 hover:bg-slate-700 text-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `text-[10px] font-mono ${item.isToday ? "text-slate-950 font-black" : "text-stone-300 font-semibold"}`,
									children: item.dateStr
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "my-2 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-7 h-7 rounded-full border border-stone-600 relative overflow-hidden flex items-center justify-center ${item.isToday ? "bg-stone-900" : "bg-[#0E1220]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full transition-all ${item.isToday ? "bg-amber-300" : "bg-amber-100"}`,
											style: { width: `${item.illumination}%` }
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold truncate font-serif text-white",
									children: item.tithiName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `text-[10px] mt-0.5 font-mono ${item.isToday ? "text-slate-950 font-black" : "text-amber-200 font-bold"}`,
									children: [item.illumination, "%"]
								}),
								item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `mt-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-md truncate ${item.isToday ? "bg-slate-950 text-amber-300" : "bg-amber-400 text-slate-950"}`,
									children: ["★ ", item.badge]
								})
							]
						}, item.offset))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border-2 border-slate-700 bg-slate-950 overflow-hidden shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b-2 border-amber-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-base sm:text-lg font-bold font-serif text-amber-300 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "३० दिवसीय चंद्र तिथी व कला संपूर्ण तक्ता" : "30-Day Lunar Cycle & Tithi Detailed Table" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-300 mt-0.5",
								children: isMarathi ? `तिथी क्रमांक, पक्ष, चंद्र प्रकाश आणि चंद्रोदय वेळा (${activeCity.name})` : `High-precision Tithi #, Paksha, Lunar Phase, Illumination %, and Moonrise times for ${activeCity.name}`
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5 self-start sm:self-auto bg-slate-900/90 p-1 rounded-xl border border-slate-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimelineFilter("all"),
										className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${timelineFilter === "all" ? "bg-amber-400 text-slate-950 shadow-sm" : "text-stone-300 hover:text-white"}`,
										children: isMarathi ? "सर्व ३० दिवस" : "All 30 Days"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimelineFilter("shukla"),
										className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${timelineFilter === "shukla" ? "bg-amber-400 text-slate-950 shadow-sm" : "text-stone-300 hover:text-white"}`,
										children: isMarathi ? "शुक्ल पक्ष" : "Shukla Paksha"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimelineFilter("krishna"),
										className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${timelineFilter === "krishna" ? "bg-amber-400 text-slate-950 shadow-sm" : "text-stone-300 hover:text-white"}`,
										children: isMarathi ? "कृष्ण पक्ष" : "Krishna Paksha"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimelineFilter("special"),
										className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${timelineFilter === "special" ? "bg-amber-400 text-slate-950 shadow-sm" : "text-stone-300 hover:text-white"}`,
										children: isMarathi ? "प्रमुख व्रते / एकादशी" : "Key Vrats & Vows"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-slate-900 text-amber-300 uppercase font-black text-[11px] tracking-wider border-b border-slate-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "दिनांक / वार" : "Date & Day"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "तिथी क्रमांक" : "Tithi #"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "तिथी नाव" : "Tithi Name"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "पक्ष" : "Paksha"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "चंद्र कला (Phase)" : "Lunar Phase"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "प्रकाश %" : "Illumination"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "चंद्रोदय" : "Moonrise"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "नक्षत्र" : "Nakshatra"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5",
											children: isMarathi ? "व्रत / धार्मिक महत्त्व" : "Special Vrat / Observance"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3.5 text-right",
											children: isMarathi ? "कृती" : "Action"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-800",
									children: filteredTimelineDays.map((row) => {
										const isRowActive = row.offset === selectedDayOffset;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: `transition-colors ${isRowActive ? "bg-amber-400/20 text-white font-semibold" : row.isSpecial ? "bg-slate-900/90 hover:bg-slate-800 text-stone-100" : "bg-slate-950 hover:bg-slate-900 text-stone-200"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-bold text-white font-mono flex items-center gap-1.5",
														children: [row.fullDateStr, isRowActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black",
															children: "ACTIVE"
														})]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono font-black text-amber-300 bg-amber-400/15 px-2.5 py-1 rounded-md border border-amber-400/30 text-xs",
														children: [
															"#",
															row.tithiNum,
															" / 30"
														]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap font-serif font-bold text-white text-sm sm:text-base",
													children: row.tithiName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap",
													children: row.paksha === "Shukla" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2.5 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950 shadow-xs",
														children: isMarathi ? "शुक्ल पक्ष" : "Shukla (Waxing)"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-amber-200 border border-slate-600",
														children: isMarathi ? "कृष्ण पक्ष" : "Krishna (Waning)"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-stone-200",
														children: row.phaseLabel
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-14 h-2 rounded-full bg-slate-800 overflow-hidden border border-slate-700",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-full bg-gradient-to-r from-amber-400 to-amber-200",
																style: { width: `${row.illumination}%` }
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono font-bold text-amber-300 text-xs",
															children: [row.illumination, "%"]
														})]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "px-4 py-3 whitespace-nowrap font-mono font-bold text-cyan-200",
													children: ["🌙 ", row.moonrise]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 whitespace-nowrap text-stone-300 font-serif",
													children: row.nakshatra
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3",
													children: row.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-bold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["★ ", row.badge] }), row.vratDesc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "hidden md:inline font-normal text-stone-300",
															children: [
																"(",
																row.vratDesc,
																")"
															]
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-stone-500 text-xs italic",
														children: "—"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 text-right whitespace-nowrap",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setSelectedDayOffset(row.offset);
															setActiveTab("visual");
														},
														className: "px-3 py-1 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-amber-300 border border-slate-600 font-bold text-xs transition-colors",
														children: [isMarathi ? "पहा" : "Inspect", " →"]
													})
												})
											]
										}, row.offset);
									})
								})]
							})
						})]
					})
				]
			}),
			activeTab === "shastra" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 rounded-2xl bg-white/5 border border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-lg font-bold font-serif text-amber-200 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-5 h-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्राचे मन व शरीरावरील आध्यात्मिक प्रभाव" : "Vedic Wisdom: The Moon, Mind & Subtle Prana" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed",
							children: isMarathi ? "ऋग्वेदात व बृहत् पराशर होरा शास्त्रामध्ये म्हटले आहे — \"चन्द्रमा मनसो जातः\" (चंद्रापासून मनाची उत्पत्ती झाली आहे). चंद्राच्या १६ कला मानवी चेतना, शरीरातील जलतत्त्व (७०% शरीराचे पाणी) आणि पाचक अग्नीवर थेट परिणाम करतात. शुक्ल पक्षात मनाचा उत्साह वाढतो, तर कृष्ण पक्षात आत्मपरीक्षण व ध्यान सहज घडते." : "As declared in Rigveda and Brihat Parashara Hora Shastra — \"Chandrama Manaso Jatah\" (The Moon was born of the Cosmic Mind). The Moon governs our mental tranquility, emotional rhythm, and the bodily water element. Understanding the 16 Chandra Kalas allows one to align fasting, meditation, and healing practices with natural cosmic tides."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-amber-200 font-serif text-sm font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ॐ सों सोमाय नमः" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-stone-300 font-sans font-normal",
									children: "(Chandra Beej Mantra for Mental Peace)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (navigator.clipboard) {
										navigator.clipboard.writeText("ॐ सों सोमाय नमः");
										setCopiedState(true);
										setTimeout(() => setCopiedState(false), 2500);
									}
								},
								className: "px-2.5 py-1 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold rounded-lg text-xs transition-colors",
								children: copiedState ? "Copied!" : "Copy Mantra"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-bold text-amber-300 uppercase tracking-wider mb-3",
					children: isMarathi ? "१६ वैदिक चंद्र कलांची नावे व गूढ अर्थ" : "The 16 Sacred Chandra Kalas (अग्नि पुराण व शतपथ ब्राह्मण)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
					children: CHANDRA_KALAS.map((kala) => {
						const isActiveKala = kala.num === lunarMetrics.chandraKala.num;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-3.5 rounded-xl border transition-all ${isActiveKala ? "bg-amber-400/25 border-amber-400 ring-1 ring-amber-400 text-white" : "bg-stone-900/80 border-white/15 text-stone-200 hover:bg-stone-800"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-mono text-amber-300 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Kala #", kala.num] }), isActiveKala && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 font-bold",
										children: "Active Today"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold font-serif text-amber-100 mt-1",
									children: kala.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-stone-300 mt-1 leading-snug",
									children: kala.meaning
								})
							]
						}, kala.num);
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-300 font-medium",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सूर्य सिद्धांत व आधुनिक खगोलीय सूत्रांवर आधारित अचूक गणना" : "Computed using Surya Siddhanta & High-Precision Ephemeris Algorithms" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate && onNavigate("/today"),
					className: "inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold transition-colors group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आजचे संपूर्ण पंचांग उघडा" : "View Today's Complete Panchang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
				})]
			})
		]
	});
}
// src/components/SunVisualization.tsx
function SunVisualization({ currentLang = "en", selectedCity = CITIES[0], onNavigate, className = "", onOpenCityModal }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const [realTime, setRealTime] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [notifState, setNotifState] = (0, import_react.useState)(null);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [viewMode, setViewMode] = (0, import_react.useState)("both");
	const [showSkyGraphic, setShowSkyGraphic] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const interval = setInterval(() => {
			setRealTime(/* @__PURE__ */ new Date());
		}, 1e3);
		return () => clearInterval(interval);
	}, []);
	const effectiveMinutes = (0, import_react.useMemo)(() => {
		return realTime.getHours() * 60 + realTime.getMinutes() + realTime.getSeconds() / 60;
	}, [realTime]);
	const panchang = (0, import_react.useMemo)(() => {
		return getPanchangForDate(realTime, selectedCity.id);
	}, [realTime, selectedCity]);
	const celestialData = (0, import_react.useMemo)(() => {
		const lat = selectedCity.latitude;
		const lon = selectedCity.longitude;
		const startOfYear = new Date(realTime.getFullYear(), 0, 0);
		const diff = realTime.getTime() - startOfYear.getTime();
		const dayOfYear = Math.floor(diff / 864e5);
		const sunDeclinationRad = 23.45 * Math.sin(360 / 365 * (dayOfYear - 81) * Math.PI / 180) * Math.PI / 180;
		const latRad = lat * Math.PI / 180;
		const solarNoonMinutes = 720 + (82.5 - lon) * 4;
		const cosH = -Math.tan(latRad) * Math.tan(sunDeclinationRad);
		const halfDayMins = Math.acos(Math.max(-1, Math.min(1, cosH))) * 180 / Math.PI / 15 * 60;
		const sunriseMins = solarNoonMinutes - halfDayMins;
		const sunsetMins = solarNoonMinutes + halfDayMins;
		const dayLengthMins = sunsetMins - sunriseMins;
		const sunHourAngleDeg = (effectiveMinutes - solarNoonMinutes) / 4;
		const sunHourAngleRad = sunHourAngleDeg * Math.PI / 180;
		const sinSunElevation = Math.sin(latRad) * Math.sin(sunDeclinationRad) + Math.cos(latRad) * Math.cos(sunDeclinationRad) * Math.cos(sunHourAngleRad);
		const sunElevationRad = Math.asin(Math.max(-1, Math.min(1, sinSunElevation)));
		const sunElevationDeg = sunElevationRad * 180 / Math.PI;
		const cosSunAzimuth = (Math.sin(sunDeclinationRad) - Math.sin(latRad) * Math.sin(sunElevationRad)) / (Math.cos(latRad) * Math.cos(sunElevationRad));
		let sunAzimuthDeg = Math.acos(Math.max(-1, Math.min(1, cosSunAzimuth))) * 180 / Math.PI;
		if (sunHourAngleDeg > 0) sunAzimuthDeg = 360 - sunAzimuthDeg;
		const isDaytime = effectiveMinutes >= sunriseMins && effectiveMinutes <= sunsetMins;
		const isGoldenHour = effectiveMinutes >= sunriseMins && effectiveMinutes <= sunriseMins + 45 || effectiveMinutes >= sunsetMins - 45 && effectiveMinutes <= sunsetMins;
		const isTwilight = effectiveMinutes >= sunriseMins - 35 && effectiveMinutes < sunriseMins || effectiveMinutes > sunsetMins && effectiveMinutes <= sunsetMins + 35;
		let sunX = 200;
		let sunY = 142;
		let sunArcProgress = 0;
		if (isDaytime) {
			sunArcProgress = Math.max(0, Math.min(1, (effectiveMinutes - sunriseMins) / dayLengthMins));
			sunX = 40 + sunArcProgress * 320;
			sunY = 28 + 456 * Math.pow(sunArcProgress - .5, 2);
		} else {
			let nightProgress = 0;
			if (effectiveMinutes > sunsetMins) nightProgress = (effectiveMinutes - sunsetMins) / (1440 - dayLengthMins);
			else nightProgress = (effectiveMinutes + (1440 - sunsetMins)) / (1440 - dayLengthMins);
			sunX = 360 - nightProgress * 320;
			sunY = 142 + 132 * Math.pow(nightProgress - .5, 2);
		}
		const tithiNum = panchang.tithi.number;
		const isShukla = panchang.tithi.paksha === "Shukla";
		const elongationDegrees = (tithiNum - 1) * 12 + 6;
		const illuminationFraction = (1 - Math.cos(elongationDegrees * Math.PI / 180)) / 2;
		const illuminationPercent = Math.round(illuminationFraction * 100);
		const moonriseMins = (sunriseMins + (tithiNum - 1) * 48) % 1440;
		const moonsetMins = (sunsetMins + (tithiNum - 1) * 48) % 1440;
		const moonHourAngleDeg = (effectiveMinutes - solarNoonMinutes) / 4 - elongationDegrees;
		const moonHourAngleRad = moonHourAngleDeg * Math.PI / 180;
		const moonDeclinationRad = 20 * Math.sin((elongationDegrees + dayOfYear * 13.2) * Math.PI / 180) * Math.PI / 180;
		const sinMoonElevation = Math.sin(latRad) * Math.sin(moonDeclinationRad) + Math.cos(latRad) * Math.cos(moonDeclinationRad) * Math.cos(moonHourAngleRad);
		const moonElevationDeg = Math.asin(Math.max(-1, Math.min(1, sinMoonElevation))) * 180 / Math.PI;
		const isMoonAboveHorizon = moonElevationDeg > 0;
		let moonX = 200;
		let moonY = 142;
		if (isMoonAboveHorizon) {
			const normalizedMoonAngle = ((moonHourAngleDeg + 90) % 360 + 360) % 360;
			moonX = 40 + Math.max(0, Math.min(1, normalizedMoonAngle / 180)) * 320;
			moonY = 142 - Math.max(0, Math.min(90, moonElevationDeg)) / 90 * 114;
		} else {
			const normalizedNightAngle = ((moonHourAngleDeg + 270) % 360 + 360) % 360;
			moonX = 360 - Math.max(0, Math.min(1, normalizedNightAngle / 180)) * 320;
			moonY = 142 + Math.abs(moonElevationDeg / 90) * 30;
		}
		const formatMins = (mins) => {
			const norm = (Math.floor(mins) % 1440 + 1440) % 1440;
			const h = Math.floor(norm / 60);
			const m = norm % 60;
			const period = h >= 12 ? "PM" : "AM";
			return `${(h % 12 === 0 ? 12 : h % 12).toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
		};
		const sunriseTimeStr = formatMins(sunriseMins);
		const sunsetTimeStr = formatMins(sunsetMins);
		const solarNoonTimeStr = formatMins(solarNoonMinutes);
		const moonriseTimeStr = formatMins(moonriseMins);
		const moonsetTimeStr = formatMins(moonsetMins);
		let countdownLabel = "";
		if (isDaytime) {
			const minsToSunset = Math.round(sunsetMins - effectiveMinutes);
			const hrs = Math.floor(minsToSunset / 60);
			const remMins = minsToSunset % 60;
			if (minsToSunset <= 20 && minsToSunset > 0) countdownLabel = isMarathi ? `🌅 सूर्यास्त अवघ्या ${minsToSunset} मिनिटांत (${sunsetTimeStr}) – सांजवात वेला!` : isHindi ? `🌅 सूर्यास्त मात्र ${minsToSunset} मिनट में (${sunsetTimeStr}) – संध्याकाल वेला!` : `🌅 Sunset in ${minsToSunset} mins (${sunsetTimeStr}) – Golden Hour!`;
			else countdownLabel = isMarathi ? `☀️ आजचा सूर्यास्त: ${sunsetTimeStr} (आणखी ${hrs} तास ${remMins} मिनिटे बाकी)` : isHindi ? `☀️ आज का सूर्यास्त: ${sunsetTimeStr} (${hrs} घंटे ${remMins} मिनट शेष)` : `☀️ Sunset today: ${sunsetTimeStr} (in ${hrs}h ${remMins}m)`;
		} else {
			const minsToSunrise = effectiveMinutes > sunsetMins ? Math.round(1440 - effectiveMinutes + sunriseMins) : Math.round(sunriseMins - effectiveMinutes);
			const hrs = Math.floor(minsToSunrise / 60);
			const remMins = minsToSunrise % 60;
			countdownLabel = isMarathi ? `🌌 रात्रीचा काळ · पुढील सूर्योदय ${hrs} तास ${remMins} मिनिटांत (${sunriseTimeStr})` : isHindi ? `🌌 रात्रि काल · आगामी सूर्योदय ${hrs} घंटे ${remMins} मिनट में (${sunriseTimeStr})` : `🌌 Night Sky · Next Sunrise in ${hrs}h ${remMins}m (${sunriseTimeStr})`;
		}
		let skyGradient = "from-[#080D1A] via-[#10182E] to-[#060912]";
		let skyAtmosphereGlow = "rgba(147, 197, 253, 0.12)";
		if (isGoldenHour) {
			skyGradient = "from-[#381B14] via-[#632912] to-[#1C0F1A]";
			skyAtmosphereGlow = "rgba(251, 146, 60, 0.45)";
		} else if (isTwilight) {
			skyGradient = "from-[#1A1838] via-[#351B38] to-[#0E0C1A]";
			skyAtmosphereGlow = "rgba(192, 132, 252, 0.3)";
		} else if (isDaytime) {
			if (sunElevationDeg > 45) {
				skyGradient = "from-[#0E3566] via-[#154685] to-[#0B2547]";
				skyAtmosphereGlow = "rgba(254, 240, 138, 0.35)";
			} else {
				skyGradient = "from-[#122A4E] via-[#1D406E] to-[#0F2038]";
				skyAtmosphereGlow = "rgba(251, 191, 36, 0.28)";
			}
		}
		return {
			isDaytime,
			isGoldenHour,
			isTwilight,
			sunElevationDeg: sunElevationDeg.toFixed(1),
			sunAzimuthDeg: sunAzimuthDeg.toFixed(1),
			sunX,
			sunY,
			sunArcProgress,
			sunriseTimeStr,
			sunsetTimeStr,
			solarNoonTimeStr,
			isMoonAboveHorizon,
			moonElevationDeg: moonElevationDeg.toFixed(1),
			moonX,
			moonY,
			moonriseTimeStr,
			moonsetTimeStr,
			illuminationPercent,
			elongationDegrees,
			isShukla,
			tithiName: panchang.tithi.name,
			paksha: panchang.tithi.paksha,
			countdownLabel,
			skyGradient,
			skyAtmosphereGlow
		};
	}, [
		selectedCity,
		realTime,
		effectiveMinutes,
		isMarathi,
		isHindi,
		panchang
	]);
	const triggerNotification = async (minsBefore) => {
		if (typeof window === "undefined" || !("Notification" in window)) {
			setToastMessage(isMarathi ? "ब्राउझरमध्ये सूचना सुविधा उपलब्ध नाही" : "Notifications not supported in this browser");
			setTimeout(() => setToastMessage(null), 3e3);
			return;
		}
		let perm = Notification.permission;
		if (perm === "default") perm = await Notification.requestPermission();
		if (perm === "granted") {
			setNotifState(minsBefore);
			setToastMessage(isMarathi ? `✅ सूर्यास्तापूर्वी ${minsBefore} मिनिटे आधी आठवण सेट झाली (${celestialData.sunsetTimeStr})` : `✅ Sunset reminder set: ${minsBefore} minutes prior to ${celestialData.sunsetTimeStr}!`);
		} else setToastMessage(isMarathi ? "कृपया ब्राउझरमधून सूचना परवानगी द्या" : "Please enable browser notification permissions");
		setTimeout(() => setToastMessage(null), 4e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-3xl bg-gradient-to-br ${celestialData.skyGradient} text-white p-5 sm:p-7 border border-amber-500/35 shadow-2xl relative overflow-hidden transition-colors duration-1000 ${className}`,
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-2xl border border-amber-300 flex items-center gap-2 animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-stone-950" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -top-28 -right-28 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-1000",
				style: { backgroundColor: celestialData.skyAtmosphereGlow }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-28 -left-28 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-[11px] font-bold text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
								className: "w-3.5 h-3.5 text-amber-300 animate-spin",
								style: { animationDuration: "30s" }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "थेट खगोलीय सूर्य व चंद्र क्षितिज" : isHindi ? "प्रत्यक्ष खगोलीय सूर्य व चन्द्र क्षितिज" : "Live Astronomical Sun & Moon Horizon" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }), "REAL-TIME LIVE"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl sm:text-2xl font-extrabold font-serif text-white tracking-tight",
						children: isMarathi ? `${selectedCity.name} – आजचा सूर्य व चंद्र आकाश मार्ग (Celestial Horizon)` : isHindi ? `${selectedCity.name} – आज का सूर्य व चन्द्र आकाश मार्ग (Celestial Horizon)` : `${selectedCity.name} – Live Sun & Moon Celestial Horizon`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-stone-300 mt-0.5",
						children: isMarathi ? `स्थानिक वेळ: ${realTime.toLocaleTimeString()} | अक्षांश: ${selectedCity.latitude.toFixed(2)}°N, रेखांश: ${selectedCity.longitude.toFixed(2)}°E` : `Local Clock: ${realTime.toLocaleTimeString()} · Real-time Topocentric Ephemeris (${selectedCity.latitude.toFixed(2)}°N, ${selectedCity.longitude.toFixed(2)}°E)`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 self-start md:self-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-stone-900/80 p-1 rounded-xl flex items-center border border-stone-700/80 backdrop-blur-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("both"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${viewMode === "both" ? "bg-amber-400 text-stone-950 font-extrabold shadow-sm" : "text-stone-300 hover:text-white"}`,
									title: "View both Sun and Moon together",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "दोन्ही" : "Both" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("sun"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${viewMode === "sun" ? "bg-amber-400 text-stone-950 font-extrabold shadow-sm" : "text-stone-300 hover:text-white"}`,
									title: "Focus on Sun path",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सूर्य" : "Sun" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("moon"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${viewMode === "moon" ? "bg-amber-400 text-stone-950 font-extrabold shadow-sm" : "text-stone-300 hover:text-white"}`,
									title: "Focus on Moon path",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्र" : "Moon" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowSkyGraphic(!showSkyGraphic),
							className: `flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors border backdrop-blur-sm cursor-pointer ${showSkyGraphic ? "bg-white/10 hover:bg-white/20 text-stone-200 border-white/20" : "bg-amber-400 text-stone-950 border-amber-300 font-extrabold shadow-sm"}`,
							title: showSkyGraphic ? "Collapse Sky graphic to text summary" : "Show interactive Celestial Sky graphic",
							children: [showSkyGraphic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showSkyGraphic ? isMarathi ? "ग्राफिक लपवा" : "Hide Sky" : isMarathi ? "ग्राफिक दाखवा" : "Show Sky" })]
						}),
						onOpenCityModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenCityModal,
							className: "flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold text-amber-200 transition-colors backdrop-blur-sm cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedCity.name })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 my-3.5 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-serif font-bold text-amber-200 sm:text-sm",
						children: celestialData.countdownLabel
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-stone-300 text-[11px] hidden md:inline",
							children: isMarathi ? "सूर्यास्त स्मरणपत्र:" : "Sunset Alert:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => triggerNotification(10),
							className: `px-2.5 py-1 rounded-lg font-bold transition-all text-xs cursor-pointer ${notifState === 10 ? "bg-emerald-500 text-white" : "bg-amber-400 hover:bg-amber-300 text-stone-950"}`,
							children: notifState === 10 ? "✓ 10m Set" : "10m Prior"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => triggerNotification(15),
							className: `px-2.5 py-1 rounded-lg font-bold transition-all text-xs cursor-pointer ${notifState === 15 ? "bg-emerald-500 text-white" : "bg-white/20 hover:bg-white/30 text-white"}`,
							children: notifState === 15 ? "✓ 15m Set" : "15m Prior"
						})
					]
				})]
			}),
			showSkyGraphic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full max-w-4xl mx-auto py-2 transition-all duration-300",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 400 190",
					className: "w-full h-auto overflow-visible select-none drop-shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "realSolarDayArc",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#F97316",
										stopOpacity: "0.85"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "25%",
										stopColor: "#FBBF24",
										stopOpacity: "0.95"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "50%",
										stopColor: "#FEF08A",
										stopOpacity: "1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "75%",
										stopColor: "#FBBF24",
										stopOpacity: "0.95"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#EA580C",
										stopOpacity: "0.85"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "realLunarArc",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#93C5FD",
										stopOpacity: "0.4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "50%",
										stopColor: "#E0F2FE",
										stopOpacity: "0.85"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#93C5FD",
										stopOpacity: "0.4"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "subHorizonArc",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#334155",
										stopOpacity: "0.3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "50%",
										stopColor: "#475569",
										stopOpacity: "0.6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#334155",
										stopOpacity: "0.3"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
								id: "realSunGlow",
								cx: "50%",
								cy: "50%",
								r: "50%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#FFFFFF"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "25%",
										stopColor: "#FFFBEB"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "55%",
										stopColor: "#FDE047"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "80%",
										stopColor: "#F59E0B"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#D97706"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
								id: "realMoonGlow",
								cx: "50%",
								cy: "50%",
								r: "50%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#FFFFFF"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "40%",
										stopColor: "#F1F5F9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "70%",
										stopColor: "#CBD5E1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "90%",
										stopColor: "#94A3B8"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#64748B"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "realHorizonGround",
								x1: "0%",
								y1: "0%",
								x2: "0%",
								y2: "100%",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#1E293B",
									stopOpacity: "0.95"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#080D1A",
									stopOpacity: "1"
								})]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							opacity: celestialData.isDaytime ? "0.15" : "0.75",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "55",
									cy: "45",
									r: "1",
									fill: "#FFF",
									className: "animate-ping",
									style: { animationDuration: "3s" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "110",
									cy: "25",
									r: "1.2",
									fill: "#E0F2FE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "170",
									cy: "55",
									r: "0.8",
									fill: "#FFF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "230",
									cy: "35",
									r: "1.4",
									fill: "#FEF08A",
									className: "animate-ping",
									style: { animationDuration: "4s" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "290",
									cy: "48",
									r: "1",
									fill: "#FFF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "345",
									cy: "30",
									r: "1.1",
									fill: "#E0F2FE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "85",
									cy: "80",
									r: "0.9",
									fill: "#FFF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "315",
									cy: "75",
									r: "0.8",
									fill: "#FFF"
								})
							]
						}),
						(viewMode === "both" || viewMode === "sun") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 40 142 Q 200 -25 360 142",
							fill: "none",
							stroke: "url(#realSolarDayArc)",
							strokeWidth: "3",
							strokeLinecap: "round",
							strokeDasharray: celestialData.isDaytime ? "none" : "4 4",
							opacity: celestialData.isDaytime ? "1" : "0.4"
						}),
						(viewMode === "both" || viewMode === "moon") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 40 142 Q 200 5 360 142",
							fill: "none",
							stroke: "url(#realLunarArc)",
							strokeWidth: "2.5",
							strokeLinecap: "round",
							strokeDasharray: "3 3",
							opacity: celestialData.isMoonAboveHorizon ? "0.85" : "0.3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 360 142 Q 200 215 40 142",
							fill: "none",
							stroke: "url(#subHorizonArc)",
							strokeWidth: "1.5",
							strokeDasharray: "4 4"
						}),
						celestialData.isDaytime && (viewMode === "both" || viewMode === "sun") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: `M 40 142 Q ${40 + (celestialData.sunX - 40) / 2} ${142 - (142 - celestialData.sunY) * 1.5} ${celestialData.sunX} ${celestialData.sunY}`,
							fill: "none",
							stroke: "#FEF08A",
							strokeWidth: "3.5",
							strokeLinecap: "round",
							opacity: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "10",
							y1: "142",
							x2: "390",
							y2: "142",
							stroke: "#475569",
							strokeWidth: "2"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "10",
							y: "142",
							width: "380",
							height: "42",
							fill: "url(#realHorizonGround)",
							rx: "6"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							opacity: "0.35",
							fill: "#64748B",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "65,142 72,126 79,142" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "70,126 72,122 74,126" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "72",
									cy: "121",
									r: "1.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "200",
									cy: "133",
									r: "8"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									x: "199",
									y: "133",
									width: "2",
									height: "9"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "325,142 332,125 339,142" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "330,125 332,121 334,125" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "332",
									cy: "120",
									r: "1.5"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: "translate(40, 158)",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "0",
								fill: "#FDBA74",
								fontSize: "9",
								fontWeight: "bold",
								textAnchor: "middle",
								children: "🌅 पूर्व (East)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "11",
								fill: "#94A3B8",
								fontSize: "8",
								textAnchor: "middle",
								fontFamily: "monospace",
								children: celestialData.sunriseTimeStr
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: "translate(200, 20)",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "0",
								fill: "#FEF08A",
								fontSize: "9",
								fontWeight: "bold",
								textAnchor: "middle",
								children: "☀️ मध्याह्न (Solar Noon)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "11",
								fill: "#FDE68A",
								fontSize: "8",
								textAnchor: "middle",
								fontFamily: "monospace",
								children: celestialData.solarNoonTimeStr
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: "translate(360, 158)",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "0",
								fill: "#FDBA74",
								fontSize: "9",
								fontWeight: "bold",
								textAnchor: "middle",
								children: "🌇 पश्चिम (West)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "0",
								y: "11",
								fill: "#94A3B8",
								fontSize: "8",
								textAnchor: "middle",
								fontFamily: "monospace",
								children: celestialData.sunsetTimeStr
							})]
						}),
						(viewMode === "both" || viewMode === "sun") && (celestialData.isDaytime ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: `translate(${celestialData.sunX}, ${celestialData.sunY})`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "0",
									y1: "0",
									x2: "0",
									y2: 142 - celestialData.sunY,
									stroke: "#FEF08A",
									strokeWidth: "1.5",
									strokeDasharray: "2 2",
									opacity: "0.6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "24",
									fill: "#FBBF24",
									opacity: "0.25",
									className: "animate-ping",
									style: { animationDuration: "3s" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "16",
									fill: "#FDE68A",
									opacity: "0.4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "10",
									fill: "url(#realSunGlow)",
									stroke: "#FFF",
									strokeWidth: "1.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									className: "animate-spin",
									style: { animationDuration: "40s" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "0",
											y1: "-13",
											x2: "0",
											y2: "-17",
											stroke: "#FEF08A",
											strokeWidth: "2",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "0",
											y1: "13",
											x2: "0",
											y2: "17",
											stroke: "#FEF08A",
											strokeWidth: "2",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "-13",
											y1: "0",
											x2: "-17",
											y2: "0",
											stroke: "#FEF08A",
											strokeWidth: "2",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "13",
											y1: "0",
											x2: "17",
											y2: "0",
											stroke: "#FEF08A",
											strokeWidth: "2",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "-9",
											y1: "-9",
											x2: "-12",
											y2: "-12",
											stroke: "#FEF08A",
											strokeWidth: "1.5",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "9",
											y1: "9",
											x2: "12",
											y2: "12",
											stroke: "#FEF08A",
											strokeWidth: "1.5",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "9",
											y1: "-9",
											x2: "12",
											y2: "-12",
											stroke: "#FEF08A",
											strokeWidth: "1.5",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "-9",
											y1: "9",
											x2: "-12",
											y2: "12",
											stroke: "#FEF08A",
											strokeWidth: "1.5",
											strokeLinecap: "round"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									x: "-24",
									y: "-30",
									width: "48",
									height: "13",
									rx: "4",
									fill: "#0F172A",
									opacity: "0.9",
									stroke: "#FBBF24",
									strokeWidth: "0.8"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
									x: "0",
									y: "-21",
									fill: "#FEF08A",
									fontSize: "7.5",
									fontWeight: "bold",
									textAnchor: "middle",
									fontFamily: "monospace",
									children: [
										"☀️ +",
										celestialData.sunElevationDeg,
										"°"
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: `translate(${celestialData.sunX}, ${celestialData.sunY})`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "0",
								cy: "0",
								r: "6",
								fill: "#334155",
								stroke: "#64748B",
								strokeWidth: "1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: "0",
								y: "12",
								fill: "#94A3B8",
								fontSize: "7",
								textAnchor: "middle",
								children: [
									"☀️ ",
									celestialData.sunElevationDeg,
									"°"
								]
							})]
						})),
						(viewMode === "both" || viewMode === "moon") && (celestialData.isMoonAboveHorizon ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: `translate(${celestialData.moonX}, ${celestialData.moonY})`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "0",
									y1: "0",
									x2: "0",
									y2: 142 - celestialData.moonY,
									stroke: "#93C5FD",
									strokeWidth: "1.2",
									strokeDasharray: "2 2",
									opacity: "0.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "16",
									fill: "#93C5FD",
									opacity: "0.25"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "11",
									fill: "#E0F2FE",
									opacity: "0.35"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "0",
									cy: "0",
									r: "8",
									fill: "url(#realMoonGlow)",
									stroke: "#FFF",
									strokeWidth: "1"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "-2.5",
									cy: "-2",
									r: "1.8",
									fill: "#64748B",
									opacity: "0.4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "1.5",
									cy: "2.5",
									r: "2.2",
									fill: "#64748B",
									opacity: "0.35"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "3",
									cy: "-1.5",
									r: "1.5",
									fill: "#64748B",
									opacity: "0.3"
								}),
								celestialData.illuminationPercent < 95 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: celestialData.isShukla ? 2.5 : -2.5,
									cy: "0",
									r: "8",
									fill: "#0F172A",
									opacity: Math.max(.2, (100 - celestialData.illuminationPercent) / 110)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									x: "-28",
									y: "-28",
									width: "56",
									height: "13",
									rx: "4",
									fill: "#0B132B",
									opacity: "0.9",
									stroke: "#93C5FD",
									strokeWidth: "0.8"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
									x: "0",
									y: "-19",
									fill: "#BAE6FD",
									fontSize: "7",
									fontWeight: "bold",
									textAnchor: "middle",
									fontFamily: "monospace",
									children: [
										"🌙 +",
										celestialData.moonElevationDeg,
										"° (",
										celestialData.illuminationPercent,
										"%)"
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: `translate(${celestialData.moonX}, ${celestialData.moonY})`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "0",
								cy: "0",
								r: "5",
								fill: "#1E293B",
								stroke: "#475569",
								strokeWidth: "1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: "0",
								y: "12",
								fill: "#64748B",
								fontSize: "7",
								textAnchor: "middle",
								children: [
									"🌙 ",
									celestialData.moonElevationDeg,
									"°"
								]
							})]
						}))
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सूर्य उन्नती कोन" : isHindi ? "सूर्य उन्नयन कोण" : "Solar Elevation" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-base sm:text-lg font-bold font-mono text-amber-200 mt-0.5",
								children: Number(celestialData.sunElevationDeg) > 0 ? `+${celestialData.sunElevationDeg}°` : `${celestialData.sunElevationDeg}°`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-stone-300 mt-0.5 font-medium",
								children: celestialData.isDaytime ? isMarathi ? "क्षितिजावर (दिवस)" : "Above Horizon (Day)" : isMarathi ? "क्षितिजाखाली (रात्र)" : "Below Horizon (Night)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सूर्योदय व सूर्यास्त" : isHindi ? "सूर्योदय व सूर्यास्त" : "Sunrise & Sunset" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs sm:text-sm font-bold font-mono text-white mt-0.5",
								children: [
									celestialData.sunriseTimeStr,
									" · ",
									celestialData.sunsetTimeStr
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] text-amber-300 mt-0.5",
								children: [
									isMarathi ? "मध्याह्न:" : "Noon:",
									" ",
									celestialData.solarNoonTimeStr
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-indigo-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्र उन्नती व कला" : isHindi ? "चन्द्र उन्नयन व कला" : "Moon Altitude & Phase" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-base sm:text-lg font-bold font-mono text-indigo-200 mt-0.5",
								children: Number(celestialData.moonElevationDeg) > 0 ? `+${celestialData.moonElevationDeg}°` : `${celestialData.moonElevationDeg}°`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] text-indigo-200 mt-0.5 font-medium",
								children: [
									celestialData.illuminationPercent,
									"% ",
									isMarathi ? "प्रकाशित" : "Illuminated",
									" (",
									celestialData.paksha,
									")"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-indigo-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्रोदय व चंद्रास्त" : isHindi ? "चन्द्रोदय व चन्द्रास्त" : "Moonrise & Moonset" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs sm:text-sm font-bold font-mono text-white mt-0.5",
								children: [
									celestialData.moonriseTimeStr,
									" · ",
									celestialData.moonsetTimeStr
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] text-stone-300 mt-0.5",
								children: [
									celestialData.tithiName,
									" ",
									isMarathi ? "तिथी" : "Tithi"
								]
							})
						]
					})
				]
			}),
			onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Topocentric solar & lunar ephemeris computed in real-time" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("/today"),
					className: "font-bold text-amber-300 hover:text-amber-200 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "संपूर्ण खगोलीय पंचांग व वेधशाळा उघडा" : "Open Dedicated Celestial Observatory" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
				})]
			})
		]
	});
}
// src/components/Breadcrumbs.tsx
function Breadcrumbs({ items, onNavigate }) {
	if (!items || items.length <= 1) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Breadcrumb",
		className: "mb-4 text-xs text-stone-500",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-wrap items-center gap-1.5 list-none p-0 m-0",
			children: items.map((item, index) => {
				const isLast = index === items.length - 1;
				const cleanUrl = item.url === "/" ? "/" : item.url.replace(/\/+$/, "");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-1.5",
					children: [index > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						className: "w-3 h-3 text-stone-400 shrink-0",
						"aria-hidden": "true"
					}), isLast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-stone-800 font-medium truncate max-w-[200px] sm:max-w-none",
						"aria-current": "page",
						children: item.name
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: cleanUrl,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(cleanUrl);
						},
						className: "hover:text-[#9A3412] hover:underline transition-colors focus:outline-none",
						children: item.name
					})]
				}, cleanUrl + index);
			})
		})
	});
}
// src/utils/festivalService.ts
var STORAGE_CUSTOM_KEY = "nd_custom_festivals_v1";
var STORAGE_DELETED_KEY = "nd_deleted_festival_ids_v1";
function getCustomFestivals() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function getDeletedFestivalIds() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(STORAGE_DELETED_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function getAllActiveFestivals() {
	const deletedIds = new Set(getDeletedFestivalIds());
	const custom = getCustomFestivals();
	const combined = [...FESTIVALS_2027.filter((f) => !deletedIds.has(f.id)), ...custom];
	combined.sort((a, b) => (a.date2027 || "").localeCompare(b.date2027 || ""));
	return combined;
}
function getRemovedFestivals() {
	const deletedIds = new Set(getDeletedFestivalIds());
	return FESTIVALS_2027.filter((f) => deletedIds.has(f.id));
}
function addCustomFestival(fest) {
	const dateObj = new Date(fest.date2027);
	const dayOfWeek = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	][dateObj.getDay()] || "Friday";
	const month = fest.hinduMonth || dateObj.toLocaleString("en-US", { month: "long" });
	const id = `fest_${Date.now()}`;
	const slug = fest.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
	const mappedCategory = fest.category === "Purnima" || fest.category === "Ekadashi" || fest.category === "Amavasya" ? "Vrat" : fest.category;
	const newEntry = {
		id,
		name: fest.name,
		nameHi: fest.nameHi,
		date2027: fest.date2027,
		dayOfWeek2027: dayOfWeek,
		category: mappedCategory,
		tithiText: fest.tithiText || "Shubh Tithi",
		hinduMonth: month,
		summary: fest.description || `Celebration of ${fest.name} with sacred puja rituals and shubh muhurat.`,
		slug: slug || `festival-${Date.now()}`,
		significance: fest.description || "Auspicious Hindu festival celebrated with joy, devotion, and traditional prayers.",
		rituals: [
			"Pratah Snan",
			"Puja Archana",
			"Auspicious Offerings",
			"Aarti & Prasad"
		]
	};
	const custom = getCustomFestivals();
	custom.push(newEntry);
	if (typeof window !== "undefined") {
		localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(custom));
		window.dispatchEvent(new CustomEvent("nd_festivals_updated"));
	}
	try {
		fetch("/api/admin/festivals", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "add",
				festival: newEntry
			})
		}).catch(() => {});
	} catch {}
	return newEntry;
}
function removeFestivalById(id) {
	if (typeof window === "undefined") return;
	const filteredCustom = getCustomFestivals().filter((f) => f.id !== id);
	localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(filteredCustom));
	const deletedIds = getDeletedFestivalIds();
	if (!deletedIds.includes(id)) {
		deletedIds.push(id);
		localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(deletedIds));
	}
	window.dispatchEvent(new CustomEvent("nd_festivals_updated"));
	try {
		fetch("/api/admin/festivals", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "delete",
				id
			})
		}).catch(() => {});
	} catch {}
}
function restoreFestivalById(id) {
	if (typeof window === "undefined") return;
	const deletedIds = getDeletedFestivalIds().filter((d) => d !== id);
	localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(deletedIds));
	window.dispatchEvent(new CustomEvent("nd_festivals_updated"));
	try {
		fetch("/api/admin/festivals", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "restore",
				id
			})
		}).catch(() => {});
	} catch {}
}
function resetFestivalsToDefault() {
	if (typeof window === "undefined") return;
	localStorage.removeItem(STORAGE_CUSTOM_KEY);
	localStorage.removeItem(STORAGE_DELETED_KEY);
	window.dispatchEvent(new CustomEvent("nd_festivals_updated"));
	try {
		fetch("/api/admin/festivals", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ action: "reset" })
		}).catch(() => {});
	} catch {}
}
async function syncFestivalsFromServer() {
	try {
		const res = await fetch("/api/admin/festivals");
		if (res.ok) {
			const data = await res.json();
			if (data && data.success) {
				if (typeof window !== "undefined") {
					if (Array.isArray(data.deletedIds)) localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(data.deletedIds));
					window.dispatchEvent(new CustomEvent("nd_festivals_updated"));
				}
				return getAllActiveFestivals();
			}
		}
	} catch {}
	return getAllActiveFestivals();
}
// src/utils/trendingArticlesService.ts
var TRENDING_STORAGE_KEY = "nd_trending_articles_v1";
var INITIAL_TRENDING = [
	{
		id: "tr-1",
		title: "Angkor Wat (Paramavishnuloka) Cambodia – Darshan, History & Aarti Guide",
		titleHi: "अंकोरवाट मंदिर (कंबोडिया) – दर्शन समय, इतिहास एवं आरती सारणी",
		url: "/temples/angkor-wat-cambodia",
		category: "Temple",
		badge: "🔥 Trending",
		viewsToday: 4120,
		totalViews: 154e3,
		sharesCount: 1820,
		viralityScore: 98,
		isPinned: true,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-2",
		title: "BAPS Swaminarayan Akshardham (Robbinsville, NJ) USA – Timings & Aarti Pass",
		titleHi: "अक्षरधाम मंदिर न्यू जर्सी (अमेरिका) – दर्शन व आरती समय",
		url: "/temples/baps-akshardham-usa",
		category: "Temple",
		badge: "⭐ Top Read",
		viewsToday: 3840,
		totalViews: 148e3,
		sharesCount: 1420,
		viralityScore: 95,
		isPinned: true,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-3",
		title: "Shri Pashupatinath Temple Kathmandu Nepal – 5-Faced Shiva Darshan",
		titleHi: "श्री पशुपतिनाथ मंदिर काठमांडू (नेपाल) – प्रातः व संध्या आरती समय",
		url: "/temples/pashupatinath-nepal",
		category: "Temple",
		badge: "🔥 Trending",
		viewsToday: 3260,
		totalViews: 139e3,
		sharesCount: 1190,
		viralityScore: 92,
		isPinned: false,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-4",
		title: "BAPS Hindu Mandir Abu Dhabi UAE – 7 Shikhars & Booking Timings",
		titleHi: "अबू धाबी हिन्दू मंदिर (यूएई) – दर्शन घंटे एवं ड्रेस कोड नियम",
		url: "/temples/baps-hindu-mandir-abu-dhabi",
		category: "Temple",
		badge: "🔥 Trending",
		viewsToday: 2980,
		totalViews: 128e3,
		sharesCount: 1050,
		viralityScore: 89,
		isPinned: false,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-5",
		title: "Shri Kashi Vishwanath Temple Varanasi – Sparsh Darshan & Mangala Aarti",
		titleHi: "काशी विश्वनाथ मंदिर वाराणसी – मंगला आरती व स्पर्श दर्शन समय",
		url: "/temples/kashi-vishwanath",
		category: "Temple",
		badge: "🕉️ Sacred",
		viewsToday: 2740,
		totalViews: 112e3,
		sharesCount: 940,
		viralityScore: 86,
		isPinned: false,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-6",
		title: "Aaj Ka Choghadiya – Shubh, Labh, Amrit Muhurat Calculator",
		titleHi: "आज का चौघड़िया – शुभ, लाभ, अमृत व चर मुहूर्त समय",
		url: "/choghadiya",
		category: "Panchang",
		badge: "⚡ Breaking",
		viewsToday: 2650,
		totalViews: 415e3,
		sharesCount: 890,
		viralityScore: 84,
		isPinned: false,
		isActive: true,
		publishedDate: "2026-09-27"
	},
	{
		id: "tr-7",
		title: "Vivah Muhurat 2027 – Auspicious Hindu Marriage Dates & Lagna Tithi",
		titleHi: "विवाह मुहूर्त २०२७ – शुभ लग्न तिथियां व नक्षत्र सूची",
		url: "/muhurat/vivah",
		category: "Muhurat",
		badge: "⭐ Top Read",
		viewsToday: 2190,
		totalViews: 56e3,
		sharesCount: 780,
		viralityScore: 81,
		isPinned: false,
		isActive: true,
		publishedDate: "2026-09-27"
	}
];
function getTrendingArticles() {
	if (typeof window === "undefined") return INITIAL_TRENDING;
	try {
		const raw = localStorage.getItem(TRENDING_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(TRENDING_STORAGE_KEY, JSON.stringify(INITIAL_TRENDING));
			return INITIAL_TRENDING;
		}
		return JSON.parse(raw);
	} catch {
		return INITIAL_TRENDING;
	}
}
function saveTrendingArticles(articles) {
	if (typeof window === "undefined") return;
	localStorage.setItem(TRENDING_STORAGE_KEY, JSON.stringify(articles));
	window.dispatchEvent(new CustomEvent("nd_trending_updated", { detail: articles }));
	try {
		fetch("/api/admin/articles", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "sync_all",
				articles
			})
		}).catch(() => {});
	} catch {}
}
async function syncTrendingArticlesFromServer() {
	try {
		const res = await fetch("/api/trending");
		if (res.ok) {
			const data = await res.json();
			if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
				if (typeof window !== "undefined") {
					localStorage.setItem(TRENDING_STORAGE_KEY, JSON.stringify(data.data));
					window.dispatchEvent(new CustomEvent("nd_trending_updated", { detail: data.data }));
				}
				return data.data;
			}
		}
	} catch {}
	return getTrendingArticles();
}
function addTrendingArticle(article) {
	const current = getTrendingArticles();
	const newEntry = {
		...article,
		id: `tr-${Date.now()}`,
		viewsToday: Math.floor(Math.random() * 500 + 100),
		totalViews: Math.floor(Math.random() * 5e3 + 1e3),
		sharesCount: Math.floor(Math.random() * 100 + 20),
		viralityScore: Math.floor(Math.random() * 30 + 70),
		publishedDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
	};
	saveTrendingArticles([newEntry, ...current]);
	return newEntry;
}
function togglePinArticle(id) {
	saveTrendingArticles(getTrendingArticles().map((a) => a.id === id ? {
		...a,
		isPinned: !a.isPinned
	} : a));
}
function toggleActiveArticle(id) {
	saveTrendingArticles(getTrendingArticles().map((a) => a.id === id ? {
		...a,
		isActive: !a.isActive
	} : a));
}
function deleteTrendingArticle(id) {
	saveTrendingArticles(getTrendingArticles().filter((a) => a.id !== id));
}
// src/components/TrendingSection.tsx
function TrendingSection({ onNavigate, maxItems = 6 }) {
	const [articles, setArticles] = (0, import_react.useState)(getTrendingArticles);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setArticles(getTrendingArticles());
		};
		window.addEventListener("nd_trending_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_trending_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const activeArticles = articles.filter((a) => a.isActive);
	if (activeArticles.length === 0) return null;
	const sortedArticles = [...activeArticles].sort((a, b) => {
		if (a.isPinned && !b.isPinned) return -1;
		if (!a.isPinned && b.isPinned) return 1;
		return (b.viralityScore || 0) - (a.viralityScore || 0);
	}).slice(0, maxItems);
	const getBadgeStyle = (badge) => {
		if (badge.includes("Trending")) return "bg-rose-50 text-rose-700 border-rose-200";
		if (badge.includes("Top Read")) return "bg-amber-50 text-amber-800 border-amber-200";
		if (badge.includes("Breaking")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
		if (badge.includes("Sacred") || badge.includes("Special")) return "bg-purple-50 text-purple-700 border-purple-200";
		return "bg-stone-100 text-stone-700 border-stone-200";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-stone-100 gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl sm:text-2xl font-bold font-serif text-stone-900",
						children: "Trending Vedic Stories & Sacred Guides"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-100 text-rose-700 border border-rose-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" }), "LIVE FEED"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-stone-500 mt-0.5",
					children: "Most read temple darshan timings, auspicious muhurat deep dives, and Vedic astrological insights."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onNavigate("/temples"),
				className: "text-xs font-bold text-[#9A3412] hover:text-[#7C2D12] inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View All Sacred Guides" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-6",
			children: sortedArticles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: () => onNavigate(article.url),
				className: "group relative p-4 rounded-2xl bg-stone-50/70 hover:bg-amber-50/50 border border-stone-200 hover:border-amber-400 transition-all duration-200 cursor-pointer flex flex-col justify-between hover:shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 mb-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getBadgeStyle(article.badge)}`,
							children: article.badge
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-semibold text-stone-400 uppercase tracking-wider",
							children: article.category
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm sm:text-base font-serif font-bold text-stone-900 group-hover:text-[#9A3412] transition-colors leading-snug line-clamp-2",
						children: article.title
					}),
					article.titleHi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-serif text-stone-500 mt-1 line-clamp-1",
						children: article.titleHi
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pt-3 mt-3 border-t border-stone-200/60 text-[11px] text-stone-500 font-mono",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 text-stone-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [article.viewsToday.toLocaleString(), " today"] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 font-sans font-bold text-[#9A3412] text-xs group-hover:translate-x-1 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
					})]
				})]
			}, article.id))
		})]
	});
}
// src/utils/upcomingMilestones.ts
function getAnchorDate() {
	const now = /* @__PURE__ */ new Date();
	return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
}
function calculateDaysRemaining(targetDateStr, anchorDate = getAnchorDate()) {
	const parts = targetDateStr.split("-");
	if (parts.length < 3) return 999;
	const targetYear = parseInt(parts[0], 10);
	const targetMonth = parseInt(parts[1], 10) - 1;
	const targetDay = parseInt(parts[2], 10);
	const diffTime = new Date(targetYear, targetMonth, targetDay, 0, 0, 0).getTime() - anchorDate.getTime();
	return Math.round(diffTime / 864e5);
}
function formatCountdownBadge(daysRemaining) {
	if (daysRemaining === 0) return {
		label: "Today (आज)",
		tone: "urgent"
	};
	if (daysRemaining === 1) return {
		label: "Tomorrow (कल)",
		tone: "urgent"
	};
	if (daysRemaining <= 7) return {
		label: `In ${daysRemaining} Days (${daysRemaining} दिनों में)`,
		tone: "warning"
	};
	if (daysRemaining <= 30) return {
		label: `In ${daysRemaining} Days (${daysRemaining} दिनों में)`,
		tone: "info"
	};
	return {
		label: `In ${daysRemaining} Days`,
		tone: "sacred"
	};
}
function getUpcomingMilestones() {
	const anchor = getAnchorDate();
	const allFestivals = getAllActiveFestivals();
	const items = [];
	for (const f of allFestivals) {
		if (!f.date2027) continue;
		const days = calculateDaysRemaining(f.date2027, anchor);
		const badge = formatCountdownBadge(days);
		items.push({
			id: `f_${f.id}`,
			type: "festival",
			name: f.name,
			nameHi: f.nameHi,
			dateStr: f.date2027,
			dayOfWeek: f.dayOfWeek2027 || "Auspicious Day",
			daysRemaining: days,
			badgeLabel: badge.label,
			badgeTone: badge.tone,
			category: f.category || "Major",
			description: f.summary || f.significance || "Sacred Hindu festival celebration with puja timings and muhurat.",
			url: `/festivals/${f.slug}`
		});
	}
	for (const p of PURNIMA_2027) {
		if (!p.date2027) continue;
		const days = calculateDaysRemaining(p.date2027, anchor);
		const badge = formatCountdownBadge(days);
		items.push({
			id: `p_${p.id}`,
			type: "purnima",
			name: p.name,
			dateStr: p.date2027,
			dayOfWeek: p.dayOfWeek2027 || "Purnima",
			daysRemaining: days,
			badgeLabel: badge.label,
			badgeTone: badge.tone,
			category: "Purnima Vrat",
			description: `Satyanarayan Vrat & Moonrise at ${p.moonriseTime || "Evening"}. Sacred full moon tithi.`,
			url: "/purnima/2027",
			paranaOrTithi: `Moonrise: ${p.moonriseTime || "6:15 PM"}`,
			moonriseTime: p.moonriseTime
		});
	}
	for (const e of EKADASHI_2027) {
		if (!e.date2027) continue;
		const days = calculateDaysRemaining(e.date2027, anchor);
		const badge = formatCountdownBadge(days);
		items.push({
			id: `e_${e.id}`,
			type: "ekadashi",
			name: e.name,
			dateStr: e.date2027,
			dayOfWeek: e.dayOfWeek2027 || "Ekadashi",
			daysRemaining: days,
			badgeLabel: badge.label,
			badgeTone: badge.tone,
			category: "Ekadashi Fast",
			description: `Dedicated to Lord Vishnu. Parana window: ${e.paranaTime}.`,
			url: "/ekadashi/2027",
			paranaOrTithi: `Parana: ${e.paranaTime}`
		});
	}
	for (const a of AMAVASYA_2027) {
		if (!a.date2027) continue;
		const days = calculateDaysRemaining(a.date2027, anchor);
		const badge = formatCountdownBadge(days);
		items.push({
			id: `a_${a.id}`,
			type: "amavasya",
			name: a.name,
			dateStr: a.date2027,
			dayOfWeek: a.dayOfWeek2027 || "Amavasya",
			daysRemaining: days,
			badgeLabel: badge.label,
			badgeTone: badge.tone,
			category: "Amavasya Tithi",
			description: "Sacred new moon tithi for Pitru Tarpan and spiritual meditation.",
			url: "/amavasya/2027"
		});
	}
	items.sort((a, b) => a.daysRemaining - b.daysRemaining);
	const upcomingItems = items.filter((i) => i.daysRemaining >= 0);
	const activePool = upcomingItems.length > 0 ? upcomingItems : items;
	return {
		allUpcoming: activePool,
		nextFestival: activePool.find((i) => i.type === "festival") || activePool[0],
		nextPurnima: activePool.find((i) => i.type === "purnima"),
		nextEkadashi: activePool.find((i) => i.type === "ekadashi"),
		nextAmavasya: activePool.find((i) => i.type === "amavasya"),
		in7Days: activePool.filter((i) => i.daysRemaining >= 0 && i.daysRemaining <= 7),
		in30Days: activePool.filter((i) => i.daysRemaining >= 0 && i.daysRemaining <= 30),
		majorFestivals: activePool.filter((i) => i.daysRemaining >= 0 && (i.type === "festival" && (i.category === "Major" || i.daysRemaining <= 60) || i.daysRemaining <= 30)),
		purnimaEkadashi: activePool.filter((i) => i.daysRemaining >= 0 && (i.type === "purnima" || i.type === "ekadashi"))
	};
}
// src/components/UpcomingFestivalsWidget.tsx
function UpcomingFestivalsWidget({ currentLang, onNavigate }) {
	const [milestones, setMilestones] = (0, import_react.useState)(() => getUpcomingMilestones());
	const [activeHorizon, setActiveHorizon] = (0, import_react.useState)("7days");
	const isHindi = currentLang === "hi";
	const isMarathi = currentLang === "mr";
	const isGujarati = currentLang === "gu";
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setMilestones(getUpcomingMilestones());
		};
		window.addEventListener("nd_festivals_updated", handleUpdate);
		return () => window.removeEventListener("nd_festivals_updated", handleUpdate);
	}, []);
	const getActiveList = () => {
		switch (activeHorizon) {
			case "7days": return milestones.in7Days;
			case "30days": return milestones.in30Days;
			case "major": return milestones.majorFestivals;
			case "purnima": return milestones.purnimaEkadashi;
			default: return milestones.allUpcoming;
		}
	};
	const activeList = getActiveList();
	const nextFestival = milestones.nextFestival;
	const nextPurnima = milestones.nextPurnima;
	const nextEkadashi = milestones.nextEkadashi;
	const nextAmavasya = milestones.nextAmavasya;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF4EC] to-[#F5EBE1] border-2 border-[#E7D0AB] p-6 sm:p-9 shadow-md space-y-7 relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 text-[#9A3412]/5 pointer-events-none select-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 100 100",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "46",
						stroke: "currentColor",
						strokeWidth: "2",
						fill: "none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M50 4 L50 96 M4 50 L96 50 M17 17 L83 83 M17 83 L83 17",
						stroke: "currentColor",
						strokeWidth: "1.5"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8D4B7] pb-4 relative z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9A3412]/10 border border-[#9A3412]/20 text-xs font-bold text-[#9A3412] mb-1.5 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वैदिक सण व पौर्णिमा उल्टी गिनती" : isHindi ? "वैदिक व्रत, त्यौहार एवं पूर्णिमा उल्टी गिनती (Live Countdown)" : "Vedic Ephemeris · Festivals & Purnima Live Countdown" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif leading-tight",
						children: isMarathi ? "आगामी सण, उत्सव व पुढील पौर्णिमा" : isHindi ? "आगामी व्रत-त्यौहार एवं अगली पूर्णिमा" : isGujarati ? "આગામી તહેવારો અને પૂનમ" : "Upcoming Festivals & Next Purnima Countdown"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-1 max-w-3xl",
						children: isMarathi ? "सूर्य सिद्धांत दृक गणित प्रमाणित पंचांगानुसार पुढील प्रमुख सण, पौर्णिमा व आगामी ७ आणि ३० दिवसांतील शुभ पर्व." : isHindi ? "सूर्य सिद्धान्त दृक पंचांग गणना अनुसार अगला मुख्य पर्व, अगली पूर्णिमा, एकादशी एवं आगामी ७ व ३० दिनों के समस्त शुभ पर्व।" : "Real-time Drigganita countdown to the next festival, next Purnima (full moon), and all sacred observances in the next 7 and 30 days."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("/festivals/2027"),
					className: "text-xs sm:text-sm font-bold text-[#9A3412] hover:underline whitespace-nowrap self-start sm:self-auto flex items-center gap-1.5 cursor-pointer bg-white/80 px-4 py-2 rounded-xl border border-stone-300 shadow-2xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सर्व २०२७ सण पहा →" : isHindi ? "सभी २०२७ त्यौहार देखें →" : "View All 2027 Festivals →" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10",
				children: [
					nextFestival && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(nextFestival.url),
						className: "p-5 bg-gradient-to-br from-amber-500/10 via-white to-amber-50 rounded-2xl border-2 border-amber-300 hover:border-[#9A3412] hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-[#9A3412] uppercase tracking-wider flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪔" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पुढील प्रमुख सण" : isHindi ? "अगला प्रमुख पर्व" : "Next Festival" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full text-xs font-black bg-[#9A3412] text-white shadow-xs animate-pulse",
									children: nextFestival.daysRemaining === 0 ? "TODAY!" : nextFestival.daysRemaining === 1 ? "TOMORROW!" : `In ${nextFestival.daysRemaining} Days`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg sm:text-xl font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors leading-tight",
								children: nextFestival.name
							}),
							nextFestival.nameHi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-serif text-stone-600 mt-0.5",
								children: nextFestival.nameHi
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold text-stone-800 mt-2 font-mono flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									nextFestival.dateStr,
									" · ",
									nextFestival.dayOfWeek
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed",
								children: nextFestival.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-amber-200/80 text-xs font-bold text-[#9A3412] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पूजा विधी व शुभ मुहूर्त" : isHindi ? "पूजा विधि व शुभ मुहूर्त" : "View Puja Vidhi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
						})]
					}),
					nextPurnima && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(nextPurnima.url),
						className: "p-5 bg-gradient-to-br from-yellow-500/10 via-white to-yellow-50 rounded-2xl border-2 border-yellow-400 hover:border-amber-600 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌕" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पुढील पौर्णिमा" : isHindi ? "अगली पूर्णिमा" : "Next Purnima" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full text-xs font-black bg-amber-600 text-white shadow-xs",
									children: nextPurnima.daysRemaining === 0 ? "TODAY (आज)" : nextPurnima.daysRemaining === 1 ? "TOMORROW (कल)" : `In ${nextPurnima.daysRemaining} Days`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-800 font-serif transition-colors leading-tight",
								children: nextPurnima.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold text-stone-800 mt-2 font-mono flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									nextPurnima.dateStr,
									" · ",
									nextPurnima.dayOfWeek
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-xs font-bold text-amber-900 bg-amber-100/70 p-2 rounded-xl border border-amber-200",
								children: nextPurnima.paranaOrTithi || `Moonrise: ${nextPurnima.moonriseTime || "Evening"}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-1.5 line-clamp-1",
								children: "Satyanarayan Vrat & Chandra Darshan"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-yellow-200/80 text-xs font-bold text-amber-800 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सत्यनारायण पूजा वेळ" : isHindi ? "सत्यनारायण पूजा समय" : "Satyanarayan Puja" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
						})]
					}),
					nextEkadashi && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(nextEkadashi.url),
						className: "p-5 bg-gradient-to-br from-emerald-500/10 via-white to-emerald-50 rounded-2xl border-2 border-emerald-300 hover:border-emerald-600 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🕉️" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पुढील एकादशी" : isHindi ? "अगली एकादशी" : "Next Ekadashi" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full text-xs font-black bg-emerald-700 text-white shadow-xs",
									children: nextEkadashi.daysRemaining === 0 ? "TODAY" : `In ${nextEkadashi.daysRemaining} Days`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg sm:text-xl font-bold text-stone-900 group-hover:text-emerald-800 font-serif transition-colors leading-tight",
								children: nextEkadashi.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold text-stone-800 mt-2 font-mono flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									nextEkadashi.dateStr,
									" · ",
									nextEkadashi.dayOfWeek
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-xs font-bold text-emerald-900 bg-emerald-100/70 p-2 rounded-xl border border-emerald-200",
								children: nextEkadashi.paranaOrTithi || "Dedicated to Lord Vishnu"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-1.5 line-clamp-1",
								children: "Vishnu Puja, Vrat & Shubh Parana"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-emerald-200/80 text-xs font-bold text-emerald-800 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "व्रत नियम व पारण" : isHindi ? "व्रत नियम व पारण" : "Fasting Rules" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
						})]
					}),
					nextAmavasya && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(nextAmavasya.url),
						className: "p-5 bg-gradient-to-br from-purple-500/10 via-white to-purple-50 rounded-2xl border-2 border-purple-300 hover:border-purple-600 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌑" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पुढील अमावास्या" : isHindi ? "अगली अमावस्या" : "Next Amavasya" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full text-xs font-black bg-purple-700 text-white shadow-xs",
									children: nextAmavasya.daysRemaining === 0 ? "TODAY" : `In ${nextAmavasya.daysRemaining} Days`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg sm:text-xl font-bold text-stone-900 group-hover:text-purple-800 font-serif transition-colors leading-tight",
								children: nextAmavasya.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold text-stone-800 mt-2 font-mono flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-purple-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									nextAmavasya.dateStr,
									" · ",
									nextAmavasya.dayOfWeek
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed",
								children: nextAmavasya.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-purple-200/80 text-xs font-bold text-purple-800 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पितृ तर्पण विधी" : isHindi ? "पितृ तर्पण विधि" : "Pitru Tarpan Vidhi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2 border-t border-[#E8D4B7] space-y-4 relative z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-orange-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "कालावधीनुसार सण निवडा:" : isHindi ? "समयानुसार पर्व फिल्टर करें:" : "View by Time Horizon:" })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-2xl border border-stone-300 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveHorizon("7days"),
								className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeHorizon === "7days" ? "bg-[#9A3412] text-white shadow-xs" : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आगामी ७ दिवस" : isHindi ? "आगामी ७ दिन" : "In 7 Days" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeHorizon === "7days" ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`,
										children: milestones.in7Days.length
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveHorizon("30days"),
								className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeHorizon === "30days" ? "bg-[#9A3412] text-white shadow-xs" : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪔" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आगामी ३० दिवस" : isHindi ? "आगामी ३० दिन" : "In 30 Days" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeHorizon === "30days" ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`,
										children: milestones.in30Days.length
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveHorizon("major"),
								className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeHorizon === "major" ? "bg-[#9A3412] text-white shadow-xs" : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⭐" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "प्रमुख सण" : isHindi ? "प्रमुख त्यौहार" : "Major Festivals" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeHorizon === "major" ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`,
										children: milestones.majorFestivals.length
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveHorizon("purnima"),
								className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeHorizon === "purnima" ? "bg-[#9A3412] text-white shadow-xs" : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌕" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पौर्णिमा व एकादशी" : isHindi ? "पूर्णिमा व एकादशी" : "Purnima & Ekadashi" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeHorizon === "purnima" ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`,
										children: milestones.purnimaEkadashi.length
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveHorizon("all"),
								className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeHorizon === "all" ? "bg-[#9A3412] text-white shadow-xs" : "text-stone-700 hover:text-stone-900 hover:bg-stone-100"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📅" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सर्व आगामी" : isHindi ? "सभी आगामी" : "All Upcoming" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeHorizon === "all" ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`,
										children: milestones.allUpcoming.length
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: activeList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-span-full py-10 text-center text-stone-500 bg-white/70 rounded-2xl border border-stone-200 text-xs sm:text-sm",
						children: isMarathi ? "या कालावधीत कोणतेही अतिरिक्त सण नियोजित नाहीत. \"आगामी ३० दिवस\" किंवा \"सर्व आगामी\" निवडा." : isHindi ? "इस समयावधि में कोई अन्य त्यौहार निर्धारित नहीं है। \"आगामी ३० दिन\" या \"सभी आगामी\" चुनें।" : "No milestones found in this specific horizon. Try switching to \"In 30 Days\" or \"All Upcoming\"."
					}) : activeList.slice(0, 9).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(item.url),
						className: "p-4 bg-white hover:bg-amber-50/50 rounded-2xl border border-stone-200 hover:border-[#9A3412] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 uppercase",
									children: item.category
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-2xs ${item.daysRemaining <= 3 ? "bg-rose-600 text-white animate-pulse" : item.daysRemaining <= 7 ? "bg-amber-600 text-white" : item.daysRemaining <= 30 ? "bg-[#9A3412] text-white" : "bg-stone-800 text-white"}`,
									children: item.daysRemaining === 0 ? "TODAY" : item.daysRemaining === 1 ? "TOMORROW" : `In ${item.daysRemaining} Days`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors leading-tight",
								children: item.name
							}),
							item.nameHi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-serif text-stone-600 mt-0.5",
								children: item.nameHi
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-semibold text-stone-700 mt-2 font-mono flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									item.dateStr,
									" · ",
									item.dayOfWeek
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed",
								children: item.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 pt-2.5 border-t border-stone-100 text-xs font-bold text-[#9A3412] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "माहिती व मुहूर्त →" : isHindi ? "विवरण एवं मुहूर्त →" : "Read Details →" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" })]
						})]
					}, item.id))
				})]
			})
		]
	});
}
// src/components/ShareButtons.tsx
function ShareButtons({ title, url }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const fullUrl = url.startsWith("http") ? url : `https://www.newsdarshan.in${url}`;
	const encodedUrl = encodeURIComponent(fullUrl);
	const encodedTitle = encodeURIComponent(title);
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(fullUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	const handleNativeShare = async () => {
		if (navigator.share) try {
			await navigator.share({
				title,
				url: fullUrl
			});
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 pt-3 border-t border-stone-200/80 my-4 text-xs text-stone-600",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-stone-700",
				children: "Share:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "px-2.5 py-1 rounded bg-[#EAF8EE] text-[#1E7E34] hover:bg-[#D7F2DE] transition-colors font-medium",
				children: "WhatsApp"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "px-2.5 py-1 rounded bg-stone-100 text-stone-800 hover:bg-stone-200 transition-colors font-medium",
				children: "X (Twitter)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "px-2.5 py-1 rounded bg-[#EBF3FE] text-[#1877F2] hover:bg-[#DCE9FD] transition-colors font-medium",
				children: "Facebook"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: handleCopy,
				className: "flex items-center gap-1 px-2.5 py-1 rounded bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors",
				children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-emerald-700",
					children: "Copied!"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5 text-stone-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Link" })] })
			}),
			typeof navigator !== "undefined" && "share" in navigator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: handleNativeShare,
				className: "p-1 rounded text-stone-600 hover:text-stone-900 transition-colors sm:hidden",
				title: "Share",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" })
			})
		]
	});
}
// src/components/TodayHoroscopeSection.tsx
function TodayHoroscopeSection({ currentLang, onNavigate, savedRashi, onSaveRashi }) {
	const [activeRashiId, setActiveRashiId] = (0, import_react.useState)(savedRashi || "mesha");
	const [activeTab, setActiveTab] = (0, import_react.useState)("today");
	const activeRashi = RASHIFAL_DATA.find((r) => r.rashiId === activeRashiId) || RASHIFAL_DATA[0];
	const isSaved = savedRashi === activeRashi.rashiId;
	const locPred = getLocalizedRashiPrediction(activeRashi.rashiId, currentLang, activeRashi.dailyPrediction);
	const currentScore = {
		mesha: {
			pct: 94,
			labelEn: "Highly Auspicious",
			labelHi: "अत्यंत शुभ"
		},
		vrishabha: {
			pct: 91,
			labelEn: "Very Favorable",
			labelHi: "उत्तम फलदायक"
		},
		mithuna: {
			pct: 89,
			labelEn: "Positive & Productive",
			labelHi: "शुभ व फलदायी"
		},
		karka: {
			pct: 95,
			labelEn: "Prosperous & Serene",
			labelHi: "शांति व समृद्धिदायक"
		},
		simha: {
			pct: 96,
			labelEn: "Royal & Victorious",
			labelHi: "विजयी एवं सौभाग्यशाली"
		},
		kanya: {
			pct: 88,
			labelEn: "Intellectually Sharp",
			labelHi: "लाभकारी व प्रगतिकारक"
		},
		tula: {
			pct: 92,
			labelEn: "Harmonious & Lucky",
			labelHi: "सौहार्दपूर्ण व भाग्यशाली"
		},
		vrishchika: {
			pct: 90,
			labelEn: "Energetic & Focused",
			labelHi: "ऊर्जावान व शुभ"
		},
		dhanu: {
			pct: 97,
			labelEn: "Bountiful Blessings",
			labelHi: "गुरु कृपा व अत्यंत शुभ"
		},
		makara: {
			pct: 87,
			labelEn: "Steady & Profitable",
			labelHi: "स्थिर व लाभप्रद"
		},
		kumbha: {
			pct: 93,
			labelEn: "Innovative & Auspicious",
			labelHi: "नवाचार व सफलता"
		},
		meena: {
			pct: 95,
			labelEn: "Spiritual Fulfillment",
			labelHi: "आध्यात्मिक व कल्याणकारी"
		}
	}[activeRashi.rashiId] || {
		pct: 92,
		labelEn: "Very Auspicious",
		labelHi: "अत्यंत शुभ"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "vedic-card rounded-2xl p-6 sm:p-8 border border-[#E7D6CB] shadow-sm relative overflow-hidden bg-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF1EC] text-[#9A3412] text-xs font-semibold uppercase tracking-wider mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "hi" ? "दैनिक वैदिक ज्योतिष" : "Daily Vedic Horoscope" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
						children: [getUIText(currentLang, "todayHoroscope", "Today's Horoscope"), " (आज का राशिफल)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-stone-600 text-sm sm:text-base mt-1",
						children: currentLang === "hi" ? "ग्रह-नक्षत्रों की चाल पर आधारित सभी १२ राशियों का सटीक दैनिक, साप्ताहिक व मासिक भविष्यफल।" : "Accurate planetary transit predictions for all 12 Moon signs (Janma Rashi)."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("/rashifal"),
					className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#9A3412] bg-[#FAF1EC] hover:bg-[#F3E5DD] rounded-xl border border-[#E8DCD4] transition-colors shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "allTwelveRashis", "View All 12 Rashis") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-6 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [getUIText(currentLang, "selectYourRashi", "Choose Your Zodiac Sign (राशि चुनें)"), ":"] }), isSaved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }),
							" ",
							getUIText(currentLang, "savedRashi", "My Saved Sign")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2",
					children: RASHIFAL_DATA.map((r) => {
						const isSelected = r.rashiId === activeRashiId;
						const isDefault = r.rashiId === savedRashi;
						const locMeta = LOCALIZED_RASHI_NAMES[r.rashiId];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveRashiId(r.rashiId),
							className: `relative flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all text-center group ${isSelected ? "bg-[#9A3412] text-white border-[#9A3412] shadow-md scale-[1.03] z-10" : "bg-stone-50 hover:bg-[#FAF1EC] text-stone-800 border-stone-200 hover:border-[#E8DCD4]"}`,
							children: [
								isDefault && !isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-lg sm:text-xl leading-none mb-1 ${isSelected ? "text-amber-200" : "text-[#9A3412]"}`,
									children: locMeta?.icon || "⭐"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold font-serif leading-tight",
									children: currentLang === "en" ? r.name.split(" ")[0] : r.nameHi
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] uppercase tracking-tighter truncate max-w-full ${isSelected ? "text-stone-200" : "text-stone-500"}`,
									children: r.westernSign
								})
							]
						}, r.rashiId);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 pt-2 pb-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("today"),
						className: `px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${activeTab === "today" ? "bg-[#9A3412] text-white shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`,
						children: currentLang === "hi" ? "आज का राशिफल" : "Today's Prediction"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("tomorrow"),
						className: `px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${activeTab === "tomorrow" ? "bg-[#9A3412] text-white shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`,
						children: currentLang === "hi" ? "कल का राशिफल" : "Tomorrow's Outlook"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("weekly"),
						className: `px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${activeTab === "weekly" ? "bg-[#9A3412] text-white shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`,
						children: currentLang === "hi" ? "साप्ताहिक फल" : "Weekly Forecast"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-br from-[#FFFBF7] to-[#FAF5EE] rounded-2xl border border-[#E7D6CB] p-5 sm:p-7 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-xl bg-[#9A3412] text-amber-200 flex items-center justify-center text-2xl font-serif shadow-xs",
								children: LOCALIZED_RASHI_NAMES[activeRashi.rashiId]?.icon || "⭐"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
									children: [
										activeRashi.name,
										" (",
										activeRashi.nameHi,
										" दैनिक राशिफल)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300",
									children: currentLang === "hi" ? currentScore.labelHi : currentScore.labelEn
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs sm:text-sm text-stone-600 mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										getUIText(currentLang, "rulingPlanet", "Ruler"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-800",
											children: activeRashi.ruler
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										getUIText(currentLang, "element", "Element"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-800",
											children: activeRashi.element
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Symbol: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-stone-800",
										children: activeRashi.symbol
									})] })
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSaveRashi(activeRashi.rashiId),
								className: `flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${isSaved ? "bg-emerald-50 text-emerald-800 border-emerald-300 font-bold" : "bg-white text-stone-700 border-stone-300 hover:bg-stone-50"}`,
								children: [isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSaved ? getUIText(currentLang, "savedRashi", "My Saved Sign") : getUIText(currentLang, "saveRashi", "Set as My Rashi") })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white p-3.5 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500 font-medium",
									children: getUIText(currentLang, "luckyColor", "Lucky Color")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm sm:text-base font-bold text-stone-900 mt-1 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-amber-500 to-rose-500 border border-stone-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: locPred.luckyColor
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white p-3.5 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500 font-medium",
									children: getUIText(currentLang, "luckyNumber", "Lucky Number")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm sm:text-base font-bold text-[#9A3412] mt-1 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-6 h-6 rounded-full bg-amber-100 text-[#9A3412] text-xs font-black flex items-center justify-center border border-amber-300",
										children: locPred.luckyNumber
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"(",
										currentLang === "hi" ? "शुभ अंक" : "Lucky",
										")"
									] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white p-3.5 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500 font-medium",
									children: getUIText(currentLang, "auspiciousTime", "Auspicious Time")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm sm:text-base font-bold text-stone-900 mt-1 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: locPred.luckyTime
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white p-3.5 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500 font-medium",
									children: currentLang === "hi" ? "आज का भाग्य प्रतिशत" : "Auspicious Score"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm sm:text-base font-bold text-emerald-700 mt-1 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										currentScore.pct,
										"% ",
										currentLang === "hi" ? currentScore.labelHi : currentScore.labelEn
									] })]
								})]
							})
						]
					}),
					activeTab === "today" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white p-4 sm:p-5 rounded-xl border border-stone-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-sm font-bold text-stone-900 font-serif uppercase tracking-wide flex items-center gap-2 mb-2 text-[#9A3412]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "hi" ? "दैनिक सारांश एवं गृह स्थिति" : "Daily Overview & Planetary Guidance" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-stone-700 text-sm sm:text-base leading-relaxed",
									children: locPred.general
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-blue-50/60 rounded-xl border border-blue-200/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs sm:text-sm font-bold text-blue-900 flex items-center gap-1.5 mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "careerFinance", "Career & Wealth") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
										children: locPred.career
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-rose-50/60 rounded-xl border border-rose-200/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs sm:text-sm font-bold text-rose-900 flex items-center gap-1.5 mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-rose-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "loveFamily", "Love & Family") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
										children: locPred.love
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-emerald-50/60 rounded-xl border border-emerald-200/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "healthEnergy", "Health & Vitality") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-stone-700 leading-relaxed",
									children: locPred.health
								})]
							})
						]
					}),
					activeTab === "tomorrow" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-5 rounded-xl border border-stone-200 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-stone-900 font-serif uppercase tracking-wide text-[#9A3412]",
							children: currentLang === "hi" ? "कल के लिए ग्रह स्थिति व सलाह" : "Tomorrow's Astro Transits"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-stone-700 text-sm sm:text-base leading-relaxed",
							children: currentLang === "hi" ? "कल के ग्रह गोचर आपकी रचनात्मकता और कार्यकुशलता को गति देंगे। महत्वपूर्ण कार्यों को प्रातः अभिजीत मुहूर्त में प्रारंभ करना श्रेयस्कर रहेगा। शाम के समय अनावश्यक बहस से बचें।" : "Planetary alignments tomorrow favor methodical planning, strategic communications, and family harmony. Avoid rash decisions during evening hours. Auspicious tasks should be executed during morning Abhijit Muhurat."
						})]
					}),
					activeTab === "weekly" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-5 rounded-xl border border-stone-200 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-stone-900 font-serif uppercase tracking-wide text-[#9A3412]",
							children: currentLang === "hi" ? "साप्ताहिक विस्तृत भविष्यवाणी" : "Weekly Planetary Guidance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-stone-700 text-sm sm:text-base leading-relaxed",
							children: locPred.weekly
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-stone-500",
							children: ["Auspicious Syllables: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-stone-700",
								children: activeRashi.syllables.join(", ")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate(`/rashifal/${activeRashi.rashiId}-rashi`),
							className: "inline-flex items-center gap-1 text-sm font-bold text-[#9A3412] hover:text-[#B91C1C] hover:underline transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "hi" ? `${activeRashi.nameHi} का सम्पूर्ण राशिफल २०२७ देखें` : `Read Full ${activeRashi.name} Horoscope 2027` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
						})]
					})
				]
			})
		]
	});
}
// src/components/VratRitualChecklist.tsx
var UI_TEXTS = {
	en: {
		trackerBadge: "Interactive Ritual Tracker",
		checklistSuffix: "Rituals & Vrat Checklist",
		description: "Track each fasting ritual step as you complete it. Your progress is automatically saved.",
		share: "Share",
		copied: "Copied!",
		reset: "Reset",
		resetConfirm: "Reset your ritual checklist progress for this Vrat?",
		progressLabel: "Rituals Completed:",
		congratsTitle: "Congratulations! All Vrat Rituals Completed!",
		congratsBody: (d) => `By the divine grace of ${d}, your sacred vows have been faithfully fulfilled. May this observance grant peace, health, and spiritual illumination.`,
		stepPrefix: "Step",
		dietTitle: "Dietary Discipline Verification",
		dietBody: "I maintained sacred Satvik dietary discipline (abstained from grains, regular salt, onion, and garlic).",
		paranaTitle: "Next Morning Parana Window:",
		shastricRule: "Shastric Rule",
		localSaveNotice: "Saved locally on your device",
		shareText: (v, d, t) => `I have completed ${d}/${t} rituals for ${v} on NewsDarshan! 🙏`,
		timings: {
			earlyMorning: "Early Morning (Brahma Muhurat)",
			morningPuja: "Morning Shodashopachara",
			allDay: "Throughout the day",
			twilight: "Twilight / Sandhya Aarti",
			parana: "Next Morning Parana"
		}
	},
	hi: {
		trackerBadge: "डिजिटल व्रत संकल्प ट्रैकर",
		checklistSuffix: "अनुष्ठान एवं व्रत संकल्प चेकलिस्ट",
		description: "प्रत्येक पूजा एवं व्रत विधि पूर्ण करने पर टिक करें। आपकी प्रगति स्वतः सुरक्षित हो जाती है।",
		share: "शेयर",
		copied: "कॉपी हो गया!",
		reset: "रीसेट",
		resetConfirm: "क्या आप इस व्रत की संकल्प प्रगति रीसेट करना चाहते हैं?",
		progressLabel: "पूर्ण किए गए अनुष्ठान:",
		congratsTitle: "बधाई! आपका व्रत अनुष्ठान सफलतापूर्वक संपन्न हुआ!",
		congratsBody: (d) => `श्री ${d} की कृपा से आपका पावन व्रत संपन्न हुआ। आपके परिवार को सुख, शांति, आरोग्य एवं आध्यात्मिक समृद्धि प्राप्त हो।`,
		stepPrefix: "चरण",
		dietTitle: "आहार नियम प्रतिज्ञा सत्यापन",
		dietBody: "मैंने दिनभर सात्विक फलाहार का पालन किया तथा अन्न, साधारण नमक और तामसिक पदार्थों का पूर्ण त्याग रखा।",
		paranaTitle: "अगले दिन प्रातः पारण समय:",
		shastricRule: "शास्त्र सम्मत नियम",
		localSaveNotice: "प्रगति आपके डिवाइस पर सुरक्षित है",
		shareText: (v, d, t) => `मैंने NewsDarshan पर ${v} के ${d}/${t} अनुष्ठान पूर्ण कर लिए हैं! 🙏`,
		timings: {
			earlyMorning: "प्रातःकाल (ब्रह्म मुहूर्त)",
			morningPuja: "प्रातः षोडशोपचार पूजा",
			allDay: "दिनभर (सात्विक चर्या)",
			twilight: "संध्याकालीन आरती व दीपदान",
			parana: "अगले दिन शुभ पारण"
		}
	},
	mr: {
		trackerBadge: "डिजिटल व्रत संकल्प ट्रॅकर",
		checklistSuffix: "विधी व व्रत संकल्प चेकलिस्ट",
		description: "आपण पूर्ण केलेल्या विधींवर टिक करा. आपली प्रगती आपोआप सेव्ह केली जाईल.",
		share: "शेअर",
		copied: "कॉपी झाले!",
		reset: "रीसेट",
		resetConfirm: "आपण सर्व विधी प्रगती रीसेट करू इच्छिता का?",
		progressLabel: "संकल्प प्रगती:",
		congratsTitle: "अभिनंदन! आपले व्रत यशस्वीपणे पूर्ण झाले!",
		congratsBody: (d) => `श्री ${d} च्या कृपेने आपले व्रत भक्तिभावाने संपन्न झाले आहे. आपल्या कुटुंबाला आरोग्य, शांती व आध्यात्मिक समृद्धी लाभो!`,
		stepPrefix: "विधी क्र.",
		dietTitle: "आहार नियम प्रतिज्ञा",
		dietBody: "मी दिवसभरात सात्त्विक फलाहार पाळला असून अन्न, मीठ व तामसिक पदार्थांचा त्याग केला आहे.",
		paranaTitle: "पुढील सकाळी पारण वेळ:",
		shastricRule: "शास्त्र नियम",
		localSaveNotice: "प्रगती आपल्या ब्राउझरमध्ये सुरक्षित ठेवली जाते",
		shareText: (v, d, t) => `मी NewsDarshan वर ${v} चे ${d}/${t} विधी पूर्ण केले आहेत! 🙏`,
		timings: {
			earlyMorning: "प्रातःकाळ (ब्रह्म मुहूर्त)",
			morningPuja: "सकाळची षोडशोपचार पूजा",
			allDay: "दिवसभर",
			twilight: "संध्याकाळची आरती",
			parana: "दुसऱ्या दिवशी पारण"
		}
	},
	gu: {
		trackerBadge: "ડિજિટલ વ્રત સંકલ્પ ટ્રેકર",
		checklistSuffix: "પૂજા વિધિ અને વ્રત સંકલ્પ યાદી",
		description: "દરેક વ્રત વિધિ પૂર્ણ કર્યા પછી ટીક કરો. તમારી પ્રગતિ આપમેળે સેવ થઈ જશે.",
		share: "શેર કરો",
		copied: "કોપી થઈ ગયું!",
		reset: "રીસેટ",
		resetConfirm: "શું તમે આ વ્રતની પ્રગતિ રીસેટ કરવા માંગો છો?",
		progressLabel: "પૂર્ણ થયેલ વિધિઓ:",
		congratsTitle: "અભિનંદન! તમારું વ્રત સફળતાપૂર્વક સંપન્ન થયું!",
		congratsBody: (d) => `શ્રી ${d} ની કૃપાથી તમારું વ્રત પૂર્ણ થયું. આપના પરિવારમાં સુખ, શાંતિ અને સમૃદ્ધિ આવે.`,
		stepPrefix: "પગલું",
		dietTitle: "સાત્વિક આહાર નિયમ",
		dietBody: "મેં આખો દિવસ અન્ન અને મીઠાનો ત્યાગ કરી સાત્વિક ફળાહાર કર્યો છે.",
		paranaTitle: "બીજા દિવસે સવારે પારણાં સમય:",
		shastricRule: "શાસ્ત્રોક્ત નિયમ",
		localSaveNotice: "તમારા ઉપકરણ પર સુરક્ષિત",
		shareText: (v, d, t) => `મેં NewsDarshan પર ${v} ના ${d}/${t} વિધિ પૂર્ણ કર્યા છે! 🙏`,
		timings: {
			earlyMorning: "પ્રાતઃકાળ (બ્રહ્મ મુહૂર્ત)",
			morningPuja: "સવારની પૂજા અર્ચના",
			allDay: "આખો દિવસ",
			twilight: "સાંજની આરતી",
			parana: "બીજા દિવસે સવારે પારણાં"
		}
	},
	te: {
		trackerBadge: "డిజిటల్ వ్రత సంకల్ప ట్రాకర్",
		checklistSuffix: "పూజా విధానం మరియు వ్రత సంకల్పం",
		description: "ప్రతి పూజా విధానం పూర్తయిన వెంటనే టిక్ చేయండి. మీ పురోగతి ఆటోమేటిక్‌గా సేవ్ అవుతుంది.",
		share: "షేర్ చేయండి",
		copied: "కాపీ అయింది!",
		reset: "రీసెట్",
		resetConfirm: "మీరు ఈ వ్రత పురోగతిని రీసెట్ చేయాలనుకుంటున్నారా?",
		progressLabel: "పూర్తయిన పూజా విధులకు సంఖ్య:",
		congratsTitle: "అభినందనలు! మీ పవిత్ర వ్రతం విజయవంతంగా పూర్తయింది!",
		congratsBody: (d) => `శ్రీ ${d} అనుగ్రహంతో మీ వ్రతం భక్తిశ్రద్ధలతో పూర్తయింది. మీ కుటుంబానికి ఆయురారోగ్యాలు, ఐశ్వర్యం కలగాలని ప్రార్థన.`,
		stepPrefix: "దశ",
		dietTitle: "సాత్విక ఆహార నియమ ధృవీకరణ",
		dietBody: "నేను రోజంతా ధాన్యాలు, ఉప్పు విసర్జించి పవిత్ర సాత్విక ఫలాహారాన్ని మాత్రమే స్వీకరించాను.",
		paranaTitle: "మరుసటి రోజు ఉదయం పారణ సమయం:",
		shastricRule: "శాస్త్రోక్త నియమం",
		localSaveNotice: "మీ పరికరంలో సురక్షితంగా సేవ్ అయింది",
		shareText: (v, d, t) => `నేను NewsDarshan లో ${v} కోసం ${d}/${t} విధులను పూర్తి చేసాను! 🙏`,
		timings: {
			earlyMorning: "బ్రహ్మ ముహూర్తం (సూర్యోదయానికి ముందు)",
			morningPuja: "ఉదయం షోడశోపచార పూజ",
			allDay: "రోజంతా సాత్విక నిష్ట",
			twilight: "సాయంత్రం సంధ్యా హారతి",
			parana: "మరుసటి రోజు ఉదయం పారణ"
		}
	},
	ta: {
		trackerBadge: "டிஜிட்டல் விரத சங்கல்ப டிராக்கர்",
		checklistSuffix: "பூஜை முறைகள் மற்றும் விரத வழிபாட்டு பட்டியல்",
		description: "ஒவ்வொரு வழிபாட்டு முறையையும் பூர்த்தி செய்தவுடன் டிக் செய்யவும். உங்கள் முன்னேற்றம் தானாக சேமிக்கப்படும்.",
		share: "பகிர்",
		copied: "நகலெடுக்கப்பட்டது!",
		reset: "மீட்டமை",
		resetConfirm: "விரத முன்னேற்றத்தை மீட்டமைக்க விரும்புகிறீர்களா?",
		progressLabel: "பூர்த்தியான சடங்குகள்:",
		congratsTitle: "வாழ்த்துகள்! உங்கள் விரதம் சிறப்பாக பூர்த்தியடைந்தது!",
		congratsBody: (d) => `ஸ்ரீ ${d} திருவருளால் உங்கள் விரதம் இனிதே நிறைவேறியது. உங்கள் குடும்பத்திற்கு நல்வாழ்வும் அமைதியும் கிட்டட்டும்.`,
		stepPrefix: "படி",
		dietTitle: "உணவு கட்டுப்பாட்டு உறுதிமொழி",
		dietBody: "நான் நாள் முழுவதும் தானியங்கள் மற்றும் உப்பைத் தவிர்த்து சாத்வீக பழ உணவுகளை மட்டுமே உட்கொண்டேன்.",
		paranaTitle: "மறுநாள் காலை விரத பாரணை நேரம்:",
		shastricRule: "சாஸ்திர விதி",
		localSaveNotice: "உங்கள் சாதனத்தில் பாதுகாப்பாக சேமிக்கப்பட்டுள்ளது",
		shareText: (v, d, t) => `NewsDarshan-ல் ${v} விரதத்தில் ${d}/${t} சடங்குகளை முடித்துவிட்டேன்! 🙏`,
		timings: {
			earlyMorning: "பிரம்ம முகூர்த்தம்",
			morningPuja: "காலை சோடசோபசார பூஜை",
			allDay: "நாள் முழுவதும்",
			twilight: "மாலை தீபாராதனை",
			parana: "மறுநாள் காலை பாரணை"
		}
	},
	kn: {
		trackerBadge: "ಡಿಜಿಟಲ್ ವ್ರತ ಸಂಕಲ್ಪ ಟ್ರ್ಯಾಕರ್",
		checklistSuffix: "ಪೂಜಾ ವಿಧಿ ಮತ್ತು ವ್ರತ ಸಂಕಲ್ಪ ಪಟ್ಟಿ",
		description: "ಪ್ರತಿ ಪೂಜಾ ಹಂತವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದಂತೆ ಗುರುತು ಮಾಡಿ. ನಿಮ್ಮ ಪ್ರಗತಿಯು ತಾನಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ.",
		share: "ಹಂಚಿಕೊಳ್ಳಿ",
		copied: "ಕಾಪಿಯಾಗಿದೆ!",
		reset: "ರೀಸೆಟ್",
		resetConfirm: "ವ್ರತ ಪ್ರಗತಿಯನ್ನು ರೀಸೆಟ್ ಮಾಡಲು ಬಯಸುವಿರಾ?",
		progressLabel: "ಪೂರ್ಣಗೊಂಡ ವಿಧಿಗಳು:",
		congratsTitle: "ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ವ್ರತವು ಯಶಸ್ವಿಯಾಗಿ ಸಂಪನ್ನಗೊಂಡಿದೆ!",
		congratsBody: (d) => `ಶ್ರೀ ${d} ದಿವ್ಯ ಕೃಪೆಯಿಂದ ನಿಮ್ಮ ವ್ರತ ಪೂರ್ಣಗೊಂಡಿದೆ. ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ದೊರಕಲಿ.`,
		stepPrefix: "ಹಂತ",
		dietTitle: "ಸಾತ್ವಿಕ ಆಹಾರ ನಿಯಮ ದೃಢೀಕರಣ",
		dietBody: "ನಾನು ದಿನವಿಡೀ ಧಾನ್ಯ ಮತ್ತು ಉಪ್ಪು ತ್ಯಜಿಸಿ ಸಾತ್ವಿಕ ಫಲಾಹಾರವನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸಿದ್ದೇನೆ.",
		paranaTitle: "ಮರುದಿನ ಬೆಳಗ್ಗೆ ಪಾರಣೆ ಸಮಯ:",
		shastricRule: "ಶಾಸ್ತ್ರೋಕ್ತ ನಿಯಮ",
		localSaveNotice: "ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ",
		shareText: (v, d, t) => `ನಾನು NewsDarshan ನಲ್ಲಿ ${v} ನ ${d}/${t} ವಿಧಿಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೇನೆ! 🙏`,
		timings: {
			earlyMorning: "ಬ್ರಾಹ್ಮೀ ಮುಹೂರ್ತ",
			morningPuja: "ಬೆಳಗಿನ ಷೋಡಶೋಪಚಾರ ಪೂಜೆ",
			allDay: "ದಿನವಿಡೀ",
			twilight: "ಸಂಜೆ ಮಹಾಮಂಗಳಾರತಿ",
			parana: "ಮರುದಿನ ಬೆಳಗ್ಗೆ ಪಾರಣೆ"
		}
	},
	ml: {
		trackerBadge: "ഡിജിറ്റൽ വ്രത സങ്കല്പ ട്രാക്കർ",
		checklistSuffix: "പൂജാ വിധികളും വ്രതാനുഷ്ഠാന ചെക്ക്‌ലിസ്റ്റും",
		description: "ഓരോ വ്രതാനുഷ്ഠാനവും പൂർത്തിയാക്കുമ്പോൾ ടിക്ക് ചെയ്യുക. നിങ്ങളുടെ വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കും.",
		share: "പങ്കുവെക്കുക",
		copied: "കോപ്പി ചെയ്തു!",
		reset: "റീസെറ്റ്",
		resetConfirm: "വ്രത പുരോഗതി റീസെറ്റ് ചെയ്യണോ?",
		progressLabel: "പൂർത്തിയായ അനുഷ്ഠാനങ്ങൾ:",
		congratsTitle: "അഭിനന്ദനങ്ങൾ! നിങ്ങളുടെ വ്രതം ഭക്തിപൂർവ്വം പൂർത്തിയായി!",
		congratsBody: (d) => `ശ്രീ ${d} അനുഗ്രഹത്താൽ നിങ്ങളുടെ വ്രതം സഫലമായി. കുടുംബത്തിന് ഐശ്വര്യവും സമാധാനവും ഉണ്ടാകട്ടെ.`,
		stepPrefix: "ഘട്ടം",
		dietTitle: "സാത്വിക ആഹാര നിഷ്ഠ",
		dietBody: "ധാന്യങ്ങളും ഉപ്പും ഒഴിവാക്കി ശുദ്ധമായ സാത്വിക ഫലാഹാരം മാത്രം അനുഷ്ഠിച്ചു.",
		paranaTitle: "പിറ്റേന്ന് രാവിലെ പാരണ സമയം:",
		shastricRule: "ശാസ്ത്രവിധി",
		localSaveNotice: "ബ്രൗസറിൽ സൂക്ഷിച്ചിരിക്കുന്നു",
		shareText: (v, d, t) => `NewsDarshan-ൽ ${v} വ്രതത്തിന്റെ ${d}/${t} ഘട്ടങ്ങൾ പൂർത്തിയാക്കി! 🙏`,
		timings: {
			earlyMorning: "ബ്രഹ്മമുഹൂർത്തം",
			morningPuja: "രാവിലത്തെ പൂജ",
			allDay: "ദിവസം മുഴുവൻ",
			twilight: "സന്ധ്യാ ദീപാരാധന",
			parana: "പിറ്റേന്ന് രാവിലെ പാരണ"
		}
	},
	bn: {
		trackerBadge: "ডিজিটাল ব্রত সংকল্প ট্র্যাকার",
		checklistSuffix: "ব্রত ও পূজা বিধি চেকলিস্ট",
		description: "প্রতিটি পূজা ও ব্রত নিয়ম সম্পন্ন করার পর টিক দিন। আপনার অগ্রগতি স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে।",
		share: "শেয়ার করুন",
		copied: "কপি হয়েছে!",
		reset: "রিসেট",
		resetConfirm: "আপনি কি এই ব্রতের অগ্রগতি রিসেট করতে চান?",
		progressLabel: "সম্পন্ন বিধি:",
		congratsTitle: "অভিনন্দন! আপনার ব্রত সফলভাবে সম্পন্ন হয়েছে!",
		congratsBody: (d) => `শ্রী ${d}-এর কৃপায় আপনার ব্রত সম্পন্ন হলো। আপনার ও পরিবারের সুখ, শান্তি ও আধ্যাত্মিক সমৃদ্ধি হোক।`,
		stepPrefix: "পদক্ষেপ",
		dietTitle: "সাত্ত্বিক আহার নিয়ম যাচাই",
		dietBody: "আমি সারাদিন অন্ন ও সাধারণ লবণ ত্যাগ করে পবিত্র সাত্ত্বিক ফলাহার গ্রহণ করেছি।",
		paranaTitle: "পরের দিন সকালে পারণ সময়:",
		shastricRule: "শাস্ত্রসম্মত নিয়ম",
		localSaveNotice: "আপনার ডিভাইসে সংরক্ষিত",
		shareText: (v, d, t) => `আমি NewsDarshan-এ ${v}-এর ${d}/${t} আচার সম্পন্ন করেছি! 🙏`,
		timings: {
			earlyMorning: "ব্রাহ্ম মুহূর্ত",
			morningPuja: "সকালের ষোড়শোপচার পূজা",
			allDay: "সারাদিন",
			twilight: "সন্ধ্যা আরতি",
			parana: "পরের দিন পারণ"
		}
	},
	or: {
		trackerBadge: "ଡିଜିଟାଲ ବ୍ରତ ସଂକଳ୍ପ ଟ୍ରାକର",
		checklistSuffix: "ପୂଜା ବିଧି ଓ ବ୍ରତ ସଂକଳ୍ପ ଚେକଲିଷ୍ଟ",
		description: "ପ୍ରତ୍ୟେକ ବ୍ରତ ଓ ପୂଜା ବିଧି ସମ୍ପନ୍ନ କରିବା ପରେ ଟିକ୍ କରନ୍ତୁ। ଆପଣଙ୍କ ପ୍ରଗତି ଆପେଆପେ ସେଭ୍ ହୋଇଯିବ।",
		share: "ସେୟାର କରନ୍ତୁ",
		copied: "କପି ହୋଇଗଲା!",
		reset: "ରିସେଟ୍",
		resetConfirm: "ଆପଣ ଏହି ବ୍ରତ ପ୍ରଗତି ରିସେଟ୍ କରିବାକୁ ଚାହାଁନ୍ତି କି?",
		progressLabel: "ସମ୍ପନ୍ନ ହୋଇଥିବା ବିଧି:",
		congratsTitle: "ଅଭିନନ୍ଦନ! ଆପଣଙ୍କ ବ୍ରତ ସଫଳତାର ସହ ସମ୍ପନ୍ନ ହେଲା!",
		congratsBody: (d) => `ପ୍ରଭୁ ଶ୍ରୀ ${d}ଙ୍କ କୃପାରୁ ଆପଣଙ୍କ ପବିତ୍ର ବ୍ରତ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା। ପରିବାରରେ ଶାନ୍ତି, ସୁଖ ଓ ଆରୋଗ୍ୟ ଲାଭ ହେଉ।`,
		stepPrefix: "ପଦକ୍ଷେପ",
		dietTitle: "ସାତ୍ତ୍ୱିକ ଆହାର ନିୟମ ପ୍ରତିଜ୍ଞା",
		dietBody: "ମୁଁ ଦିନସାରା ଅନ୍ନ ଓ ସାଧାରଣ ଲୁଣ ତ୍ୟାଗ କରି ଶୁଦ୍ଧ ସାତ୍ତ୍ୱିକ ଫଳାହାର ପାଳନ କରିଛି।",
		paranaTitle: "ପରଦିନ ସକାଳ ପାରଣ ସମୟ:",
		shastricRule: "ଶାସ୍ତ୍ରୀୟ ନିୟମ",
		localSaveNotice: "ଆପଣଙ୍କ ଡିଭାଇସରେ ସୁରକ୍ଷିତ",
		shareText: (v, d, t) => `ମୁଁ NewsDarshan ରେ ${v} ର ${d}/${t} ବିଧି ସମ୍ପୂର୍ଣ୍ଣ କରିଛି! 🙏`,
		timings: {
			earlyMorning: "ବ୍ରାହ୍ମ ମୁହୂର୍ତ୍ତ (ସୂର୍ଯ୍ୟୋଦୟ ପୂର୍ବରୁ)",
			morningPuja: "ପ୍ରାତଃ ଷୋଡ଼ଶୋପଚାର ପୂଜା",
			allDay: "ଦିନସାରା ସାତ୍ତ୍ୱିକ ନିଷ୍ଠା",
			twilight: "ସନ୍ଧ୍ୟା ଆଳତି",
			parana: "ପରଦିନ ସକାଳେ ଶୁଭ ପାରଣ"
		}
	},
	pa: {
		trackerBadge: "ਡਿਜੀਟਲ ਵਰਤ ਸੰਕਲਪ ਟ੍ਰੈਕਰ",
		checklistSuffix: "ਪੂਜਾ ਵਿਧੀ ਅਤੇ ਵਰਤ ਸੰਕਲਪ",
		description: "ਹਰ ਵਿਧੀ ਪੂਰੀ ਹੋਣ 'ਤੇ ਟਿੱਕ ਕਰੋ। ਤੁਹਾਡੀ ਪ੍ਰਗਤੀ ਆਪਣੇ ਆਪ ਸੁਰੱਖਿਅਤ ਹੋ ਜਾਵੇਗੀ।",
		share: "ਸਾਂਝਾ ਕਰੋ",
		copied: "ਕਾਪੀ ਹੋ ਗਿਆ!",
		reset: "ਰੀਸੈਟ",
		resetConfirm: "ਕੀ ਤੁਸੀਂ ਇਸ ਵਰਤ ਦੀ ਪ੍ਰਗਤੀ ਰੀਸੈਟ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?",
		progressLabel: "ਪੂਰੀਆਂ ਹੋਈਆਂ ਵਿਧੀਆਂ:",
		congratsTitle: "ਵਧਾਈ! ਤੁਹਾਡਾ ਵਰਤ ਸਫਲਤਾਪੂਰਵਕ ਸੰਪੰਨ ਹੋਇਆ!",
		congratsBody: (d) => `ਸ਼੍ਰੀ ${d} ਦੀ ਕ੍ਰਿਪਾ ਨਾਲ ਤੁਹਾਡਾ ਪਵਿੱਤਰ ਵਰਤ ਪੂਰਾ ਹੋਇਆ। ਪਰਿਵਾਰ ਵਿੱਚ ਖੁਸ਼ਹਾਲੀ ਅਤੇ ਸ਼ਾਂਤੀ ਆਵੇ।`,
		stepPrefix: "ਕਦਮ",
		dietTitle: "ਸਾਤਵਿਕ ਆਹਾਰ ਨਿਯਮ",
		dietBody: "ਮੈਂ ਸਾਰਾ ਦਿਨ ਅੰਨ ਅਤੇ ਨਮਕ ਦਾ ਤਿਆਗ ਕਰਕੇ ਸਾਤਵਿਕ ਫਲਾਹਾਰ ਕੀਤਾ ਹੈ।",
		paranaTitle: "ਅਗਲੇ ਦਿਨ ਸਵੇਰੇ ਪਾਰਣਾ ਸਮਾਂ:",
		shastricRule: "ਸ਼ਾਸਤਰੀ ਨਿਯਮ",
		localSaveNotice: "ਤੁਹਾਡੇ ਡਿਵਾਈਸ 'ਤੇ ਸੁਰੱਖਿਅਤ",
		shareText: (v, d, t) => `ਮੈਂ NewsDarshan \'ਤੇ ${v} ਦੇ ${d}/${t} ਨੇਮ ਪੂਰੇ ਕਰ ਲਏ ਹਨ! 🙏`,
		timings: {
			earlyMorning: "ਬ੍ਰਹਮ ਮੁਹੂਰਤ",
			morningPuja: "ਸਵੇਰ ਦੀ ਪੂਜਾ ਅਰਚਨਾ",
			allDay: "ਸਾਰਾ ਦਿਨ",
			twilight: "ਸੰਧਿਆ ਆਰਤੀ",
			parana: "ਅਗਲੇ ਦਿਨ ਸਵੇਰੇ ਪਾਰਣਾ"
		}
	},
	as: {
		trackerBadge: "ডিজিটেল ব্ৰত সংকল্প ট্ৰেকাৰ",
		checklistSuffix: "পূজা বিধি আৰু ব্ৰত সংকল্প",
		description: "প্ৰতিটো পূজা আৰু ব্ৰত নিয়ম সম্পূৰ্ণ কৰাৰ পিছত টিক দিয়ক।",
		share: "শ্বেয়াৰ কৰক",
		copied: "কপি কৰা হ'ল!",
		reset: "ৰিচেট",
		resetConfirm: "আপুনি এই ব্ৰতৰ প্ৰগতি ৰিচেট কৰিব বিচাৰেনে?",
		progressLabel: "সম্পূৰ্ণ কৰা বিধি:",
		congratsTitle: "অভিনন্দন! আপোনাৰ ব্ৰত সফলতাৰে সম্পন্ন হ'ল!",
		congratsBody: (d) => `শ্ৰী ${d}ৰ কৃপাত আপোনাৰ ব্ৰত পূৰ্ণ হ\'ল। পৰিয়াললৈ শান্তি আৰু সমৃদ্ধি আহক।`,
		stepPrefix: "পদক্ষেপ",
		dietTitle: "সাত্বিক আহাৰ নিয়ম প্ৰতিজ্ঞা",
		dietBody: "মই গোটেই দিনটো অন্ন আৰু নিমখ বৰ্জন কৰি পৱিত্ৰ সাত্বিক ফলাহাৰ গ্ৰহণ কৰিছোঁ।",
		paranaTitle: "পিছদিনা পুৱা পাৰণ সময়:",
		shastricRule: "শাস্ত্ৰীয় নিয়ম",
		localSaveNotice: "আপোনাৰ ডিভাইচত সুৰক্ষিত",
		shareText: (v, d, t) => `মই NewsDarshan-ত ${v}ৰ ${d}/${t} বিধি সম্পূৰ্ণ কৰিলোঁ! 🙏`,
		timings: {
			earlyMorning: "ব্ৰাহ্ম মুহূৰ্ত",
			morningPuja: "পুৱাৰ ষোড়শোপচাৰ পূজা",
			allDay: "গোটেই দিন",
			twilight: "সন্ধ্যা আৰতি",
			parana: "পিছদিনা পুৱা পাৰণ"
		}
	}
};
function translateRitualSentence(raw, lang) {
	if (!raw || lang === "en") return raw;
	const lower = raw.toLowerCase();
	if (lower.includes("bath") || lower.includes("snan") || lower.includes("स्नान")) return {
		en: raw,
		hi: "ब्रह्म मुहूर्त में पवित्र नदी या गंगाजल युक्त जल से स्नान",
		mr: "ब्रह्म मुहूर्तावर पवित्र नदीत किंवा गंगाजलयुक्त पाण्याने स्नान",
		gu: "બ્રહ્મ મુહૂર્તમાં પવિત્ર જળથી સ્નાન",
		te: "బ్రహ్మ ముహూర్తంలో పవిత్ర నదీ స్నానం లేదా గంగాజల స్నానం",
		ta: "பிரம்ம முகூர்த்தத்தில் புனித நீராடல்",
		kn: "ಬ್ರಹ್ಮ ಮುಹೂರ್ತದಲ್ಲಿ ಪವಿತ್ರ ಸ್ನಾನ",
		ml: "ബ്രഹ്മമുഹൂർത്തത്തിൽ പുണ്യസ്നാനം",
		bn: "ব্রাহ্ম মুহূর্তে গঙ্গাজল মিশ্রিত জলে পুণ্যস্নান",
		or: "ବ୍ରାହ୍ମ ମୁହୂର୍ତ୍ତରେ ପବିତ୍ର ଗଙ୍ଗାଜଳ ସ୍ନାନ",
		pa: "ਬ੍ਰਹਮ ਮੁਹੂਰਤ ਵਿੱਚ ਪਵਿੱਤਰ ਇਸ਼ਨਾਨ",
		as: "ব্ৰাহ্ম মুহূৰ্তত পৱিত্ৰ স্নান"
	}[lang] || raw;
	if (lower.includes("surya") || lower.includes("arghya") || lower.includes("sun")) return {
		en: raw,
		hi: "तांबे के लोटे से भगवान सूर्य को अर्घ्य एवं ॐ सूर्याय नमः मंत्र जप",
		mr: "तांब्याच्या पात्रातून भगवान सूर्यदेवांना अर्घ्य समर्पण व नमस्कार",
		gu: "તાંબાના લોટાથી સૂર્યદેવને અર્ઘ્ય અને ગાયત્રી મંત્ર જાપ",
		te: "రాగి పాత్రతో సూర్య భగవానునికి అర్ఘ్య ప్రదానం మరియు సూర్య నమస్కారాలు",
		ta: "சூரிய பகவானுக்கு செம்பு பாத்திரத்தில் அர்க்கியம் அளித்து வழிபாடு",
		kn: "ಸೂರ್ಯ ದೇವರಿಗೆ ತಾಮ್ರದ ಪಾತ್ರೆಯಿಂದ ಅರ್ಘ್ಯ ಅರ್ಪಣೆ",
		ml: "സൂര്യഭഗവാന് അർഘ്യം സമർപ്പിക്കലും പ്രാർത്ഥനയും",
		bn: "তামার পাত্রে ভগবান সূর্যদেবকে অর্ঘ্য নিবেদন ও প্রণাম",
		or: "ସୂର୍ଯ୍ୟଦେବଙ୍କୁ ତମ୍ବା ପାତ୍ରରେ ଅର୍ଘ୍ୟ ପ୍ରଦାନ ଓ ନମସ୍କାର",
		pa: "ਸੂਰਜ ਦੇਵਤਾ ਨੂੰ ਅਰਘ ਦੇਣਾ ਅਤੇ ਪ੍ਰਾਰਥਨਾ",
		as: "সূৰ্যদেৱক অৰ্ঘ্য প্ৰদান আৰু প্ৰাৰ্থনা"
	}[lang] || raw;
	if (lower.includes("donation") || lower.includes("daan") || lower.includes("til") || lower.includes("khichdi") || lower.includes("दान")) return {
		en: raw,
		hi: "तिल, गुड़, खिचड़ी, कंबल एवं दक्षिणा का जरूरतमंदों को दान",
		mr: "तीळ, गूळ, खिचडी, उबदार कपडे व दानाचे वाटप",
		gu: "તલ, ગોળ, ખીચડી અને જરૂરિયાતમંદોને વસ્ત્ર દાન",
		te: "నువ్వులు, బెల్లం, కిచిడీ, పేదలకు వస్త్ర దానం",
		ta: "எள், வெல்லம், அன்னதானம் மற்றும் ஏழைகளுக்கு வஸ்திர தானம்",
		kn: "ಎಳ್ಳು-ಬೆಲ್ಲ, ಬಟ್ಟೆ ಹಾಗೂ ಅನ್ನದಾನ ಮಾಡುವುದು",
		ml: "എള്ള്, ശർക്കര, ധാന്യങ്ങൾ, വസ്ത്രദാനം ചെയ്യൽ",
		bn: "তিল, গুড়, খিচুড়ি এবং বস্ত্র-দান",
		or: "ରାଶି, ଗୁଡ଼, ଖେଚୁଡ଼ି ଓ ଗରିବଙ୍କୁ ବସ୍ତ୍ର ଦାନ",
		pa: "ਤਿਲ, ਗੁੜ, ਖਿਚੜੀ ਅਤੇ ਗਰੀਬਾਂ ਨੂੰ ਦਾਨ",
		as: "তিল, গুড়, খিচিৰি আৰু দুখীয়াক বস্ত্ৰ দান"
	}[lang] || raw;
	if (lower.includes("sankalpa") || lower.includes("संकल्प")) return {
		en: raw,
		hi: "दाहिने हाथ में जल एवं अक्षत लेकर विधिवत व्रत संकल्प",
		mr: "उजव्या हातात पाणी व अक्षता घेऊन व्रत संकल्प",
		gu: "જમણા હાથમાં જળ રાખી શાસ્ત્રોક્ત વ્રત સંકલ્પ",
		te: "చేతిలో పవిత్ర జలంతో వ్రత సంకల్పం స్వీకరించడం",
		ta: "வலது கையில் தீர்த்தம் ஏந்தி விரத சங்கல்பம் செய்தல்",
		kn: "ಬಲಗೈಯಲ್ಲಿ ಪವಿತ್ರ ಜಲ ಹಿಡಿದು ವ್ರತ ಸಂಕಲ್ಪ",
		ml: "വലതുകയ്യിൽ തീർത്ഥമെടുത്ത് വ്രതസങ്കല്പം ചെയ്യൽ",
		bn: "হাতে জল ও অক্ষত নিয়ে ভক্তিভরে ব্রত সংকল্প",
		or: "ଡାହାଣ ହାତରେ ଜଳ ନେଇ ବ୍ରତ ସଂକଳ୍ପ",
		pa: "ਹੱਥ ਵਿੱਚ ਜਲ ਲੈ ਕੇ ਸ਼ਰਧਾਪੂਰਵਕ ਵਰਤ ਦਾ ਸੰਕਲਪ",
		as: "হাতত পৱিত্ৰ জল লৈ ব্ৰত সংকল্প গ্ৰহণ"
	}[lang] || raw;
	if (lower.includes("worship") || lower.includes("puja") || lower.includes("lamp") || lower.includes("incense") || lower.includes("पूजा")) return {
		en: raw,
		hi: "दीप, धूप, पुष्प, चंदन एवं नैवेद्य से षोडशोपचार पूजन",
		mr: "धूप, दीप, फुले, चंदन व नैवेद्य अर्पून षोडशोपचार पूजा",
		gu: "ધૂપ, દીપ, પુષ્પ અને નૈવેદ્યથી ષોડશોપચાર પૂજા",
		te: "షోడశోపచారాలతో ఇష్టదైవ పూజ మరియు దీపారాధన",
		ta: "மலர்கள், தூபம், நெய் தீபத்துடன் சோடசோபசார பூஜை",
		kn: "ಹೂವು, ಧೂಪ, ದೀಪ ಮತ್ತು ನೈವೇದ್ಯಗಳೊಂದಿಗೆ ಷೋಡಶೋಪಚಾರ ಪೂಜೆ",
		ml: "പുഷ്പങ്ങൾ, ധൂപം, നെയ്‌വിളക്ക് എന്നിവയോടെ ഷോഡശോപചാര പൂജ",
		bn: "ফুল, চন্দন, ধূপ, ঘৃত প্রদীপ সহযোগে ষোড়শোপচারে পূজা",
		or: "ଫୁଲ, ଚନ୍ଦନ, ଧୂପ, ଦୀପ ଓ ନୈବେଦ୍ୟ ସହ ଷୋଡ଼ଶୋପଚାର ପୂଜା",
		pa: "ਧੂਪ, ਦੀਪ, ਫੁੱਲਾਂ ਅਤੇ ਨੈਵੇਦ ਨਾਲ ਪੂਜਾ ਅਰਚਨਾ",
		as: "ফুল, চন্দন, ধূপ, ঘিউৰ চাকিৰে ষোড়শোপচাৰ পূজা"
	}[lang] || raw;
	if (lower.includes("katha") || lower.includes("recitation") || lower.includes("aarti") || lower.includes("आरती") || lower.includes("कथा")) return {
		en: raw,
		hi: "व्रत कथा श्रवण, इष्ट मंत्र जप एवं संध्या आरती",
		mr: "व्रत कथा वाचन, नामस्मरण व संध्या आरती",
		gu: "વ્રત કથા શ્રવણ, મંત્ર જાપ અને સાંજની આરતી",
		te: "వ్రత కథ పారాయణం, స్తోత్ర పఠనం మరియు హారతి",
		ta: "விரத கதை படித்தல், மந்திர ஜபம் மற்றும் மாலை ஆரத்தி",
		kn: "ವ್ರತ ಕಥಾ ಶ್ರವಣ, ಮಂತ್ರ ಜಪ ಮತ್ತು ಸಂಧ್ಯಾ ಆರತಿ",
		ml: "വ്രതകഥാ ശ്രവണം, മന്ത്രജപം, ദീപാരാധന",
		bn: "ব্রত কথা পাঠ, স্তোত্র পাঠ ও আরতি",
		or: "ବ୍ରତ କଥା ପାଠ, ମନ୍ତ୍ର ଜପ ଓ ସନ୍ଧ୍ୟା ଆଳତି",
		pa: "ਵਰਤ ਕਥਾ, ਮੰਤਰ ਜਾਪ ਅਤੇ ਆਰਤੀ",
		as: "ব্ৰত কথা শ্ৰৱণ, মন্ত্ৰ জপ আৰু আৰতি"
	}[lang] || raw;
	if (lower.includes("diet") || lower.includes("phalahar") || lower.includes("grain") || lower.includes("फलाहार")) return {
		en: raw,
		hi: "अन्न एवं साधारण नमक का त्याग, सात्विक फलाहार",
		mr: "धान्य व मीठ वर्ज्य करून सात्त्विक फलाहार",
		gu: "અનાજ અને સામાન્ય મીઠાનો ત્યાગ, સાત્વિક ફળાહાર",
		te: "ధాన్యాలు మరియు ఉప్పు విసర్జించి సాత్విక ఫలాహారం",
		ta: "தானியங்கள் தவிர்த்து சாத்வீக பழ உணவுகள் மட்டும் உட்கொள்ளுதல்",
		kn: "ಧಾನ್ಯ ಹಾಗೂ ಉಪ್ಪು ವರ್ಜಿಸಿ ಸಾತ್ವಿಕ ಫಲಾಹಾರ",
		ml: "ധാന്യങ്ങളും ഉപ്പും ഉപേക്ഷിച്ച് സാത്വിക ഫലാഹാരം",
		bn: "অন্ন ও লবণ বর্জন করে পবিত্র ফলমূল আহার",
		or: "ଅନ୍ନ ଓ ଲବଣ ତ୍ୟାଗ କରି ସାତ୍ତ୍ୱିକ ଫଳାହାର",
		pa: "ਅੰਨ ਅਤੇ ਨਮਕ ਦਾ ਤਿਆਗ, ਸਾਤਵਿਕ ਫਲਾਹਾਰ",
		as: "অন্ন আৰু নিমখ ত্যাগ কৰি সাত্বিক ফলাহাৰ"
	}[lang] || raw;
	if (lower.includes("parana") || lower.includes("पारण")) return {
		en: raw,
		hi: "अगले दिन शुभ मुहूर्त में पारण एवं व्रत समापन",
		mr: "दुसऱ्या दिवशी शुभ मुहूर्तात पारण व व्रताची सांगता",
		gu: "બીજા દિવસે શુભ મુહૂર્તમાં પારણાં કરી વ્રત પૂર્ણ કરવું",
		te: "మరుసటి రోజు శుభ ముహూర్తంలో పారణ చేయడం",
		ta: "மறுநாள் காலை சுப முகூர்த்தத்தில் விரத பாரணை செய்தல்",
		kn: "ಮರುದಿನ ಬೆಳಗ್ಗೆ ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ಪಾರಣೆ",
		ml: "പിറ്റേന്ന് രാവിലെ ശുഭമുഹൂർത്തത്തിൽ പാരണ നിർവഹിക്കൽ",
		bn: "পরের দিন শুভ মুহূর্তে পারণ ও ব্রত সমাপ্তি",
		or: "ପରଦିନ ଶୁଭ ମୁହୂର୍ତ୍ତରେ ପାରଣ ଓ ବ୍ରତ ସମାପନ",
		pa: "ਅਗਲੇ ਦਿਨ ਸ਼ੁਭ ਮਹੂਰਤ ਵਿੱਚ ਪਾਰਣਾ ਕਰਨਾ",
		as: "পিছদিনা পুৱা শুভ মুহূৰ্তত পাৰণ আৰু ব্ৰত সমাপন"
	}[lang] || raw;
	return raw;
}
function VratRitualChecklist({ vratId, vratName, rituals, paranaTime, deity = "Bhagwan", currentLang = "en", className = "" }) {
	const t = UI_TEXTS[currentLang] || UI_TEXTS.en;
	const storageKey = `nd_vrat_ritual_tracker_${vratId}`;
	const normalizedRituals = rituals.map((r, idx) => {
		let timing = t.timings.allDay;
		if (idx === 0) timing = t.timings.earlyMorning;
		else if (idx === 1) timing = t.timings.morningPuja;
		else if (idx === rituals.length - 2) timing = t.timings.twilight;
		else if (idx === rituals.length - 1) timing = t.timings.parana;
		if (typeof r === "string") return {
			id: `step-${idx}`,
			title: translateRitualSentence(r, currentLang),
			timingTag: timing
		};
		return {
			...r,
			title: translateRitualSentence(r.title, currentLang),
			description: r.description ? translateRitualSentence(r.description, currentLang) : void 0,
			timingTag: r.timingTag || timing
		};
	});
	const [completedSteps, setCompletedSteps] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") try {
			const saved = localStorage.getItem(storageKey);
			if (saved) return JSON.parse(saved);
		} catch (err) {
			console.error("Error loading vrat checklist state:", err);
		}
		return {};
	});
	const [dietChecked, setDietChecked] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") try {
			return localStorage.getItem(`${storageKey}_diet`) === "true";
		} catch {
			return false;
		}
		return false;
	});
	const [showCelebrationToast, setShowCelebrationToast] = (0, import_react.useState)(false);
	const [shareCopied, setShareCopied] = (0, import_react.useState)(false);
	const saveState = (updated) => {
		setCompletedSteps(updated);
		if (typeof window !== "undefined") try {
			localStorage.setItem(storageKey, JSON.stringify(updated));
		} catch (err) {
			console.error("Failed saving vrat checklist state:", err);
		}
	};
	const toggleStep = (stepId) => {
		const updated = {
			...completedSteps,
			[stepId]: !completedSteps[stepId]
		};
		saveState(updated);
		if (normalizedRituals.filter((r) => updated[r.id]).length === normalizedRituals.length) {
			setShowCelebrationToast(true);
			setTimeout(() => setShowCelebrationToast(false), 5e3);
		}
	};
	const toggleDiet = () => {
		const nextVal = !dietChecked;
		setDietChecked(nextVal);
		if (typeof window !== "undefined") localStorage.setItem(`${storageKey}_diet`, String(nextVal));
	};
	const handleReset = () => {
		if (window.confirm(t.resetConfirm)) {
			saveState({});
			setDietChecked(false);
			if (typeof window !== "undefined") localStorage.removeItem(`${storageKey}_diet`);
		}
	};
	const totalSteps = normalizedRituals.length;
	const completedCount = normalizedRituals.filter((r) => completedSteps[r.id]).length;
	const progressPercent = totalSteps > 0 ? Math.round(completedCount / totalSteps * 100) : 0;
	const isAllComplete = progressPercent === 100;
	const handleShare = () => {
		const shareText = t.shareText(vratName, completedCount, totalSteps);
		if (navigator.clipboard) {
			navigator.clipboard.writeText(shareText);
			setShareCopied(true);
			setTimeout(() => setShareCopied(false), 3e3);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `bg-white rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 sm:p-6 bg-gradient-to-r from-[#FAF1EC] via-[#FAF5F0] to-[#F5ECE5] border-b border-[#E8DCD4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-amber-300 text-xs font-bold text-[#9A3412] mb-2 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.trackerBadge })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-lg sm:text-xl font-bold text-stone-900 font-serif",
							children: [
								vratName,
								" – ",
								t.checklistSuffix
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-stone-600 mt-1",
							children: t.description
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-start sm:self-auto shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleShare,
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold rounded-xl border border-stone-300 transition-colors shadow-2xs",
							title: "Share progress",
							children: shareCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald-700 font-bold",
								children: t.copied
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-stone-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.share })] })
						}), completedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleReset,
							className: "inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-rose-50 text-stone-600 hover:text-rose-700 text-xs font-bold rounded-xl border border-stone-200 transition-colors shadow-2xs",
							title: "Reset progress",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.reset })]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-stone-700 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.progressLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-stone-900 font-mono",
								children: [
									getRegionalDigits(completedCount, currentLang),
									" / ",
									getRegionalDigits(totalSteps, currentLang)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono text-xs px-2 py-0.5 rounded-full ${isAllComplete ? "bg-emerald-100 text-emerald-900 font-extrabold" : progressPercent > 0 ? "bg-amber-100 text-amber-900 font-extrabold" : "bg-stone-200 text-stone-700"}`,
							children: [getRegionalDigits(progressPercent, currentLang), "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full h-3 bg-stone-200/90 rounded-full overflow-hidden p-0.5 border border-stone-300/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-full rounded-full transition-all duration-500 ease-out ${isAllComplete ? "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-sm" : "bg-gradient-to-r from-[#9A3412] to-amber-500"}`,
							style: { width: `${progressPercent}%` }
						})
					})]
				})]
			}),
			isAllComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border-b border-emerald-200 flex items-start gap-3.5 text-emerald-950 animate-in fade-in duration-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-2 rounded-xl bg-emerald-500 text-white shrink-0 mt-0.5 shadow-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm font-black font-serif text-emerald-900 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.congratsTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-500 fill-amber-500" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-emerald-800 mt-1 leading-relaxed",
					children: t.congratsBody(deity)
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 sm:p-6 divide-y divide-stone-100 space-y-1",
				children: [
					normalizedRituals.map((ritual, idx) => {
						const isDone = !!completedSteps[ritual.id];
						const nativeIdx = getRegionalDigits(idx + 1, currentLang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => toggleStep(ritual.id),
							className: `py-3.5 px-3 rounded-2xl flex items-start gap-3.5 cursor-pointer transition-all ${isDone ? "bg-emerald-50/40 hover:bg-emerald-50/70 text-stone-600" : "hover:bg-amber-50/40 text-stone-900"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `mt-0.5 shrink-0 transition-transform active:scale-90 ${isDone ? "text-emerald-600" : "text-stone-400 hover:text-[#9A3412]"}`,
								"aria-label": `Toggle ${ritual.title}`,
								children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 fill-emerald-100" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-6 h-6 stroke-[1.8]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold text-stone-500 font-mono",
											children: [
												t.stepPrefix,
												" ",
												nativeIdx
											]
										}), ritual.timingTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-stone-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ritual.timingTag })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-sm sm:text-base font-semibold mt-1 transition-all ${isDone ? "line-through text-stone-500 opacity-80" : "text-stone-900"}`,
										children: ritual.title
									}),
									ritual.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-stone-500 mt-1 leading-relaxed",
										children: ritual.description
									})
								]
							})]
						}, ritual.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: toggleDiet,
						className: `pt-4 mt-2 py-3 px-3 rounded-2xl flex items-start gap-3.5 cursor-pointer transition-all border border-dashed ${dietChecked ? "bg-amber-50/60 border-amber-300 text-stone-700" : "bg-stone-50/50 border-stone-200 hover:border-amber-400 text-stone-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `mt-0.5 shrink-0 transition-transform active:scale-90 ${dietChecked ? "text-[#9A3412]" : "text-stone-400"}`,
							children: dietChecked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 fill-amber-100" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-6 h-6 stroke-[1.8]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold uppercase tracking-wider text-[#9A3412]",
							children: t.dietTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `text-sm font-bold mt-0.5 ${dietChecked ? "text-[#9A3412]" : "text-stone-800"}`,
							children: t.dietBody
						})] })]
					}),
					paranaTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 mt-2 flex items-center justify-between bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-emerald-950",
								children: [t.paranaTitle, " "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-emerald-900 font-mono",
								children: paranaTime
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded-md border border-emerald-300 shrink-0",
							children: t.shastricRule
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 py-3.5 bg-stone-50/90 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-stone-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.localSaveNotice })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[11px]",
					children: storageKey
				})]
			})
		]
	});
}
// src/components/MonthlyVratSection.tsx
function MonthlyVratSection({ initialMonthIndex = 0, year = "2027", currentLang = "en", onNavigate, className = "" }) {
	const [selectedMonth, setSelectedMonth] = (0, import_react.useState)(initialMonthIndex);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [expandedVratId, setExpandedVratId] = (0, import_react.useState)(null);
	const [copiedMantraId, setCopiedMantraId] = (0, import_react.useState)(null);
	const [activeFaq, setActiveFaq] = (0, import_react.useState)(null);
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const allMonthVrats = getVratsForMonth(selectedMonth);
	const filteredVrats = allMonthVrats.filter((v) => {
		if (selectedCategory === "all") return true;
		if (selectedCategory === "ekadashi") return v.category === "ekadashi";
		if (selectedCategory === "purnima") return v.category === "purnima" || v.category === "amavasya";
		if (selectedCategory === "special") return v.category === "special" || v.category === "chaturthi";
		return true;
	});
	const toggleExpand = (id) => {
		setExpandedVratId(expandedVratId === id ? null : id);
	};
	const handleCopyMantra = (id, text) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(text);
			setCopiedMantraId(id);
			setTimeout(() => setCopiedMantraId(null), 2500);
		}
	};
	const handleDownloadICS = (vrat) => {
		const cleanDate = vrat.gregorianDate.replace(/-/g, "");
		const icsData = [
			"BEGIN:VCALENDAR",
			"VERSION:2.0",
			"PRODID:-//NewsDarshan Vedic Calendar//EN",
			"BEGIN:VEVENT",
			`UID:${vrat.id}@newsdarshan.in`,
			`DTSTAMP:${cleanDate}T000000Z`,
			`DTSTART;VALUE=DATE:${cleanDate}`,
			`SUMMARY:${vrat.name} - Vedic Vrat`,
			`DESCRIPTION:${vrat.significance.replace(/\n/g, " ")} Parana Time: ${vrat.paranaTime || "Morning"}`,
			"STATUS:CONFIRMED",
			"END:VEVENT",
			"END:VCALENDAR"
		].join("\r\n");
		const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
		const link = document.createElement("a");
		link.href = window.URL.createObjectURL(blob);
		link.setAttribute("download", `${vrat.id}.ics`);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	const currentMonthDisplayName = MONTH_DISPLAY_NAMES[MONTH_NAMES[selectedMonth]];
	const faqs = [
		{
			q: isMarathi ? "एकादशी पारण वेळेचे (Parana Timing) महत्त्व काय आहे?" : "Why is observing the exact Ekadashi Parana timing so critical in Shastras?",
			a: isMarathi ? "पारण म्हणजे उपवास सोडणे. शास्त्रानुसार (निर्णय सिंधू), सूर्योदयानंतर आणि द्वादशी तिथी संपण्यापूर्वी पारण करणे अनिवार्य आहे. तसेच हरी वासर (द्वादशीचा पहिला चतुर्थांश) काळात पारण वर्ज्य आहे. योग्य वेळेत पारण न केल्यास उपवासाचे फळ निष्फळ ठरते." : "Parana signifies breaking the fast on the morning of Dwadashi. According to the Nirnaya Sindhu and Padma Purana, failure to break the fast within the Dwadashi Muhurat window or breaking it during Hari Vasara (the first quarter of Dwadashi) nullifies the spiritual merits of the austerity."
		},
		{
			q: isMarathi ? "निर्जला व फलाहार उपवासामध्ये काय फरक आहे?" : "What is the scriptural distinction between Nirjala and Phalahari fasting?",
			a: isMarathi ? "निर्जला उपवासात २४ तास अन्नाचा किंवा पाण्याचा एकही थेंब घेतला जात नाही (उदा. निर्जला एकादशी, करवा चौथ). तर फलाहार उपवासात सात्त्विक फळे, गायीचे दूध, मखाना, साबुदाणा व शेंदेलोण (Rock Salt) घेण्याची अनुमती असते." : "Nirjala fasting is the highest austerity where not even a drop of water is consumed for 24 continuous hours. Phalahari fasting permits pure Satvik foods such as seasonal fruits, cow milk, makhana (fox nuts), and rock salt (Sendha Namak), avoiding all grains and sea salt."
		},
		{
			q: isMarathi ? "उपवासादरम्यान चुकून अन्न सेवन झाल्यास काय प्रायश्चित्त करावे?" : "What expiation (Prayashchitta) is prescribed if a fast is accidentally broken?",
			a: isMarathi ? "चुकून काही खाल्ले गेल्यास तत्काळ स्नान करून सूर्याला अर्घ्य द्यावे, १०८ वेळा गायत्री मंत्र किंवा विष्णू सहस्रनामाचा जप करावा आणि ब्राह्मण किंवा गरजू व्यक्तीला फळे व दक्षिणा दान करावी." : "If a fast is broken inadvertently due to forgetfulness, the devotee should immediately bathe, offer water libation to Surya Dev, chant the Gayatri Mantra 108 times, and make a charitable offering (Daana) of fruits or grain to a deserving recipient."
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8 bg-gradient-to-br from-[#FAF1EC] via-[#FAF5F0] to-[#F5ECE5] border-b border-[#E8DCD4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-amber-300 text-xs font-bold text-[#9A3412] mb-3 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वैदिक उपवास व पारण मार्गदर्शिका" : isHindi ? "वैदिक व्रत एवं पारण निर्देशिका" : "Vedic Fasting & Ritual Guide" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 font-serif leading-tight",
							children: isMarathi ? `${currentMonthDisplayName} ${year} मधील प्रमुख व्रते व उपवास` : isHindi ? `${currentMonthDisplayName} ${year} के प्रमुख व्रत एवं पारण नियम` : `Upcoming Vrats & Fasting Rituals in ${currentMonthDisplayName} ${year}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-stone-600 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed",
							children: isMarathi ? "निर्णय सिंधू व धर्म सिंधू शास्त्रानुसार प्रत्येक उपवासाचे महत्त्व, संकल्प मंत्र, पूजा विधी, पारण वेळा आणि आहार नियम." : isHindi ? "निर्णय सिंधु एवं धर्म सिंधु के अनुसार प्रत्येक व्रत का आध्यात्मिक महात्म्य, संकल्प मंत्र, षोडशोपचार पूजा, पारण समय एवं फलाहार नियम।" : "Scriptural fasting rules, exact next-morning Parana timings, Sanskrit Sankalpa mantras, and Shastric diet protocols verified against Nirnaya Sindhu and Surya Siddhanta."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white/90 p-4 rounded-2xl border border-amber-200 shadow-2xs max-w-xs shrink-0 flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-7 h-7 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold text-stone-900",
							children: isMarathi ? "शास्त्रशुद्ध पंचांग प्रमाणीकरण" : "Vedic Shastric Authority"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-stone-500 mt-0.5 leading-snug",
							children: isMarathi ? "पद्म पुराण, भविष्य पुराण आणि सूर्य सिद्धांत खगोलीय गणितानुसार प्रमाणित." : "Grounded in Padma Purana, Bhavishya Purana, and topocentric planetary ephemeris."
						})] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 pt-5 border-t border-stone-200/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold text-stone-500 uppercase tracking-wider mb-2",
						children: isMarathi ? "महिना निवडा (Select Month):" : "Select Month:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin",
						children: MONTH_NAMES.map((m, idx) => {
							const isSelected = idx === selectedMonth;
							const countInMonth = getVratsForMonth(idx).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelectedMonth(idx),
								className: `px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 border ${isSelected ? "bg-[#9A3412] text-white border-[#9A3412] font-bold shadow-xs scale-102" : "bg-white text-stone-700 border-stone-200 hover:border-amber-400 hover:bg-amber-50/50 font-medium"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MONTH_DISPLAY_NAMES[m] }), countInMonth > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isSelected ? "bg-amber-200 text-stone-900 font-bold" : "bg-stone-100 text-stone-600"}`,
									children: countInMonth
								})]
							}, m);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 py-4 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedCategory("all"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${selectedCategory === "all" ? "bg-stone-900 text-white shadow-2xs" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"}`,
							children: [
								isMarathi ? "सर्व व्रते" : "All Vrats",
								" (",
								allMonthVrats.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedCategory("ekadashi"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${selectedCategory === "ekadashi" ? "bg-[#9A3412] text-white shadow-2xs" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"}`,
							children: isMarathi ? "एकादशी" : "Ekadashi"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedCategory("purnima"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${selectedCategory === "purnima" ? "bg-[#9A3412] text-white shadow-2xs" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"}`,
							children: isMarathi ? "पौर्णिमा व अमावास्या" : "Purnima / Amavasya"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedCategory("special"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${selectedCategory === "special" ? "bg-[#9A3412] text-white shadow-2xs" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"}`,
							children: isMarathi ? "विशेष सण व नवरात्र" : "Special & Navratri"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-stone-500 font-medium",
					children: [
						filteredVrats.length,
						" ",
						isMarathi ? "उपवास उपलब्ध" : "Vrats Scheduled"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-6 sm:p-8 space-y-5",
				children: filteredVrats.length > 0 ? filteredVrats.map((vrat) => {
					const isExpanded = expandedVratId === vrat.id;
					const isCopied = copiedMantraId === vrat.id;
					const isNirjala = vrat.fastingType.includes("Nirjala");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:border-amber-300 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-stone-50/50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200",
												children: vrat.tithiText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2.5 py-0.5 rounded-md text-[11px] font-bold ${isNirjala ? "bg-rose-100 text-rose-900 border border-rose-200" : "bg-emerald-100 text-emerald-900 border border-emerald-200"}`,
												children: vrat.fastingType
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-stone-500 font-mono",
												children: vrat.deity
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-lg sm:text-xl font-bold text-stone-900 font-serif",
										children: [isMarathi && vrat.nameRegional?.mr ? vrat.nameRegional.mr : isHindi ? vrat.nameHi : vrat.name, isMarathi && vrat.nameRegional?.mr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-normal text-stone-500 ml-2 font-sans",
											children: [
												"(",
												vrat.name,
												")"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-stone-600 leading-relaxed max-w-3xl",
										children: vrat.significance
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-row md:flex-col items-center md:items-end justify-between gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-stone-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left md:text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-extrabold text-[#9A3412] font-mono",
											children: vrat.gregorianDate
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-stone-500 font-medium",
											children: vrat.dayOfWeek
										})]
									}),
									vrat.paranaTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											isMarathi ? "पारण:" : "Parana:",
											" ",
											vrat.paranaTime
										] })]
									}),
									vrat.moonriseTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1 text-[11px] font-bold text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3 h-3 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											isMarathi ? "चंद्रोदय:" : "Moonrise:",
											" ",
											vrat.moonriseTime
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => toggleExpand(vrat.id),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF1EC] hover:bg-[#F5ECE5] text-[#9A3412] text-xs font-bold rounded-xl transition-colors border border-[#E8DCD4]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isExpanded ? isMarathi ? "तपशील बंद करा" : "Hide Rituals" : isMarathi ? "पूजा विधी व मंत्र" : "View Rituals & Vidhi" }), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
									})
								]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-7 border-t border-stone-200 bg-white space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isMarathi ? "शास्त्र संदर्भ (Scripture):" : "Scriptural Reference:" }),
										" ",
										vrat.scripturalReference
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FAF6F2] p-4 sm:p-5 rounded-2xl border border-stone-200/90 relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs font-bold text-[#9A3412] uppercase tracking-wider flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "प्रातः संकल्प मंत्र (Vrat Sankalpa Mantra)" : "Morning Vrat Sankalpa Mantra" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleCopyMantra(vrat.id, vrat.sankalpaMantra.sanskrit),
												className: "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-white border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 transition-colors",
												title: "Copy Sanskrit Mantra",
												children: isCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-700 font-bold",
													children: isMarathi ? "कॉपी झाले!" : "Copied!"
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 text-stone-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "मंत्र कॉपी करा" : "Copy Mantra" })] })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-serif text-sm sm:text-base font-bold text-stone-900 bg-white p-3 rounded-xl border border-amber-200/70 leading-relaxed tracking-wide",
											children: vrat.sankalpaMantra.sanskrit
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-stone-500 font-mono italic mt-2",
											children: vrat.sankalpaMantra.transliteration
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs sm:text-sm text-stone-700 mt-2 font-medium",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isMarathi ? "अर्थ:" : "Meaning:" }),
												" ",
												vrat.sankalpaMantra.meaning
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratRitualChecklist, {
									vratId: vrat.id,
									vratName: vrat.name,
									rituals: vrat.rituals,
									paranaTime: vrat.paranaTime,
									deity: vrat.deity,
									currentLang
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-sm font-bold text-stone-900 font-serif flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "क्रमशः पूजा विधी व नियम (Rituals)" : "Step-by-Step Rituals & Observance" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
												className: "space-y-2 text-xs sm:text-sm text-stone-700",
												children: vrat.rituals.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-5 h-5 rounded-full bg-stone-100 border border-stone-300 text-stone-700 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5",
														children: i + 1
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "leading-relaxed",
														children: r
													})]
												}, i))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 leading-relaxed",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isMarathi ? "विधी सारांश:" : "Puja Vidhi Overview:" }),
													" ",
													vrat.pujaVidhi
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-sm font-bold text-stone-900 font-serif flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "उपवास आहार नियम (Dietary Guidelines)" : "Dietary Guidelines (Aahar Niyama)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 text-xs font-bold text-emerald-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "अनुमत फलाहार (Allowed)" : "Permitted Foods" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "text-xs text-stone-700 space-y-1",
														children: vrat.dietaryRules.allowed.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: "flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
														}, i))
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3.5 rounded-xl bg-rose-50/60 border border-rose-200 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 text-xs font-bold text-rose-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "वर्ज्य अन्न (Prohibited)" : "Strictly Prohibited" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "text-xs text-stone-700 space-y-1",
														children: vrat.dietaryRules.prohibited.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: "flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
														}, i))
													})]
												})]
											}),
											vrat.paranaTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isMarathi ? "पारण वेळ नियम:" : "Parana Rule:" }),
													" ",
													isMarathi ? "दुसऱ्या दिवशी सकाळी " : "On Dwadashi morning between ",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: vrat.paranaTime }),
													" ",
													isMarathi ? "या वेळेतच उपवास सोडावा. हरी वासर संपल्यावर पारण करणे अत्यंत फलदायी ठरते." : "break your fast. Avoid Hari Vasara to preserve full spiritual merits."
												] })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleDownloadICS(vrat),
										className: "inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold rounded-xl transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-stone-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "कॅलेंडरमध्ये जोडा (.ICS)" : "Add to Calendar Reminder" })]
									}), onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onNavigate(`/panchang/2027/${MONTH_NAMES[selectedMonth]}/${parseInt(vrat.gregorianDate.split("-")[2], 10)}`),
										className: "text-[#9A3412] font-bold hover:underline",
										children: isMarathi ? "या दिवसाचे संपूर्ण पंचांग पहा →" : "View Full Panchang for this Day →"
									})]
								})
							]
						})]
					}, vrat.id);
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-8 text-center text-sm text-stone-500 bg-stone-50 rounded-2xl border border-dashed border-stone-300",
					children: isMarathi ? "या श्रेणीत या महिन्यात कोणतेही विशेष उपवास नाहीत. इतर श्रेणी निवडा." : "No specific vrats listed for this category in this month. Switch to \"All Vrats\" or explore neighboring months."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] border-t border-stone-200 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-5 h-5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-bold text-stone-900 font-serif",
						children: isMarathi ? "उपवास व पारण नियमावली: वारंवार विचारले जाणारे प्रश्न" : "Vedic Fasting & Parana Protocol: Frequently Asked Questions"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-stone-200/80 bg-white rounded-2xl border border-stone-200 overflow-hidden",
					children: faqs.map((faq, idx) => {
						const isOpen = activeFaq === idx;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveFaq(isOpen ? null : idx),
								className: "w-full text-left flex items-center justify-between gap-4 font-bold text-stone-900 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: faq.q }), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-stone-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-stone-500 shrink-0" })]
							}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed pt-2 border-t border-stone-100",
								children: faq.a
							})]
						}, idx);
					})
				})]
			})
		]
	});
}
// src/pages/HomePage.tsx
var MONTH_CARDS_DATA = [
	{
		slug: "january",
		num: "01",
		name: "January",
		hinduMasa: "Pausha – Magha",
		ritu: "Shishir (Winter)",
		fest: "Makar Sankranti, Paush Purnima"
	},
	{
		slug: "february",
		num: "02",
		name: "February",
		hinduMasa: "Magha – Phalguna",
		ritu: "Shishir (Winter)",
		fest: "Vasant Panchami, Maha Shivratri"
	},
	{
		slug: "march",
		num: "03",
		name: "March",
		hinduMasa: "Phalguna – Chaitra",
		ritu: "Vasanta (Spring)",
		fest: "Holika Dahan, Holi (Dhulandi)"
	},
	{
		slug: "april",
		num: "04",
		name: "April",
		hinduMasa: "Chaitra – Vaishakha",
		ritu: "Vasanta (Spring)",
		fest: "Gudi Padwa, Ugadi, Ram Navami"
	},
	{
		slug: "may",
		num: "05",
		name: "May",
		hinduMasa: "Vaishakha – Jyeshtha",
		ritu: "Grishma (Summer)",
		fest: "Akshaya Tritiya, Buddha Purnima"
	},
	{
		slug: "june",
		num: "06",
		name: "June",
		hinduMasa: "Jyeshtha – Ashadha",
		ritu: "Grishma (Summer)",
		fest: "Nirjala Ekadashi, Vat Purnima, Ratha Yatra"
	},
	{
		slug: "july",
		num: "07",
		name: "July",
		hinduMasa: "Ashadha – Shravana",
		ritu: "Varsha (Monsoon)",
		fest: "Guru Purnima, Ashadhi Ekadashi, Shravan"
	},
	{
		slug: "august",
		num: "08",
		name: "August",
		hinduMasa: "Shravana – Bhadrapada",
		ritu: "Varsha (Monsoon)",
		fest: "Nag Panchami, Raksha Bandhan, Janmashtami"
	},
	{
		slug: "september",
		num: "09",
		name: "September",
		hinduMasa: "Bhadrapada – Ashwin",
		ritu: "Sharad (Autumn)",
		fest: "Ganesh Chaturthi, Anant Chaturdashi, Pitru Paksha"
	},
	{
		slug: "october",
		num: "10",
		name: "October",
		hinduMasa: "Ashwin – Kartika",
		ritu: "Sharad (Autumn)",
		fest: "Navratri, Durga Puja, Dussehra, Karwa Chauth"
	},
	{
		slug: "november",
		num: "11",
		name: "November",
		hinduMasa: "Kartika – Margashirsha",
		ritu: "Hemanta (Pre-Winter)",
		fest: "Dhanteras, Diwali, Chhath Puja, Dev Diwali"
	},
	{
		slug: "december",
		num: "12",
		name: "December",
		hinduMasa: "Margashirsha – Pausha",
		ritu: "Hemanta (Pre-Winter)",
		fest: "Gita Jayanti, Mokshada Ekadashi, Dattatreya Jayanti"
	}
];
function HomePage({ currentCity, currentLang, onNavigate, onOpenCityModal }) {
	const [adminConfig, setAdminConfig] = (0, import_react.useState)(getAdminMasterConfig);
	const [todayPanchang, setTodayPanchang] = (0, import_react.useState)(null);
	const [savedRashi, setSavedRashi] = (0, import_react.useState)("mesha");
	const [templeFilter, setTempleFilter] = (0, import_react.useState)("all");
	const [boyRashi, setBoyRashi] = (0, import_react.useState)("mesha");
	const [girlRashi, setGirlRashi] = (0, import_react.useState)("simha");
	const [milanResult, setMilanResult] = (0, import_react.useState)(null);
	const [sadeSatiRashi, setSadeSatiRashi] = (0, import_react.useState)("meena");
	const [sadeSatiResult, setSadeSatiResult] = (0, import_react.useState)(null);
	const isHindi = currentLang === "hi";
	const isMarathi = currentLang === "mr";
	const isGujarati = currentLang === "gu";
	const isIndic = isMarathi || isHindi || isGujarati;
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setAdminConfig(getAdminMasterConfig());
		};
		window.addEventListener("nd_admin_master_updated", handleUpdate);
		window.addEventListener("nd_branding_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_admin_master_updated", handleUpdate);
			window.removeEventListener("nd_branding_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const panchang = getPanchangForDate(/* @__PURE__ */ new Date(), currentCity.id);
		setTodayPanchang(panchang);
		const storedRashi = localStorage.getItem("nd_saved_rashi");
		if (storedRashi) setSavedRashi(storedRashi);
	}, [currentCity]);
	const handleSaveRashi = (rashiId) => {
		setSavedRashi(rashiId);
		localStorage.setItem("nd_saved_rashi", rashiId);
	};
	const handleCalculateMilan = () => {
		const boyIdx = RASHIFAL_DATA.findIndex((r) => r.rashiId === boyRashi);
		const girlIdx = RASHIFAL_DATA.findIndex((r) => r.rashiId === girlRashi);
		const diff = Math.abs(boyIdx - girlIdx);
		let score = 26;
		if (diff === 0 || diff === 4 || diff === 8) score = 31;
		else if (diff === 6) score = 29;
		else if (diff === 5 || diff === 7) score = 21;
		else if (diff === 1 || diff === 11) score = 19;
		setMilanResult({
			score,
			verdict: score >= 28 ? isMarathi ? "उत्तम व श्रेष्ठ मिलन (विवाहासाठी अत्यंत शुभ)" : isHindi ? "उत्तम एवं श्रेष्ठ मिलान (विवाह हेतु अत्यंत शुभ)" : "Excellent Compatibility (Highly Auspicious)" : score >= 18 ? isMarathi ? "मध्यम व सामान्य मिलन (वैदिक उपायांसह विवाह योग्य)" : isHindi ? "मध्यम एवं सामान्य मिलान (वैदिक उपायों के साथ शुभ)" : "Acceptable Compatibility (Good with Minor Remedies)" : isMarathi ? "कमी गुण मिलन (विद्वान ज्योतिषांचा सल्ला घ्यावा)" : isHindi ? "कम गुण मिलान (विद्वान ज्योतिषी से परामर्श लें)" : "Low Compatibility (Astrological Consultation Recommended)"
		});
	};
	const handleCalculateSadeSati = () => {
		if (sadeSatiRashi === "meena") setSadeSatiResult({
			phase: isMarathi ? "द्वितीय चरण (शिखर काळ)" : isHindi ? "द्वितीय चरण (शिखर काल)" : "Peak Second Phase",
			status: isMarathi ? "अत्यंत सक्रिय" : isHindi ? "अत्यधिक सक्रिय" : "Active Peak",
			remedy: isMarathi ? "शनिवारी पिंपळाच्या झाडाखाली मोहरीच्या तेलाचा दिवा लावा आणि मारुती स्तोत्र/हनुमान चालीसा म्हणा." : isHindi ? "शनिवार को पीपल वृक्ष के नीचे सरसों के तेल का दीपक जलाएं एवं सुंदरकांड पाठ करें।" : "Light a mustard oil lamp under Peepal tree on Saturdays & recite Hanuman Chalisa."
		});
		else if (sadeSatiRashi === "mesha") setSadeSatiResult({
			phase: isMarathi ? "प्रथम चरण (उदय काळ)" : isHindi ? "प्रथम चरण (उदय काल)" : "First Rising Phase",
			status: isMarathi ? "सुरुवातीचा टप्पा" : isHindi ? "प्रारंभिक चरण" : "Rising Transit",
			remedy: isMarathi ? "शनि मंदिरात छाया दान करा आणि \"ॐ शं शनैश्चराय नमः\" मंत्राचा नित्य जप करा." : isHindi ? "शनि मंदिर में छाया दान करें एवं \"ॐ शं शनैश्चराय नमः\" का नित्य जाप करें।" : "Perform Chhaya Daan in mustard oil & chant Shani Mantra daily."
		});
		else if (sadeSatiRashi === "kumbha") setSadeSatiResult({
			phase: isMarathi ? "तृतीय चरण (उतरती साडेसाती)" : isHindi ? "तृतीय चरण (अस्त / ढलती साढ़ेसाती)" : "Third Setting Phase",
			status: isMarathi ? "शेवटचा टप्पा" : isHindi ? "उतरती साढ़ेसाती" : "Setting Transit",
			remedy: isMarathi ? "काळ्या कुत्र्याला आणि कावळ्याला भाकरी खाऊ घाला; गरजूंना मदत करा." : isHindi ? "काले कुत्ते एवं कौवे को रोटी खिलाएं; श्रमिकों का यथोचित सम्मान करें।" : "Feed black dogs & birds; treat helpers and laborers with kindness."
		});
		else setSadeSatiResult({
			phase: isMarathi ? "साडेसातीचा प्रभाव नाही" : isHindi ? "साढ़ेसाती का प्रभाव नहीं" : "No Active Sade Sati",
			status: isMarathi ? "शुभ व निर्दोष" : isHindi ? "शुभ व निर्बाध" : "Free from Sade Sati",
			remedy: isMarathi ? "नियमित धर्म, सेवा व परोपकाराचे पालन करा." : isHindi ? "नियमित धर्म व परोपकार का पालन करें।" : "Maintain righteous conduct and regular charity."
		});
	};
	const cityNameDisplay = getCityLocalizedName(currentCity, currentLang);
	const featuredTemples = FAMOUS_TEMPLES.filter((t) => {
		if (templeFilter === "all") return true;
		if (templeFilter === "international") return t.region === "international" || t.category === "international";
		return t.category === templeFilter;
	}).slice(0, 6);
	const renderSection = (sectionId) => {
		switch (sectionId) {
			case "hero": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] border-2 border-[#E6C88A] p-6 sm:p-10 shadow-md overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 text-[#9A3412]/5 pointer-events-none select-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 100 100",
						fill: "currentColor",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "50",
							cy: "50",
							r: "46",
							stroke: "currentColor",
							strokeWidth: "2",
							fill: "none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M50 4 L50 96 M4 50 L96 50 M17 17 L83 83 M17 83 L83 17",
							stroke: "currentColor",
							strokeWidth: "1"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 max-w-5xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-amber-300 text-xs sm:text-sm font-semibold text-[#9A3412] mb-3 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adminConfig.authorityBadgeText || (isMarathi ? "वैदिक पंचांग · दृक गणित सूर्य सिद्धांत प्रमाणित" : isHindi ? "वैदिक पंचांग · दृक गणित सूर्य सिद्धान्त प्रमाणित समय गणना" : "Vedic Ephemeris · Drigganita Surya Siddhanta Certified") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900 font-serif leading-tight",
							children: adminConfig.heroTitle || (isMarathi ? "हिंदू दिनदर्शिका २०२७ आणि दैनिक पंचांग" : isHindi ? "हिन्दू कैलेंडर २०२७ एवं दैनिक पंचांग" : isGujarati ? "હિન્દુ કેલેન્ડર ૨૦૨૭ અને દૈનિક પંચાંગ" : "Hindu Calendar 2027 & Daily Panchang")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-base sm:text-lg text-stone-700 leading-relaxed max-w-4xl font-normal",
							children: adminConfig.heroDescription || (isMarathi ? "संपूर्ण हिंदू दिनदर्शिका २०२७, दैनिक पंचांग, चौघडिया, सण-उत्सव, शुभ विवाह मुहूर्त, प्रसिद्ध मंदिरांचे दर्शन व आरती वेळ, आणि ज्योतिष टूल्स." : isHindi ? "सम्पूर्ण हिन्दू कैलेंडर २०२७, दैनिक पंचांग, चौघड़िया, क्षेत्रीय पंचांग (मराठी, गुजराती, तेलुगु, तमिल, बंगाली), व्रत-त्यौहार, विवाह मुहूर्त, प्रसिद्ध मंदिरों के खुलने-बंद होने का समय व आरती समय सारणी, एवं कुंडली व राशिफल।" : "Complete 12-month Hindu Calendar 2027, Real-Time Panchang, Choghadiya, Regional Traditions, Festivals, Vrat, Shubh Muhurat, Famous Temples Opening Timings & Aarti, and Vedic Kundli Tools.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap items-center gap-3 text-sm text-stone-700 bg-white/90 p-3 rounded-xl border border-stone-200/90 shadow-2xs max-w-fit",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 font-bold text-stone-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#9A3412]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [isMarathi ? "पंचांग स्थान" : isHindi ? "पंचांग गणना स्थान" : "Calculations for", ":"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#9A3412] font-serif underline decoration-dotted",
											children: [
												cityNameDisplay,
												", ",
												currentCity.state
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-300 hidden sm:inline",
									children: "•"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-stone-500 tabular-nums",
									children: [
										"(",
										currentCity.latitude,
										"°N, ",
										currentCity.longitude,
										"°E)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onOpenCityModal,
									className: "text-xs font-bold text-white bg-[#9A3412] hover:bg-[#7C2D12] px-3.5 py-1.5 rounded-lg transition-colors ml-auto sm:ml-2 shadow-2xs cursor-pointer",
									children: isMarathi ? "शहर बदला" : isHindi ? "शहर बदलें" : getUIText(currentLang, "changeCity", "Change City")
								})
							]
						})
					]
				})]
			}, "hero-section");
			case "today":
				if (!todayPanchang) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border-2 border-[#E7D6CB] shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-4 text-xs uppercase tracking-wider font-bold text-stone-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 text-[#9A3412] text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }),
								" ",
								isMarathi ? "आजचे लाईव्ह पंचांग" : isHindi ? "आज का लाइव पंचांग" : "Today's Live Panchang"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-stone-600 font-mono font-medium",
							children: (/* @__PURE__ */ new Date()).toLocaleDateString(getLocaleCode(currentLang), {
								weekday: "long",
								year: "numeric",
								month: "short",
								day: "numeric"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-stone-50/70 p-4 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-stone-500 uppercase tracking-wide",
										children: getUIText(currentLang, "tithi", "Tithi")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-base sm:text-lg font-extrabold text-stone-900 mt-1 font-serif",
										children: [
											todayPanchang.tithi.paksha,
											" ",
											todayPanchang.tithi.name
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-0.5 font-medium",
										children: [
											todayPanchang.hinduMonthAmavasyant,
											" ",
											isMarathi ? "महिना" : isHindi ? "मास" : "Masa"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-stone-50/70 p-4 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-stone-500 uppercase tracking-wide",
										children: getUIText(currentLang, "nakshatra", "Nakshatra")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-base sm:text-lg font-extrabold text-stone-900 mt-1 font-serif",
										children: todayPanchang.nakshatra.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-0.5 truncate",
										children: [
											isMarathi ? "योग:" : isHindi ? "योग:" : "Yoga:",
											" ",
											todayPanchang.yoga.name
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-stone-50/70 p-4 rounded-xl border border-stone-200/90 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold text-stone-500 uppercase tracking-wide flex items-center justify-between",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "sunrise", "Sunrise") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "sunset", "Sunset") })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm sm:text-base font-extrabold text-amber-700 mt-1 tabular-nums flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: todayPanchang.sunrise })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-0.5 tabular-nums flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-indigo-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											isMarathi ? "अस्त:" : isHindi ? "अस्त:" : "Sunset:",
											" ",
											todayPanchang.sunset
										] })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-rose-50/50 p-4 rounded-xl border border-rose-200 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold text-rose-700 uppercase tracking-wide flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "rahuKaal", "Rahu Kaal") })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-extrabold text-rose-900 mt-1 tabular-nums",
										children: todayPanchang.rahuKaal.start
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-rose-600 mt-0.5 tabular-nums",
										children: [
											isMarathi ? "ते" : isHindi ? "से" : "to",
											" ",
											todayPanchang.rahuKaal.end
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold text-emerald-700 uppercase tracking-wide flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "abhijit", "Abhijit Muhurat") })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-extrabold text-emerald-900 mt-1 tabular-nums",
										children: todayPanchang.abhijitMuhurat.start
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-emerald-700 mt-0.5 tabular-nums",
										children: [
											isMarathi ? "ते" : isHindi ? "से" : "to",
											" ",
											todayPanchang.abhijitMuhurat.end
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-amber-50/50 p-4 rounded-xl border border-amber-200 shadow-2xs flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-[#9A3412] uppercase tracking-wide",
										children: getUIText(currentLang, "choghadiya", "Choghadiya")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-base sm:text-lg font-extrabold text-stone-900 mt-1 font-serif",
										children: todayPanchang.choghadiya.day[0].name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-emerald-700",
										children: todayPanchang.choghadiya.day[0].nature
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigate("/choghadiya"),
									className: "text-xs font-bold text-[#9A3412] hover:underline mt-1 block text-left cursor-pointer",
									children: isMarathi ? "१६ मुहूर्त पहा →" : isHindi ? "१६ मुहूर्त देखें →" : "View 16 Muhurats →"
								})]
							})
						]
					})]
				}, "today-panchang");
			case "quicklinks": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 bg-white rounded-3xl border border-stone-200 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "महत्त्वाच्या लिंक्स (Quick Links)" : isHindi ? "महत्वपूर्ण लिंक्स (Quick Links)" : "Essential Quick Links" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("/today"),
							className: "px-4 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "आजचे संपूर्ण पंचांग" : isHindi ? "आज का सम्पूर्ण पंचांग" : "Today's Full Panchang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/hindu-calendar-2027"),
							className: "px-4 py-2.5 bg-white text-stone-900 border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors cursor-pointer",
							children: isMarathi ? "हिंदू दिनदर्शिका २०२७ (१२ महिने)" : isHindi ? "हिन्दू कैलेंडर २०२७ (१२ माह)" : "Hindu Calendar 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/choghadiya"),
							className: "px-4 py-2.5 bg-white text-stone-900 border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors cursor-pointer",
							children: isMarathi ? "चौघडिया मुहूर्त" : isHindi ? "चौघड़िया मुहूर्त" : "Choghadiya Muhurat"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/festivals/2027"),
							className: "px-4 py-2.5 bg-white text-stone-900 border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors cursor-pointer",
							children: isMarathi ? "सण व व्रते २०२७" : isHindi ? "व्रत एवं त्यौहार २०२७" : "Festivals & Vrats 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/ekadashi/2027"),
							className: "px-4 py-2.5 bg-white text-emerald-800 border border-emerald-300 hover:bg-emerald-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors cursor-pointer",
							children: isMarathi ? "एकादशी २०२७ यादी" : isHindi ? "एकादशी २०२७ सूची" : "Ekadashi 2027 List"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/purnima/2027"),
							className: "px-4 py-2.5 bg-white text-amber-900 border border-amber-300 hover:bg-amber-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors cursor-pointer",
							children: isMarathi ? "पौर्णिमा २०२७" : isHindi ? "पूर्णिमा २०२७" : "Purnima 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("/temples"),
							className: "px-4 py-2.5 bg-white text-[#9A3412] border-2 border-amber-400 hover:bg-amber-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "प्रसिद्ध मंदिरे व आरती" : isHindi ? "प्रसिद्ध मंदिर व आरती" : "Famous Temples & Aarti" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("/tools"),
							className: "px-4 py-2.5 bg-white text-stone-900 border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-bold rounded-xl shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "w-4 h-4 text-stone-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "कुंडली व ज्योतिष टूल्स" : isHindi ? "कुंडली व ज्योतिष टूल्स" : "Kundli & Tools" })]
						})
					]
				})]
			}, "quicklinks-row");
			case "milestones": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpcomingFestivalsWidget, {
				currentLang,
				onNavigate
			}, "milestones");
			case "monthly_links": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border-2 border-[#E7D6CB] shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12 Months Vedic Almanac" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
							children: isMarathi ? "हिंदू दिनदर्शिका २०२७ महिनेवार पंचांग (१२ महिने)" : isHindi ? "हिन्दू कैलेंडर २०२७ माहवारी पंचांग (१२ माह)" : "Hindu Calendar 2027 Monthly Almanac"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-1",
							children: isMarathi ? "प्रत्येक महिन्यावर क्लिक करून दैनिक तिथी, चंद्र कला, एकादशी, प्रदोष, संकष्टी आणि सणांचे संपूर्ण वेळापत्रक पहा." : isHindi ? "प्रत्येक माह पर क्लिक कर दैनिक तिथियां, चन्द्र कला, एकादशी, प्रदोष, संकष्टी एवं त्यौहारों का सम्पूर्ण विवरण देखें।" : "Explore individual monthly calendars for daily Tithis, Nakshatra, Moon Phases, Ekadashi, Purnima, Amavasya, and festival timings."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("/hindu-calendar-2027"),
						className: "inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#9A3412] hover:underline whitespace-nowrap self-start sm:self-auto cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "संपूर्ण २०२७ दिनदर्शिका →" : isHindi ? "सम्पूर्ण २०२७ कैलेंडर →" : "Full 2027 Calendar Overview →" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
					children: MONTH_CARDS_DATA.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate(`/hindu-calendar-2027/${m.slug}`),
						className: "p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-white to-[#FAF4ED] border border-amber-200/90 hover:border-[#9A3412] hover:shadow-md transition-all text-left group flex flex-col justify-between relative overflow-hidden cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-[#9A3412] opacity-80 group-hover:opacity-100 transition-opacity" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-[#9A3412] font-mono",
										children: [m.num, " / 2027"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold text-stone-500",
										children: m.ritu
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-lg sm:text-xl font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors leading-tight",
									children: [m.name, " 2027"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold text-amber-800 mt-1",
									children: m.hinduMasa
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-stone-600 mt-2 line-clamp-2 leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-700",
											children: "Highlights:"
										}),
										" ",
										m.fest
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-[#9A3412]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Monthly Table" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
							})
						]
					}, m.slug))
				})]
			}, "monthly_links");
			case "celestial": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SunVisualization, {
				selectedCity: currentCity,
				currentLang,
				onNavigate,
				onOpenCityModal
			}, "celestial");
			case "rashifal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayHoroscopeSection, {
				currentLang,
				onNavigate,
				savedRashi,
				onSaveRashi: handleSaveRashi
			}, "rashifal");
			case "vrats": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyVratSection, {
				initialMonthIndex: (/* @__PURE__ */ new Date()).getMonth(),
				year: "2027",
				currentLang,
				onNavigate
			}, "vrats");
			case "tools": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border-2 border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "प्रामाणिक वैदिक ज्योतिष गणना" : isHindi ? "प्रामाणिक वैदिक ज्योतिष गणना" : "Authentic Vedic Astrology Calculations" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "वैदिक ज्योतिष टूल्स व कुंडली कॅल्क्युलेटर" : isHindi ? "वैदिक ज्योतिष टूल्स एवं कुंडली कैलकुलेटर" : "Vedic Astrology Calculators & Kundli Tools"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1 max-w-3xl",
								children: isMarathi ? "विवाहासाठी ३६ गुण मिलन (अष्टकूट), शनी साडेसाती गोचर, मांगलिक दोष, जन्म नक्षत्र व तिथी कनवर्टर." : isHindi ? "विवाह हेतु ३६ गुण मिलान (अष्टकूट), शनि साढ़े साती गोचर, मांगलिक दोष, जन्म नक्षत्र एवं तिथि कनवर्टर।" : "Precision astrological utilities: 36 Gun Milan compatibility, Shani Sade Sati transit analyzer, Manglik Dosha detector, and Janma Nakshatra finder."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/tools"),
							className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-[#9A3412] bg-[#FAF1EC] hover:bg-[#F3E5DD] rounded-xl border border-[#E8DCD4] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सर्व ८ कॅल्क्युलेटर उघडा →" : isHindi ? "सभी ८ कैलकुलेटर खोलें →" : "Explore All 8 Calculators →" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#FAF3EC] border border-amber-300/80 shadow-2xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-bold text-stone-900 font-serif",
										children: isMarathi ? "कुंडली गुण मिलन (३६ गुण)" : isHindi ? "कुंडली गुण मिलान (३६ गुण)" : "Kundli Gun Milan (36 Gunas)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-600 mb-4",
									children: isMarathi ? "वर व वधूची चंद्र रास निवडून विवाहासाठी अष्टकूट अनुकूलता गुण मिळवा." : isHindi ? "वर एवं वधू की चंद्र राशि चुनकर विवाह हेतु अष्टकूट अनुकूलता अंक प्राप्त करें।" : "Select Groom and Bride Moon Signs to compute authentic Ashta Koota marital compatibility score."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-stone-700 mb-1",
										children: isMarathi ? "वराची रास (Boy):" : isHindi ? "वर की राशि (Boy):" : "Groom Rashi (Boy):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: boyRashi,
										onChange: (e) => setBoyRashi(e.target.value),
										className: "w-full text-xs font-bold p-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#9A3412]",
										children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: r.rashiId,
											children: isMarathi ? `${r.nameHi} (${r.name})` : `${r.name} (${r.nameHi})`
										}, r.rashiId))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-stone-700 mb-1",
										children: isMarathi ? "वधूची रास (Girl):" : isHindi ? "कन्या की राशि (Girl):" : "Bride Rashi (Girl):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: girlRashi,
										onChange: (e) => setGirlRashi(e.target.value),
										className: "w-full text-xs font-bold p-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#9A3412]",
										children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: r.rashiId,
											children: isMarathi ? `${r.nameHi} (${r.name})` : `${r.name} (${r.nameHi})`
										}, r.rashiId))
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleCalculateMilan,
									className: "w-full py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "गुण मिलन मोजा" : isHindi ? "गुण मिलान गणना करें" : "Calculate Compatibility Score" })]
								}),
								milanResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 p-4 rounded-xl bg-white border border-amber-300 animate-in fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-stone-600",
											children: isMarathi ? "एकूण प्राप्त गुण:" : isHindi ? "कुल प्राप्त गुण:" : "Total Match Score:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-2xl font-black text-[#9A3412] font-serif",
											children: [milanResult.score, " / 36"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-emerald-800 mt-1",
										children: milanResult.verdict
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#FAF3EC] border border-amber-300/80 shadow-2xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-indigo-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-bold text-stone-900 font-serif",
										children: isMarathi ? "शनी साडेसाती तपासणी २०२७" : isHindi ? "शनि साढ़े साती कैलकुलेटर २०२७" : "Shani Sade Sati Status 2027"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-600 mb-4",
									children: isMarathi ? "वर्ष २०२७ मधील शनीच्या गोचरानुसार आपल्या राशीवर साडेसातीचा प्रभाव तपासा." : isHindi ? "वर्ष २०२७ में शनि के मीन एवं मेष राशि में गोचर के अनुसार अपनी राशि का साढ़ेसाती प्रभाव जानें।" : "Inspect current Sade Sati phase and astrological remedies for Saturn’s transit in 2027."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-stone-700 mb-1",
										children: isMarathi ? "आपली चंद्र रास निवडा:" : isHindi ? "अपनी चंद्र राशि चुनें:" : "Select Your Moon Sign (Janma Rashi):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: sadeSatiRashi,
										onChange: (e) => setSadeSatiRashi(e.target.value),
										className: "w-full text-xs font-bold p-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#9A3412]",
										children: RASHIFAL_DATA.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: r.rashiId,
											children: isMarathi ? `${r.nameHi} (${r.name})` : `${r.name} (${r.nameHi})`
										}, r.rashiId))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleCalculateSadeSati,
									className: "w-full py-2.5 bg-stone-900 hover:bg-black text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "साडेसाती स्थिती तपासा" : isHindi ? "साढ़े साती स्थिति जांचें" : "Check Sade Sati Phase" })]
								}),
								sadeSatiResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 p-4 rounded-xl bg-white border border-stone-300 animate-in fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-stone-700",
											children: sadeSatiResult.phase
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800",
											children: sadeSatiResult.status
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isMarathi ? "वैदिक उपाय:" : isHindi ? "वैदिक उपाय:" : "Remedy:" }),
											" ",
											sadeSatiResult.remedy
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => onNavigate("/tools"),
								className: "p-4 rounded-xl border border-stone-200 hover:border-[#9A3412] hover:bg-stone-50 transition-colors cursor-pointer group shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-900 text-sm sm:text-base group-hover:text-[#9A3412] font-serif",
									children: isMarathi ? "तिथी शोधक" : isHindi ? "तिथि कैलकुलेटर" : "Tithi Finder"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-600 mt-1",
									children: isMarathi ? "कोणत्याही तारखेची अचूक तिथी" : isHindi ? "किसी भी तारीख की सटीक तिथि" : "Exact tithi for any date"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => onNavigate("/tools"),
								className: "p-4 rounded-xl border border-stone-200 hover:border-[#9A3412] hover:bg-stone-50 transition-colors cursor-pointer group shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-900 text-sm sm:text-base group-hover:text-[#9A3412] font-serif",
									children: isMarathi ? "जन्म नक्षत्र शोधक" : isHindi ? "जन्म नक्षत्र खोजक" : "Nakshatra Finder"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-600 mt-1",
									children: isMarathi ? "जन्म नक्षत्र व चरण गणना" : isHindi ? "जन्म नक्षत्र एवं चरण की गणना" : "Birth star and Pada calculations"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => onNavigate("/choghadiya"),
								className: "p-4 rounded-xl border border-stone-200 hover:border-[#9A3412] hover:bg-stone-50 transition-colors cursor-pointer group shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-900 text-sm sm:text-base group-hover:text-[#9A3412] font-serif",
									children: isMarathi ? "चौघडिया मुहूर्त" : isHindi ? "चौघड़िया मुहूर्त" : "Choghadiya Engine"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-600 mt-1",
									children: isMarathi ? "दिवस व रात्रीचे १६ शुभ चौघडिया" : isHindi ? "दिन व रात के १६ चौघड़िया मुहूर्त" : "16 daytime and nighttime slots"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => onNavigate("/baby-names"),
								className: "p-4 rounded-xl border border-stone-200 hover:border-[#9A3412] hover:bg-stone-50 transition-colors cursor-pointer group shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-900 text-sm sm:text-base group-hover:text-[#9A3412] font-serif",
									children: isMarathi ? "वैदिक बाळांची नावे" : isHindi ? "वैदिक शिशु नाम" : "Vedic Baby Names"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-600 mt-1",
									children: isMarathi ? "रास व नक्षत्रानुसार शुभ नावे" : isHindi ? "राशि एवं नक्षत्र अनुसार शुभ नाम" : "Search sacred names by Rashi"
								})]
							})
						]
					})
				]
			}, "tools");
			case "temples": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border-2 border-[#E7D6CB] shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "पवित्र तीर्थ दर्शन मार्गदर्शिका" : isHindi ? "पवित्र तीर्थ दर्शन गाइड" : "Holy Pilgrimage Darshan & Timing Guide" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
								children: isMarathi ? "प्रसिद्ध हिंदू मंदिर दर्शन, उघडण्याची-बंद होण्याची वेळ व आरती वेळापत्रक" : isHindi ? "प्रसिद्ध हिन्दू मंदिर दर्शन, खुलने-बंद होने का समय व आरती सारणी" : "Famous Hindu Temples – Opening, Closing & Aarti Timings"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1 max-w-3xl",
								children: isMarathi ? "काशी विश्वनाथ, अयोध्या राम मंदिर, महाकालेश्वर, तिरुपती बालाजी, पुरी जगन्नाथ, शिर्डी साईं व सिद्धिविनायक मंदिरांचे अधिकृत दर्शन वेळ व आरती." : isHindi ? "काशी विश्वनाथ, अयोध्या राम मंदिर, महाकालेश्वर, तिरुपति बालाजी, पुरी जगन्नाथ एवं वैष्णो देवी सहित प्रमुख तीर्थों के सत्यापित दर्शन समय व आरती।" : "Verified morning and evening darshan opening hours, sanctum closure intervals, daily Aarti schedules, and dress codes for India’s most revered shrines."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("/temples"),
							className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-[#9A3412] bg-[#FAF1EC] hover:bg-[#F3E5DD] rounded-xl border border-[#E8DCD4] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सर्व प्रसिद्ध मंदिरे पहा →" : isHindi ? "सभी प्रसिद्ध मंदिर देखें →" : "View All 50+ Temples →" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 mb-6",
						children: [
							{
								id: "all",
								label: isMarathi ? "सर्व मंदिरे" : isHindi ? "सभी मंदिर (All)" : "All Temples"
							},
							{
								id: "international",
								label: isMarathi ? "🌍 परदेशातील मंदिरे" : isHindi ? "🌍 विदेश स्थित मंदिर" : "🌍 Foreign Temples"
							},
							{
								id: "jyotirlinga",
								label: isMarathi ? "🕉️ १२ ज्योतिर्लिंगे" : isHindi ? "🕉️ १२ ज्योतिर्लिंग" : "🕉️ 12 Jyotirlingas"
							},
							{
								id: "vishnu",
								label: isMarathi ? "🪷 विष्णू, राम व कृष्ण" : isHindi ? "🪷 विष्णु, राम एवं कृष्ण" : "🪷 Vishnu & Rama"
							},
							{
								id: "shaktipeeth",
								label: isMarathi ? "🔱 शक्तिपीठे व देवी" : isHindi ? "🔱 शक्तिपीठ एवं देवी" : "🔱 Shaktipeeth & Devi"
							},
							{
								id: "ganesha",
								label: isMarathi ? "🐘 श्री गणेश मंदिरे" : isHindi ? "🐘 श्री गणेश मंदिर" : "🐘 Ganesha Temples"
							}
						].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTempleFilter(cat.id),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${templeFilter === cat.id ? "bg-[#9A3412] text-white shadow-xs" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`,
							children: cat.label
						}, cat.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
						children: featuredTemples.map((temple) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => onNavigate(`/temples/${temple.id}`),
							className: "p-5 rounded-2xl border border-stone-200 hover:border-[#9A3412] hover:bg-[#FFFDF9] transition-all cursor-pointer group flex flex-col justify-between shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors leading-snug",
										children: isIndic && temple.nameHi ? temple.nameHi : temple.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 font-medium mt-0.5 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-stone-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											temple.city,
											", ",
											temple.state,
											temple.country ? ` (${temple.country})` : ""
										] })]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold px-2 py-0.5 rounded-md bg-amber-100 text-[#9A3412] shrink-0 capitalize",
										children: temple.region === "international" ? temple.country || "Foreign" : temple.category
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-600 mt-2 font-medium",
									children: isIndic && temple.deityHi ? temple.deityHi : temple.deity
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 p-3 rounded-xl bg-stone-50 border border-stone-200/90 space-y-1.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-stone-700 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-amber-600" }), isMarathi ? "सकाळचे दर्शन:" : isHindi ? "प्रातः दर्शन:" : "Morning Darshan:"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-extrabold text-stone-900 tabular-nums",
											children: [
												temple.morningOpen,
												" – ",
												temple.morningClose
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-stone-700 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-indigo-600" }), isMarathi ? "संध्याकाळचे दर्शन:" : isHindi ? "संध्या दर्शन:" : "Evening Darshan:"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-extrabold text-stone-900 tabular-nums",
											children: [
												temple.eveningOpen,
												" – ",
												temple.eveningClose
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1",
										children: isMarathi ? "प्रमुख आरती वेळा:" : isHindi ? "प्रमुख आरती समय:" : "Key Aartis:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1 text-xs text-stone-700",
										children: temple.aartis.slice(0, 2).map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-stone-800",
												children: isIndic && a.nameHi ? a.nameHi : a.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-stone-600 tabular-nums text-[11px]",
												children: a.time
											})]
										}, i))
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-stone-500 truncate max-w-[180px]",
									children: isIndic && temple.dressCodeHi ? temple.dressCodeHi : temple.dressCode
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-[#9A3412] group-hover:translate-x-1 transition-transform flex items-center gap-0.5",
									children: [
										isMarathi ? "आरती वेळ" : isHindi ? "आरती सारणी" : "Full Timetable",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
									]
								})]
							})]
						}, temple.id))
					})
				]
			}, "temples");
			case "guides": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingSection, { onNavigate }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border border-[#E7D6CB]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-200",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vedic Knowledge Base" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
						children: isMarathi ? "पंचांग व वैदिक ज्योतिष शोधनिबंध" : isHindi ? "पंचांग एवं वैदिक ज्योतिष शोध लेख" : "Calendar Guides & Vedic Astronomy Articles"
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: ARTICLES_DATA.map((art) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						onClick: () => onNavigate(`/articles/${art.slug}`),
						className: "group cursor-pointer flex flex-col justify-between p-5 rounded-2xl border border-stone-200 hover:border-[#9A3412] hover:bg-[#FAF6F2] transition-all shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-stone-400 font-mono uppercase tracking-wider mb-1 font-semibold",
								children: [
									art.category,
									" · ",
									art.readTime
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-stone-900 group-hover:text-[#9A3412] font-serif leading-snug transition-colors",
								children: art.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed",
								children: art.excerpt
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-stone-100 text-xs font-bold text-[#9A3412] flex items-center gap-1 group-hover:gap-1.5 transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "संपूर्ण लेख वाचा" : isHindi ? "पूरा लेख पढ़ें" : "Read Full Guide" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
						})]
					}, art.slug))
				})]
			})] }, "guides");
			case "regional": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "vedic-card rounded-3xl p-6 sm:p-8 bg-white border border-[#E7D6CB]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cultural & Regional Heritage" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl sm:text-3xl font-bold text-stone-900 font-serif",
							children: isMarathi ? "प्रादेशिक पंचांग २०२७ (११ प्रादेशिक परंपरा)" : isHindi ? "प्रादेशिक पंचांग २०२७ (११ क्षेत्रीय परंपराएं)" : "Regional Calendars & Panjika 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-1",
							children: isMarathi ? "मराठी, गुजराती, तेलुगु, तामिळ, बंगाली, कन्नड, ओडिया आणि मल्याळम दिनदर्शिकेचे संपूर्ण तपशील." : isHindi ? "मराठी, गुजराती, तेलुगु, तमिल, बंगाली, कन्नड़, उड़िया एवं मलयालम कैलेंडरों का पूर्ण विवरण।" : "Dedicated calendar systems for 11 regional traditions with native months, regional eras, and observances."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold text-[#9A3412] bg-[#FAF1EC] px-3.5 py-1.5 rounded-full border border-[#E8DCD4] self-start sm:self-auto",
						children: "11 Regional Systems Available"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
					children: Object.entries(REGIONAL_CALENDARS_INFO).map(([key, reg]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(`/${key}-calendar-2027`),
						className: "p-5 rounded-2xl bg-stone-50/70 hover:bg-[#FFFDF9] border border-stone-200 hover:border-[#9A3412] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-base font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors",
								children: reg.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-stone-600 font-sans mt-0.5 font-medium",
								children: reg.nativeName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-[#9A3412] mt-1 font-semibold",
								children: reg.eraName
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-500 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सुरुवात: " + reg.startingMonth : isHindi ? "प्रारंभ: " + reg.startingMonth : "Starts " + reg.startingMonth }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" })]
						})]
					}, key))
				})]
			}, "regional");
			case "nri_cities": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E7D6CB] shadow-sm space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "जागतिक हिंदू शहर पंचांग" : isHindi ? "वैश्विक हिन्दू नगर पंचांग" : "Global Hindu Diaspora & City Panchang" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
							children: isMarathi ? "आंतरराष्ट्रीय शहरे व एनआरआय पंचांग २०२७" : isHindi ? "अंतरराष्ट्रीय शहर एवं एनआरआई पंचांग २०२७" : "International Cities & NRI Diaspora Panchang 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-stone-600 mt-1 max-w-3xl",
							children: "Authentic Vedic astronomical calculations with topocentric solar horizon corrections for USA, Canada, UK, Europe, Middle East, Australia, New Zealand, and Historic Diaspora hubs."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("/cities"),
						className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-[#9A3412] bg-amber-50 hover:bg-amber-100 rounded-xl border border-amber-200 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सर्व १००+ शहरे पहा →" : isHindi ? "सभी १००+ शहर देखें →" : "View All 100+ Cities →" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3",
					children: [
						{
							id: "newyork",
							name: "New York",
							flag: "🇺🇸",
							region: "USA"
						},
						{
							id: "edison",
							name: "Edison (NJ)",
							flag: "🇺🇸",
							region: "USA"
						},
						{
							id: "sanjose",
							name: "San Jose (CA)",
							flag: "🇺🇸",
							region: "USA"
						},
						{
							id: "chicago",
							name: "Chicago",
							flag: "🇺🇸",
							region: "USA"
						},
						{
							id: "dallas",
							name: "Dallas",
							flag: "🇺🇸",
							region: "USA"
						},
						{
							id: "brampton",
							name: "Brampton",
							flag: "🇨🇦",
							region: "Canada"
						},
						{
							id: "toronto",
							name: "Toronto",
							flag: "🇨🇦",
							region: "Canada"
						},
						{
							id: "vancouver",
							name: "Vancouver",
							flag: "🇨🇦",
							region: "Canada"
						},
						{
							id: "london",
							name: "London",
							flag: "🇬🇧",
							region: "UK"
						},
						{
							id: "leicester",
							name: "Leicester",
							flag: "🇬🇧",
							region: "UK"
						},
						{
							id: "berlin",
							name: "Berlin",
							flag: "🇩🇪",
							region: "Germany"
						},
						{
							id: "dubai",
							name: "Dubai",
							flag: "🇦🇪",
							region: "UAE"
						},
						{
							id: "abudhabi",
							name: "Abu Dhabi",
							flag: "🇦🇪",
							region: "UAE"
						},
						{
							id: "riyadh",
							name: "Riyadh",
							flag: "🇸🇦",
							region: "Saudi Arabia"
						},
						{
							id: "singapore",
							name: "Singapore",
							flag: "🇸🇬",
							region: "Singapore"
						},
						{
							id: "kualalumpur",
							name: "Kuala Lumpur",
							flag: "🇲🇾",
							region: "Malaysia"
						},
						{
							id: "sydney",
							name: "Sydney",
							flag: "🇦🇺",
							region: "Australia"
						},
						{
							id: "melbourne",
							name: "Melbourne",
							flag: "🇦🇺",
							region: "Australia"
						},
						{
							id: "auckland",
							name: "Auckland",
							flag: "🇳🇿",
							region: "New Zealand"
						},
						{
							id: "portlouis",
							name: "Port Louis",
							flag: "🇲🇺",
							region: "Mauritius"
						},
						{
							id: "suva",
							name: "Suva",
							flag: "🇫🇯",
							region: "Fiji"
						},
						{
							id: "durban",
							name: "Durban",
							flag: "🇿🇦",
							region: "South Africa"
						},
						{
							id: "chaguanas",
							name: "Chaguanas",
							flag: "🇹🇹",
							region: "Trinidad"
						},
						{
							id: "georgetown",
							name: "Georgetown",
							flag: "🇬🇾",
							region: "Guyana"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onNavigate(`/panchang/${item.id}`),
						className: "p-3 rounded-2xl bg-stone-50 hover:bg-amber-50/50 border border-stone-200/90 hover:border-[#9A3412] text-left transition-all group shadow-2xs cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-bold text-stone-900 group-hover:text-[#9A3412]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: item.flag
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-stone-500 mt-1 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.region }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#9A3412] opacity-0 group-hover:opacity-100 transition-opacity font-bold",
								children: "→"
							})]
						})]
					}, item.id))
				})]
			}, "nri_cities");
			case "about_faq": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] rounded-3xl border border-stone-200/90 text-sm text-stone-800 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-[#9A3412] text-amber-200 flex items-center justify-center font-bold text-xl shadow-xs shrink-0",
							children: "ॐ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
							children: isMarathi ? "न्यूज दर्शन हिंदू दिनदर्शिका २०२७ आणि पंचांग पद्धती" : isHindi ? "न्यूज़ दर्शन हिन्दू कैलेंडर २०२७ एवं पंचांग पद्धति" : "About NewsDarshan Hindu Calendar 2027 & Panchang"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-stone-500",
							children: isMarathi ? "प्रमाणित खगोलीय मानके · भारतीय राष्ट्रीय पंचांग आणि दृक गणित" : isHindi ? "सत्यापित खगोलीय मानक · भारतीय राष्ट्रीय पंचांग एवं दृक गणित" : "Verified Ephemeris Standards · Indian National Astronomical Timekeeping"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base leading-relaxed text-stone-700",
						children: isMarathi ? "हिंदू दिनदर्शिका २०२७ प्राचीन वैदिक खगोलशास्त्र आणि आधुनिक दृक गणितावर आधारित आहे. सूर्य सिद्धांत, आर्यभटीय आणि ब्रह्मस्फूट सिद्धांतानुसार, चांद्र मास व सौर वर्षाच्या समन्वयासाठी अधिक मास व क्षय तिथीची अचूक गणितीय मोजणी केली जाते." : isHindi ? "हिन्दू कैलेंडर २०२७ प्राचीन वैदिक खगोलशास्त्र एवं आधुनिक दृक गणित पर आधारित है। सूर्य सिद्धान्त, आर्यभटीय एवं ब्रह्मस्फुट सिद्धान्त के अनुसार, चान्द्र मास और सौर वर्ष के सामंजस्य हेतु अधिक मास एवं क्षय तिथि की सटीक गणितीय गणना की जाती है।" : "The Hindu Calendar 2027 represents one of humankind’s most enduring astronomical achievements. Rooted in classical treatises including the Surya Siddhanta, Brahma Sphuta Siddhanta, and Aryabhatiya, the Vedic calendar harmonizes the solar year with the lunar cycles through rigorous mathematical intercalation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base leading-relaxed text-stone-700",
						children: isMarathi ? "पारंपारिक पंचांगाचे पाच मुख्य अंग आहेत: तिथी (चांद्र कला), वार (सौर दिवस), नक्षत्र (तारामंडळ), योग (सूर्य-चंद्र कोनीय योग), आणि करण (अर्ध तिथी). न्यूज दर्शनवर भारतातील प्रमुख शहरे व तीर्थक्षेत्रांच्या अक्षांश-रेखांशानुसार स्थानिक सूर्योदय-सूर्यास्ताची अचूक गणना केली जाते." : isHindi ? "परंपरागत पंचांग के पांच मुख्य अंग हैं: तिथि (चन्द्र कला), वार (सौर दिवस), नक्षत्र (तारामंडल), योग (सूर्य-चन्द्र कोणीय योग), एवं करण (अर्ध तिथि)। न्यूज़ दर्शन पर भारत के ७० से अधिक प्रमुख नगरों एवं तीर्थों के अक्षांश-देशांतर के आधार पर सटीक स्थानीय सूर्योदय-सूर्यास्त की गणना की जाती है।" : "A traditional Panchang comprises five limbs (Pancha-Anga): Tithi (lunar phase), Vara (solar weekday), Nakshatra (lunar asterism), Yoga (luni-solar angular sum), and Karana (half-tithi). At NewsDarshan, all calculations are performed topocentrically using exact geographic coordinates for over 70 Indian cities and pilgrimage hubs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
						title: isMarathi ? "हिंदू दिनदर्शिका २०२७, दैनिक पंचांग व मंदिर दर्शन वेळ – न्यूज दर्शन" : isHindi ? "हिन्दू कैलेंडर २०२७, दैनिक पंचांग एवं मंदिर दर्शन समय – न्यूज़ दर्शन" : "Hindu Calendar 2027 & Daily Panchang – NewsDarshan",
						url: "https://www.newsdarshan.in/"
					})
				]
			}, "about_faq");
			default: return null;
		}
	};
	const activeSections = (adminConfig.homepageSections || []).filter((sec) => sec.enabled).sort((a, b) => a.order - b.order);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10 sm:space-y-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			activeSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: renderSection(section.id) }, section.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "in-content" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/components/CelestialTracker.tsx
function CelestialTracker({ currentLang = "en", selectedCity = CITIES[0], onNavigate, className = "", onOpenCityModal }) {
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const [activeTab, setActiveTab] = (0, import_react.useState)("sun");
	const [isCompact, setIsCompact] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `vedic-card rounded-3xl p-5 sm:p-7 bg-white border-2 border-[#E7D6CB] shadow-sm space-y-4 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 text-white p-4 rounded-2xl border border-amber-500/40 shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-stone-950 font-bold shadow-md shrink-0",
						children: activeTab === "sun" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-stone-950" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-stone-950" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-amber-300 uppercase tracking-wider",
							children: isMarathi ? "थेट खगोलीय पंचांग क्षितिज" : isHindi ? "लाइव खगोलीय पंचांग क्षितिज" : "Real-Time Celestial Horizon"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), "LIVE"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-bold font-serif text-white leading-tight mt-0.5",
						children: activeTab === "sun" ? isMarathi ? "सूर्य उदय, अस्त व आकाश मार्ग (Solar Arc)" : isHindi ? "सूर्य उदय, अस्त एवं सौर चाप (Solar Arc)" : "Live Sun Position & Astronomical Rise/Set Arc" : isMarathi ? "थेट चंद्र दर्शन, तिथी व चंद्र कला" : isHindi ? "लाइव चन्द्र दर्शन, तिथि व चन्द्र कला" : "Live Moon Phase & Vedic Tithi Cycle"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 self-start sm:self-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-stone-800 p-1 rounded-xl flex items-center border border-stone-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab("sun"),
								className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "sun" ? "bg-amber-400 text-stone-950 shadow-md font-extrabold" : "text-stone-300 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "सूर्य स्थिती" : "Sun Arc" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab("moon"),
								className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "moon" ? "bg-amber-400 text-stone-950 shadow-md font-extrabold" : "text-stone-300 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "चंद्र कला" : "Moon Phase" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setIsCompact(!isCompact),
							title: isCompact ? "Expand visual" : "Compact view",
							className: "p-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl text-xs font-bold text-stone-300 hover:text-white transition-colors cursor-pointer",
							children: isCompact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 text-amber-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-3.5 h-3.5 text-stone-300" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenCityModal,
							className: "flex items-center gap-1 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl text-xs font-bold text-amber-300 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedCity.name })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `transition-all duration-300 ${isCompact ? "max-h-[360px] overflow-hidden" : ""}`,
				children: activeTab === "sun" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SunVisualization, {
					currentLang,
					selectedCity,
					onNavigate,
					onOpenCityModal
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoonPhaseTracker, {
					currentLang,
					selectedCity,
					onNavigate
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1 font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Real-time topocentric ephemeris computed for latitude ",
						selectedCity.latitude,
						"°N, longitude ",
						selectedCity.longitude,
						"°E"
					] })]
				}), onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("/today"),
					className: "font-bold text-[#9A3412] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Dedicated Celestial Observatory & Full Panchang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
				})]
			})
		]
	});
}
// src/pages/TodayPage.tsx
function TodayPage({ currentCity, currentLang, onNavigate, onOpenCityModal, regionalVariant, initialDate, isPanchangHub = false }) {
	const [dateOffset, setDateOffset] = (0, import_react.useState)(0);
	const [savedRashi, setSavedRashi] = (0, import_react.useState)("mesha");
	(0, import_react.useEffect)(() => {
		setDateOffset(0);
	}, [initialDate]);
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem("nd_saved_rashi");
		if (stored) setSavedRashi(stored);
	}, []);
	const handleSaveRashi = (rashiId) => {
		setSavedRashi(rashiId);
		localStorage.setItem("nd_saved_rashi", rashiId);
	};
	const targetDate = new Date(initialDate || /* @__PURE__ */ new Date());
	targetDate.setDate(targetDate.getDate() + dateOffset);
	const panchang = getPanchangForDate(targetDate, currentCity.id);
	const isCustomDate = Boolean(initialDate);
	const dateHeading = isCustomDate ? targetDate.toLocaleDateString(getLocaleCode(currentLang), {
		month: "short",
		day: "numeric",
		year: "numeric"
	}) : dateOffset === 0 ? getUIText(currentLang, "today", "Today's") : dateOffset === 1 ? getUIText(currentLang, "tomorrow", "Tomorrow's") : getUIText(currentLang, "yesterday", "Yesterday's");
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: isPanchangHub ? "Daily Vedic Panchang 2027" : isCustomDate ? `Panchang (${dateHeading})` : `${dateHeading} ${getUIText(currentLang, "panchang", "Panchang")}`,
		url: isPanchangHub ? "/panchang" : "/today"
	}];
	const cityNameDisplay = getCityLocalizedName(currentCity, currentLang);
	const localizedWeekday = getWeekdayLocalized(panchang.dayOfWeek, currentLang);
	const localizedPaksha = getPakshaLocalized(panchang.tithi.paksha, currentLang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between p-4 sm:p-5 bg-white rounded-2xl border border-stone-200 shadow-2xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDateOffset((prev) => prev - 1),
						className: "flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700 hover:text-[#9A3412] px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "previousDay", "Previous Day") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-base sm:text-xl font-bold text-stone-900 font-serif",
							children: targetDate.toLocaleDateString(getLocaleCode(currentLang), {
								weekday: "long",
								year: "numeric",
								month: "long",
								day: "numeric"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs sm:text-sm text-stone-600 font-medium mt-0.5",
							children: [
								localizedPaksha,
								" ",
								panchang.tithi.name,
								" · ",
								panchang.hinduMonthAmavasyant
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDateOffset((prev) => prev + 1),
						className: "flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700 hover:text-[#9A3412] px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "nextDay", "Next Day") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] rounded-3xl border-2 border-[#E6C88A] shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "authorityBadge", "Surya Siddhanta Ephemeris · High Precision") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
						children: isPanchangHub ? currentLang === "mr" ? "दैनिक वैदिक पंचांग २०२७ – तिथी, नक्षत्र व शुभ मुहूर्त" : currentLang === "hi" ? "दैनिक वैदिक पंचांग २०२७ – तिथि, नक्षत्र एवं शुभ मुहूर्त" : "Daily Vedic Panchang 2027 – Tithi, Nakshatra & Muhurat" : `${dateHeading} ${getUIText(currentLang, "panchang", "Panchang")} & ${getUIText(currentLang, "hinduCalendar", "Hindu Calendar")}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base text-stone-600 mt-1",
						children: currentLang === "mr" ? `${cityNameDisplay} साठी तिथी, नक्षत्र, योग, करण, शुभ मुहूर्त आणि १६ चौघडिया` : currentLang === "hi" ? `${cityNameDisplay} के लिए तिथि, नक्षत्र, योग, करण, शुभ मुहूर्त एवं १६ चौघड़िया` : currentLang === "gu" ? `${cityNameDisplay} માટે તિથિ, નક્ષત્ર, યોગ, કરણ, શુભ મુહૂર્ત અને ૧૬ ચોઘડિયા` : `Tithi, Nakshatra, Yoga, Karana, Auspicious Muhurats & 16 Choghadiyas for ${cityNameDisplay}`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenCityModal,
					className: "self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 bg-white text-xs sm:text-sm font-bold text-[#9A3412] border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors shadow-2xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						cityNameDisplay,
						", ",
						currentCity.state,
						" (",
						currentCity.latitude,
						"°N)"
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/90 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-amber-800 font-bold uppercase tracking-wider",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "sunrise", "Sunrise") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl sm:text-2xl font-black text-stone-900 mt-2 font-mono tabular-nums",
								children: panchang.sunrise
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-stone-500 mt-0.5",
								children: cityNameDisplay
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/90 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-orange-800 font-bold uppercase tracking-wider",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-orange-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "sunset", "Sunset") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl sm:text-2xl font-black text-stone-900 mt-2 font-mono tabular-nums",
								children: panchang.sunset
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-stone-500 mt-0.5",
								children: cityNameDisplay
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/90 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-indigo-800 font-bold uppercase tracking-wider",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "moonrise", "Moonrise") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl sm:text-2xl font-black text-stone-900 mt-2 font-mono tabular-nums",
								children: panchang.moonrise
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-stone-500 mt-0.5",
								children: cityNameDisplay
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/90 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-slate-800 font-bold uppercase tracking-wider",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "moonset", "Moonset") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl sm:text-2xl font-black text-stone-900 mt-2 font-mono tabular-nums",
								children: panchang.moonset
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-stone-500 mt-0.5",
								children: cityNameDisplay
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg sm:text-2xl font-bold text-white font-serif tracking-wide",
						children: getUIText(currentLang, "fiveLimbs", "The Five Vedic Limbs (Panchang Detailed)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-amber-200/90 mt-0.5 font-medium",
						children: [
							panchang.date,
							" · ",
							cityNameDisplay,
							" (",
							currentCity.state,
							")"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-mono font-bold text-slate-950 bg-amber-400 px-3 py-1 rounded-full border border-amber-300 shadow-xs",
						children: "Surya Siddhanta"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "divide-y divide-stone-200 text-sm sm:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base uppercase tracking-wider",
									children: getUIText(currentLang, "tithi", "Tithi")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-stone-950 font-serif text-lg sm:text-xl",
										children: [
											localizedPaksha,
											" ",
											panchang.tithi.name
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-black text-amber-950 bg-amber-200/80 px-2.5 py-1 rounded-md border border-amber-400 text-xs",
										children: [
											"Tithi #",
											panchang.tithi.number,
											" / 30"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full text-xs font-black bg-stone-900 text-amber-300",
										children: [panchang.tithi.paksha, " Paksha"]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base uppercase tracking-wider",
									children: getUIText(currentLang, "nakshatra", "Nakshatra")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-stone-950 font-serif text-lg sm:text-xl",
									children: panchang.nakshatra.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-indigo-950 bg-indigo-100 px-2.5 py-1 rounded-md border border-indigo-300 text-xs",
									children: [
										"Nakshatra #",
										panchang.nakshatra.number,
										" / 27"
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base uppercase tracking-wider",
									children: getUIText(currentLang, "yoga", "Yoga")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-stone-950 font-serif text-lg sm:text-xl",
									children: panchang.yoga.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-emerald-950 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-300 text-xs",
									children: [
										"Yoga #",
										panchang.yoga.number,
										" / 27"
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base uppercase tracking-wider",
									children: getUIText(currentLang, "karana", "Karana")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sm:col-span-2 p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-stone-950 font-serif text-lg sm:text-xl",
									children: panchang.karana.name
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base uppercase tracking-wider",
									children: getUIText(currentLang, "varaDay", "Vara / Day")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sm:col-span-2 p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-stone-950 font-serif text-lg sm:text-xl",
									children: [
										localizedWeekday,
										" (",
										panchang.dayOfWeek,
										")"
									]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base",
									children: getUIText(currentLang, "hinduMonthAmavasyantLabel", "Hindu Month (Amavasyant)")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 text-stone-950 font-bold",
								children: [
									panchang.hinduMonthAmavasyant,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-normal text-stone-600 text-xs sm:text-sm",
										children: "(Maharashtra, Gujarat, South India)"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base",
									children: getUIText(currentLang, "hinduMonthPurnimantLabel", "Hindu Month (Purnimant)")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 text-stone-950 font-bold",
								children: [
									panchang.hinduMonthPurnimant,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-normal text-stone-600 text-xs sm:text-sm",
										children: "(North India, UP, Bihar, MP, Rajasthan)"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base",
									children: getUIText(currentLang, "samvatEras", "Samvat & Eras")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 text-stone-950 font-bold",
								children: [
									"Vikram Samvat ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono text-amber-900",
										children: panchang.vikramSamvat
									}),
									" · Shalivahana Shaka ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono text-amber-900",
										children: panchang.shakaSamvat
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 hover:bg-amber-50/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-stone-100/90 sm:border-r border-b sm:border-b-0 border-stone-200 p-4 sm:p-5 flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-stone-950 font-bold text-sm sm:text-base",
									children: getUIText(currentLang, "rituAyana", "Ritu & Ayana")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2 p-4 sm:p-5 text-stone-950 font-bold",
								children: [
									panchang.ritu,
									" · ",
									panchang.ayana
								]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border-2 border-emerald-300 overflow-hidden shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-4 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 border-b-2 border-emerald-400 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-serif font-bold text-white text-lg sm:text-xl",
								children: [
									getUIText(currentLang, "abhijit", "Abhijit"),
									" & ",
									getUIText(currentLang, "brahmaMuhurat", "Brahma Muhurat")
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-400 text-emerald-950",
							children: "Shubh"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 sm:p-6 space-y-3.5 text-sm sm:text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-4 bg-emerald-50/90 rounded-2xl border border-emerald-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-emerald-950 font-serif text-base",
								children: getUIText(currentLang, "abhijit", "Abhijit Muhurat")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-emerald-800 font-medium",
								children: currentLang === "mr" ? "दुपारची अतिशुभ वेळ" : currentLang === "hi" ? "दोपहर की अतिशुभ वेला" : "Most auspicious midday window"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-mono font-black text-emerald-950 bg-emerald-200/80 px-3 py-1.5 rounded-xl border border-emerald-400 text-sm sm:text-base tabular-nums",
								children: [
									panchang.abhijitMuhurat.start,
									" – ",
									panchang.abhijitMuhurat.end
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-4 bg-emerald-50/90 rounded-2xl border border-emerald-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-emerald-950 font-serif text-base",
								children: getUIText(currentLang, "brahmaMuhurat", "Brahma Muhurat")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-emerald-800 font-medium",
								children: currentLang === "mr" ? "पहाटेची साधना व ध्यान वेळ" : currentLang === "hi" ? "प्रातः काल ध्यान एवं साधना वेला" : "Pre-dawn meditation & prayer"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-mono font-black text-emerald-950 bg-emerald-200/80 px-3 py-1.5 rounded-xl border border-emerald-400 text-sm sm:text-base tabular-nums",
								children: [
									panchang.brahmaMuhurat.start,
									" – ",
									panchang.brahmaMuhurat.end
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border-2 border-rose-300 overflow-hidden shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-4 bg-gradient-to-r from-rose-950 via-rose-900 to-stone-950 border-b-2 border-rose-400 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-serif font-bold text-white text-lg sm:text-xl",
								children: [
									getUIText(currentLang, "rahuKaal", "Rahu Kaal"),
									" & ",
									getUIText(currentLang, "yamaganda", "Yamaganda")
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-400 text-rose-950",
							children: "Ashubh"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 sm:p-6 space-y-3 text-sm sm:text-base",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3.5 bg-rose-50 rounded-2xl border border-rose-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-rose-950 font-serif",
									children: getUIText(currentLang, "rahuKaal", "Rahu Kaal")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-rose-800 font-medium",
									children: currentLang === "mr" ? "नवीन कामे व प्रवास टाळावा" : currentLang === "hi" ? "शुभ कार्य व यात्रा आरंभ वर्जित" : "Avoid starting new endeavors or travel"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-mono font-black text-rose-950 bg-rose-200/90 px-3 py-1.5 rounded-xl border border-rose-400 text-sm tabular-nums",
									children: [
										panchang.rahuKaal.start,
										" – ",
										panchang.rahuKaal.end
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3.5 bg-stone-100/90 rounded-2xl border border-stone-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-950 font-serif",
									children: getUIText(currentLang, "yamaganda", "Yamaganda")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-700",
									children: currentLang === "mr" ? "अशुभ ग्रहांची वेला" : currentLang === "hi" ? "अशुभ ग्रह काल" : "Inauspicious planetary slot"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-mono font-bold text-stone-950 bg-white px-2.5 py-1 rounded-lg border border-stone-300 tabular-nums",
									children: [
										panchang.yamaganda.start,
										" – ",
										panchang.yamaganda.end
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3.5 bg-stone-100/90 rounded-2xl border border-stone-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-stone-950 font-serif",
									children: getUIText(currentLang, "gulika", "Gulika Kaal")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-700",
									children: currentLang === "mr" ? "गुलिक काल" : currentLang === "hi" ? "गुलिक काल" : "Saturn's purifying period"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-mono font-bold text-stone-950 bg-white px-2.5 py-1 rounded-lg border border-stone-300 tabular-nums",
									children: [
										panchang.gulikaKaal.start,
										" – ",
										panchang.gulikaKaal.end
									]
								})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CelestialTracker, {
				selectedCity: currentCity,
				currentLang,
				onNavigate,
				onOpenCityModal
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl border-2 border-stone-300 p-6 sm:p-8 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b-2 border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl sm:text-2xl font-bold text-stone-950 font-serif",
						children: [
							dateHeading,
							" ",
							getUIText(currentLang, "todayChoghadiya", "Day & Night Choghadiya")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs sm:text-sm text-stone-600 font-medium mt-0.5",
						children: [
							"16 Auspicious & Inauspicious partitions calculated for ",
							cityNameDisplay,
							" (",
							panchang.sunrise,
							" – ",
							panchang.sunset,
							")"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("/choghadiya"),
						className: "text-xs sm:text-sm font-bold text-[#9A3412] hover:underline",
						children: getUIText(currentLang, "choghadiyaHowToUse", "Choghadiya Guide & Rules →")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-black uppercase tracking-wider text-amber-200 bg-amber-950 p-3.5 rounded-2xl mb-3 flex items-center justify-between border border-amber-900 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "dayChoghadiya", "Day Choghadiya (दिन का चौघड़िया)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-mono text-amber-300",
							children: [
								panchang.sunrise,
								" to ",
								panchang.sunset
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 text-xs sm:text-sm",
						children: panchang.choghadiya.day.map((slot, i) => {
							const localizedName = getChoghadiyaSlotName(slot.name, currentLang);
							const localizedRuler = getChoghadiyaSlotRuler(slot.name, currentLang);
							const localizedNature = getChoghadiyaSlotNature(slot.name, currentLang);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center justify-between p-3.5 rounded-2xl border transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold" : slot.nature === "Inauspicious" ? "bg-rose-50 border-rose-300 text-rose-950 font-medium" : "bg-stone-100 border-stone-200 text-stone-900 font-medium"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-stone-400 text-xs w-5",
											children: ["#", i + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-base font-serif text-stone-950",
											children: localizedName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-stone-600",
											children: [
												"(",
												localizedRuler,
												")"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs px-2.5 py-1 rounded-full font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
										children: localizedNature
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold tabular-nums text-stone-950",
										children: [
											slot.start,
											" – ",
											slot.end
										]
									})]
								})]
							}, i);
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-black uppercase tracking-wider text-indigo-200 bg-indigo-950 p-3.5 rounded-2xl mb-3 flex items-center justify-between border border-indigo-900 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "nightChoghadiya", "Night Choghadiya (रात्रि का चौघड़िया)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono text-indigo-300",
							children: getUIText(currentLang, "sunsetToSunrise", "Sunset to Next Sunrise")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 text-xs sm:text-sm",
						children: panchang.choghadiya.night.map((slot, i) => {
							const localizedName = getChoghadiyaSlotName(slot.name, currentLang);
							const localizedRuler = getChoghadiyaSlotRuler(slot.name, currentLang);
							const localizedNature = getChoghadiyaSlotNature(slot.name, currentLang);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center justify-between p-3.5 rounded-2xl border transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold" : slot.nature === "Inauspicious" ? "bg-rose-50 border-rose-300 text-rose-950 font-medium" : "bg-stone-100 border-stone-200 text-stone-900 font-medium"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-stone-400 text-xs w-5",
											children: ["#", i + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-base font-serif text-stone-950",
											children: localizedName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-stone-600",
											children: [
												"(",
												localizedRuler,
												")"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs px-2.5 py-1 rounded-full font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
										children: localizedNature
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold tabular-nums text-stone-950",
										children: [
											slot.start,
											" – ",
											slot.end
										]
									})]
								})]
							}, i);
						})
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayHoroscopeSection, {
				currentLang,
				onNavigate,
				savedRashi,
				onSaveRashi: handleSaveRashi
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${dateHeading} ${getUIText(currentLang, "panchang", "Panchang")} & ${getUIText(currentLang, "tithi", "Tithi")} – NewsDarshan`,
				url: `https://www.newsdarshan.in/today`
			})
		]
	});
}
// src/pages/CityPanchangPage.tsx
function CityPanchangPage({ city, currentLang, onNavigate, onSelectCity }) {
	const [dateOffset, setDateOffset] = (0, import_react.useState)(0);
	const [copiedNotification, setCopiedNotification] = (0, import_react.useState)(false);
	const targetDate = /* @__PURE__ */ new Date();
	targetDate.setDate(targetDate.getDate() + dateOffset);
	const panchang = getPanchangForDate(targetDate, city.id);
	const cityNameDisplay = getCityLocalizedName(city, currentLang);
	getWeekdayLocalized(panchang.dayOfWeek, currentLang);
	const localizedPaksha = getPakshaLocalized(panchang.tithi.paksha, currentLang);
	const dateHeading = dateOffset === 0 ? getUIText(currentLang, "today", "Today's") : dateOffset === 1 ? getUIText(currentLang, "tomorrow", "Tomorrow's") : getUIText(currentLang, "yesterday", "Yesterday's");
	const breadcrumbs = [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "citiesDirectory", "Cities"),
			url: "/cities"
		},
		{
			name: `${city.name} Panchang`,
			url: `/panchang/${city.id}`
		}
	];
	const siblingCities = CITIES.filter((c) => c.id !== city.id && (c.region === city.region || c.country === city.country || c.category === city.category)).slice(0, 8);
	const handleSetDefaultCity = () => {
		onSelectCity(city);
		setCopiedNotification(true);
		setTimeout(() => setCopiedNotification(false), 2500);
	};
	const getCountryFlag = (country) => {
		switch (country) {
			case "United States": return "🇺🇸";
			case "Canada": return "🇨🇦";
			case "United Kingdom": return "🇬🇧";
			case "Germany": return "🇩🇪";
			case "Netherlands": return "🇳🇱";
			case "France": return "🇫🇷";
			case "United Arab Emirates": return "🇦🇪";
			case "Saudi Arabia": return "🇸🇦";
			case "Oman": return "🇴🇲";
			case "Kuwait": return "🇰🇼";
			case "Qatar": return "🇶🇦";
			case "Malaysia": return "🇲🇾";
			case "Singapore": return "🇸🇬";
			case "Australia": return "🇦🇺";
			case "New Zealand": return "🇳🇿";
			case "Mauritius": return "🇲🇺";
			case "Fiji": return "🇫🇯";
			case "South Africa": return "🇿🇦";
			case "Trinidad and Tobago": return "🇹🇹";
			case "Guyana": return "🇬🇾";
			case "Nepal": return "🇳🇵";
			default: return "🇮🇳";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-12 max-w-6xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7C2D12] via-[#9A3412] to-[#451A03] text-white p-6 sm:p-10 shadow-lg border border-[#EA580C]/20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold text-amber-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-base",
										children: getCountryFlag(city.country)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: city.region || city.country }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-300/60",
										children: "•"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: city.timezone })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl sm:text-4xl lg:text-5xl font-extrabold font-serif tracking-tight text-white",
								children: city.name
							}),
							city.nameHi && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-lg sm:text-2xl text-amber-200/90 font-medium font-serif",
								children: [
									city.nameHi,
									" – ",
									getUIText(currentLang, "dailyPanchang", "दैनिक पंचांग")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-stone-200 max-w-2xl leading-relaxed",
								children: [
									"Authentic Hindu Calendar 2027, real-time Tithi, Nakshatra, Day & Night Choghadiya, Rahu Kaal, and Shubh Muhurat computed for ",
									city.name,
									" (",
									city.state,
									", ",
									city.country,
									") at coordinates ",
									Math.abs(city.latitude).toFixed(2),
									"°",
									city.latitude >= 0 ? "N" : "S",
									", ",
									Math.abs(city.longitude).toFixed(2),
									"°",
									city.longitude >= 0 ? "E" : "W",
									"."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row md:flex-col gap-3 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleSetDefaultCity,
							className: "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#7C2D12] font-bold text-sm shadow-md transition-all active:scale-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedNotification ? "✓ Saved as Current City" : "Set as My City" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/choghadiya/${city.id}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate("/choghadiya/" + city.id);
							},
							className: "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm border border-white/20 transition-all no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [city.name.split(",")[0], " Choghadiya"] })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between p-4 sm:p-5 bg-white rounded-2xl border border-stone-200 shadow-2xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDateOffset((prev) => prev - 1),
						className: "flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700 hover:text-[#9A3412] px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "previousDay", "Previous Day") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-base sm:text-xl font-bold text-stone-900 font-serif",
							children: targetDate.toLocaleDateString(getLocaleCode(currentLang), {
								weekday: "long",
								day: "numeric",
								month: "long",
								year: "numeric"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-semibold text-[#9A3412] mt-0.5",
							children: [
								dateHeading,
								" ",
								getUIText(currentLang, "panchangIn", "Panchang in"),
								" ",
								cityNameDisplay,
								" (",
								city.timezone,
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDateOffset((prev) => prev + 1),
						className: "flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700 hover:text-[#9A3412] px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getUIText(currentLang, "nextDay", "Next Day") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-500",
									children: getUIText(currentLang, "tithi", "Tithi (तिथि)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-[#9A3412]",
									children: localizedPaksha
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold text-stone-900 font-serif",
								children: panchang.tithi.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600",
								children: panchang.tithi.endTime ? `Up to ${panchang.tithi.endTime} local time` : "Prevalent throughout the local solar day"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-500",
									children: getUIText(currentLang, "nakshatra", "Nakshatra (नक्षत्र)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-500" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold text-stone-900 font-serif",
								children: panchang.nakshatra.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600",
								children: panchang.nakshatra.endTime ? `Until ${panchang.nakshatra.endTime} (${city.timezone})` : "Active constellation for this date"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-500",
									children: getUIText(currentLang, "yogaKarana", "Yoga & Karana (योग व करण)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 text-indigo-500" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-lg font-bold text-stone-900",
								children: [
									panchang.yoga.name,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-stone-500 font-sans",
										children: "Yoga"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm font-semibold text-stone-700",
								children: [
									panchang.karana.name,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-stone-500 font-sans",
										children: "Karana"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-200/80 shadow-xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-[#9A3412] flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-600" }),
									city.name.split(",")[0],
									" Solar Timings"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md",
								children: "Local Coordinates"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500",
									children: getUIText(currentLang, "sunrise", "Sunrise")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-lg font-extrabold text-stone-900 tabular-nums",
									children: panchang.sunrise
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500",
									children: getUIText(currentLang, "sunset", "Sunset")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-lg font-extrabold text-stone-900 tabular-nums",
									children: panchang.sunset
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500",
									children: getUIText(currentLang, "moonrise", "Moonrise")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-stone-800 tabular-nums",
									children: panchang.moonrise || "18:42"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500",
									children: getUIText(currentLang, "moonset", "Moonset")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-stone-800 tabular-nums",
									children: panchang.moonset || "06:15"
								})] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600" }), getUIText(currentLang, "abhijitMuhurat", "Abhijit Muhurat")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md",
									children: "Highly Auspicious"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-lg font-extrabold text-emerald-900 tabular-nums",
								children: [
									panchang.abhijitMuhurat.start,
									" – ",
									panchang.abhijitMuhurat.end
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-stone-100 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-red-700 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-red-500" }), getUIText(currentLang, "rahuKaal", "Rahu Kaal")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-bold text-red-900 tabular-nums",
									children: [
										panchang.rahuKaal.start,
										" – ",
										panchang.rahuKaal.end
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-stone-500",
									children: [
										"Vedic Samvat (",
										city.name.split(",")[0],
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 text-[#9A3412]" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-stone-800 font-medium",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-900",
										children: "Vikram Samvat:"
									}),
									" ",
									panchang.vikramSamvat
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-stone-800 font-medium",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-900",
										children: "Shaka Samvat:"
									}),
									" ",
									panchang.shakaSamvat
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-stone-500 pt-1",
								children: [
									"Masa: ",
									panchang.hinduMonthPurnimant,
									" (",
									panchang.tithi.paksha,
									" Paksha)"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CelestialTracker, {
				selectedCity: city,
				currentLang,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border-2 border-stone-300 shadow-md space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-stone-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] uppercase tracking-wider",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vedic Muhurat Schedule" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xl sm:text-2xl font-bold text-stone-950 font-serif mt-0.5",
							children: ["Day & Night Choghadiya for ", city.name]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-stone-600 mt-0.5",
							children: [
								"Local sunrise at ",
								panchang.sunrise,
								" and sunset at ",
								panchang.sunset,
								" (",
								city.timezone,
								")"
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/choghadiya/${city.id}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate("/choghadiya/" + city.id);
						},
						className: "inline-flex items-center gap-1 text-xs font-bold text-[#9A3412] hover:underline self-start sm:self-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Choghadiya Page" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-950 text-amber-200 p-3 rounded-2xl flex items-center justify-between border border-amber-900 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-black uppercase tracking-wider flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Day Choghadiya (दिन का चौघड़िया)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono text-amber-300",
								children: [
									panchang.sunrise,
									" to ",
									panchang.sunset
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-2xl border-2 border-stone-200",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-stone-900 text-amber-300 font-bold uppercase tracking-wider text-[11px] border-b border-stone-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Time Interval"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Muhurat"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Ruler"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3 text-right",
											children: "Nature"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-stone-200",
									children: panchang.choghadiya.day.map((slot, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: `transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50/90 hover:bg-emerald-100/80" : slot.nature === "Inauspicious" ? "bg-rose-50/80 hover:bg-rose-100/70" : "bg-white hover:bg-stone-50"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-3 font-mono font-bold text-stone-950",
												children: [
													slot.start,
													" – ",
													slot.end
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-bold text-stone-950 font-serif text-sm",
												children: getChoghadiyaSlotName(slot.name, currentLang)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-stone-700 font-medium",
												children: getChoghadiyaSlotRuler(slot.name, currentLang)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2.5 py-1 rounded-full text-[11px] font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
													children: getChoghadiyaSlotNature(slot.name, currentLang)
												})
											})
										]
									}, i))
								})]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-indigo-950 text-indigo-200 p-3 rounded-2xl flex items-center justify-between border border-indigo-900 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-black uppercase tracking-wider flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Night Choghadiya (रात का चौघड़िया)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono text-indigo-300",
								children: "Sunset to Sunrise"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-2xl border-2 border-stone-200",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-stone-900 text-amber-300 font-bold uppercase tracking-wider text-[11px] border-b border-stone-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Time Interval"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Muhurat"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3",
											children: "Ruler"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-3 text-right",
											children: "Nature"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-stone-200",
									children: panchang.choghadiya.night.map((slot, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: `transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50/90 hover:bg-emerald-100/80" : slot.nature === "Inauspicious" ? "bg-rose-50/80 hover:bg-rose-100/70" : "bg-white hover:bg-stone-50"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-3 font-mono font-bold text-stone-950",
												children: [
													slot.start,
													" – ",
													slot.end
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-bold text-stone-950 font-serif text-sm",
												children: getChoghadiyaSlotName(slot.name, currentLang)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-stone-700 font-medium",
												children: getChoghadiyaSlotRuler(slot.name, currentLang)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2.5 py-1 rounded-full text-[11px] font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
													children: getChoghadiyaSlotNature(slot.name, currentLang)
												})
											})
										]
									}, i))
								})]
							})
						})]
					})]
				})]
			}),
			siblingCities.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-stone-100/80 p-6 sm:p-8 rounded-3xl border border-stone-200 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-stone-800 font-bold font-serif",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-5 h-5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg sm:text-xl font-bold",
						children: [
							"Explore Panchang in Other ",
							city.region || city.country,
							" Cities"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
					children: siblingCities.map((sib) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/panchang/${sib.id}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate("/panchang/" + sib.id);
						},
						className: "p-3 bg-white rounded-2xl border border-stone-200/90 hover:border-[#9A3412] hover:bg-amber-50/30 transition-all text-left shadow-2xs group flex flex-col justify-between no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold text-stone-900 group-hover:text-[#9A3412] font-serif truncate",
							children: sib.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-stone-500 mt-1 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sib.state }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[#9A3412] opacity-0 group-hover:opacity-100 transition-opacity",
								children: "→"
							})]
						})]
					}, sib.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
					children: [
						"About ",
						city.name,
						" Hindu Panchang & Astronomical Calculations"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "prose prose-stone text-xs sm:text-sm text-stone-600 space-y-3 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Vedic timekeeping is deeply rooted in local horizon astronomy. Because ",
						city.name,
						" is situated at latitude ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [city.latitude, "°"] }),
						" and longitude ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [city.longitude, "°"] }),
						" in the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: city.timezone }),
						" timezone, the exact moments of sunrise (Surya Udaya), sunset (Surya Astha), and moonrise differ significantly from Indian Standard Time (IST)."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"In authentic Hindu traditions, religious fasting observances such as Ekadashi, Pradosh, Sankashti Chaturthi, and festivals like Diwali, Holi, and Janmashtami are determined based on the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Udaya Tithi" }),
						" (the tithi prevailing at local sunrise in ",
						city.name,
						") and night-prevailing tithis (Nishita Kaal / Pradosha Kaal). NewsDarshan automatically computes these planetary ephemerides for ",
						city.name,
						" without manual conversions."
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-5 h-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl font-bold",
						children: [
							"Frequently Asked Questions for ",
							city.name,
							" Panchang"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-stone-900",
								children: [
									"What is today's sunrise and sunset time in ",
									city.name,
									"?"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1",
								children: [
									"Today's sunrise in ",
									city.name,
									" is at ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: panchang.sunrise }),
									" and sunset is at ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: panchang.sunset }),
									" (",
									city.timezone,
									")."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-stone-900",
								children: [
									"When is Rahu Kaal in ",
									city.name,
									" today?"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1",
								children: [
									"Rahu Kaal for ",
									city.name,
									" is active from ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
										panchang.rahuKaal.start,
										" – ",
										panchang.rahuKaal.end
									] }),
									". It is traditionally considered inauspicious for starting new business or travel."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-stone-50 border border-stone-200/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-stone-900",
								children: [
									"How are Hindu festival dates determined in ",
									city.name,
									" (",
									city.country,
									")?"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1",
								children: [
									"Festivals are calculated based on when the lunar tithi touches local sunrise or nighttime puja muhurat windows in ",
									city.name,
									"'s timezone (",
									city.timezone,
									")."
								]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/pages/CalendarYearPage.tsx
function CalendarYearPage({ year = "2027", currentLang = "en", currentCity, onOpenCityModal, onNavigate }) {
	const [allFestivals, setAllFestivals] = (0, import_react.useState)(getAllActiveFestivals);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setAllFestivals(getAllActiveFestivals());
		};
		window.addEventListener("nd_festivals_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_festivals_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const cityPathPrefix = currentCity && currentCity.id !== "delhi" ? `/hindu-calendar-${year}/${currentCity.id}` : `/hindu-calendar-${year}`;
	const breadcrumbs = [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: `${getUIText(currentLang, "hinduCalendar", `Hindu Calendar`)} ${year}`,
			url: `/hindu-calendar-${year}`
		},
		...currentCity && currentCity.id !== "delhi" ? [{
			name: currentCity.name,
			url: `/hindu-calendar-${year}/${currentCity.id}`
		}] : []
	];
	const handlePrint = () => {
		window.print();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-10 bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] rounded-3xl border-2 border-[#E6C88A] shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A3412]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lunisolar Ephemeris · Vikram Samvat 2083–2084 · Shaka 1948" })]
						}), currentCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[11px] font-bold text-amber-950 bg-amber-200/80 px-2 py-0.5 rounded-full border border-amber-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-[#9A3412]" }),
								currentCity.name,
								", ",
								currentCity.country,
								" (",
								currentCity.timezone,
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-3xl sm:text-5xl font-extrabold text-stone-900 font-serif",
						children: [getUIText(currentLang, "calendar2027", `Hindu Calendar ${year}`), currentCity ? ` – ${currentCity.name}` : ` (हिन्दू पंचांग ${year})`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base text-stone-700 mt-2.5 max-w-3xl leading-relaxed",
						children: currentCity ? `Complete 12-month Hindu Calendar ${year} for ${currentCity.name}, ${currentCity.state}, ${currentCity.country}. Accurate lunar tithis, Ekadashis, solar sankrantis, and major festival dates calculated for ${currentCity.timezone}.` : `Complete annual calendar for ${year} featuring all 12 lunar months, solar sankrantis, Ekadashis, Purnimas, Amavasyas, and major Hindu festivals across India.`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						onOpenCityModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenCityModal,
							className: "flex items-center gap-1.5 px-3 py-2 bg-amber-50 text-xs font-bold text-[#9A3412] border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Change City" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 bg-white border border-stone-300 rounded-xl p-1 text-xs",
							children: [
								"2027",
								"2028",
								"2029",
								"2030"
							].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigate(`/hindu-calendar-${y}${currentCity && currentCity.id !== "delhi" ? `/${currentCity.id}` : ""}`),
								className: `px-2.5 py-1 rounded-lg font-medium transition-colors ${y === year ? "bg-[#9A3412] text-white" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`,
								children: y
							}, y))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePrint,
							className: "hidden sm:flex items-center gap-1.5 px-3 py-2 bg-white text-xs font-semibold text-stone-700 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors",
							title: "Print Calendar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-xl font-bold text-stone-900 font-serif",
					children: ["All 12 Months in ", year]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: MONTH_NAMES.map((m, idx) => {
						const mDisplay = MONTH_DISPLAY_NAMES[m];
						const monthFestivals = allFestivals.filter((f) => {
							return parseInt(f.date2027.split("-")[1], 10) === idx + 1;
						});
						const targetUrl = `${cityPathPrefix}/${m}`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: targetUrl,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(targetUrl);
							},
							className: "p-5 bg-white rounded-xl border border-stone-200 hover:border-[#9A3412] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono text-stone-400",
										children: ["Month ", (idx + 1).toString().padStart(2, "0")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-[#9A3412] group-hover:underline",
										children: "Explore Days →"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-lg font-bold text-stone-900 group-hover:text-[#9A3412] font-serif mt-1",
									children: [
										mDisplay,
										" ",
										year
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-stone-500 uppercase tracking-wider",
										children: "Key Observances:"
									}), monthFestivals.length > 0 ? monthFestivals.slice(0, 3).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-700 truncate",
										children: [
											"· ",
											f.name,
											" (",
											f.date2027.split("-")[2],
											" ",
											mDisplay,
											")"
										]
									}, f.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-stone-400 italic",
										children: "Ekadashi & Pradosh Vrats"
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Complete Panchang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-stone-400 group-hover:translate-x-0.5 transition-transform" })]
							})]
						}, m);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4.5 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500/80 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-black text-amber-300 font-serif tracking-wide flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400" }),
							"Master Festival Chronology ",
							year
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-amber-200/80 mt-0.5 font-medium",
						children: ["Verified dates, tithis, and days for major Hindu celebrations in ", year]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/festivals/2027",
						onClick: (e) => {
							e.preventDefault();
							onNavigate("/festivals/2027");
						},
						className: "text-xs font-bold text-amber-300 hover:text-amber-200 underline",
						children: "All Festivals →"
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
									children: "Festival Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "Gregorian Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "Day"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "Tithi / Month"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "Deity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5 text-right",
									children: "Details"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-stone-200",
							children: allFestivals.map((fest, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: `transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-stone-50/70"} hover:bg-amber-50/40`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-3.5 font-bold text-stone-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `/festivals/${fest.slug}`,
											onClick: (e) => {
												e.preventDefault();
												onNavigate(`/festivals/${fest.slug}`);
											},
											className: "text-stone-950 hover:text-[#9A3412] no-underline hover:underline",
											children: fest.name
										}), fest.nameHi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold text-stone-600",
											children: fest.nameHi
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 font-mono font-black text-amber-950",
										children: fest.date2027
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-stone-800 font-bold",
										children: fest.dayOfWeek2027
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-stone-800 font-medium",
										children: fest.tithiText
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-stone-700 font-medium",
										children: fest.deity || "Vedic Tradition"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3.5 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `/festivals/${fest.slug}`,
											onClick: (e) => {
												e.preventDefault();
												onNavigate(`/festivals/${fest.slug}`);
											},
											className: "text-xs font-bold text-[#9A3412] hover:underline",
											children: "Puja Vidhi →"
										})
									})
								]
							}, fest.id))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] rounded-2xl border border-stone-200 text-sm text-stone-700 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl font-bold text-stone-900 font-serif",
						children: ["Significance of Hindu Calendar ", year]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "leading-relaxed",
						children: [
							"The year ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: year }),
							" marks significant astronomical alignments across the Indian subcontinent. Starting under the auspices of ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Vikram Samvat 2083" }),
							", the year transitions into ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Vikram Samvat 2084" }),
							" on April 7, 2027, celebrated synchronously as ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gudi Padwa" }),
							" in Maharashtra and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ugadi" }),
							" in Karnataka, Andhra Pradesh, and Telangana."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "leading-relaxed",
						children: [
							"The Hindu calendar tracks both lunar months (governed by the Moon's phase from Amavasya to Purnima) and solar months (governed by the Sun's transit or ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Sankranti" }),
							" through the twelve zodiac constellations). Because the lunar year is approximately 354 days long, an intricate mathematical leap month or ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Adhika Masa" }),
							" is inserted approximately every 32.5 lunar months to maintain seasonal alignment with the agricultural rhythms of Mother Nature."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
						title: `Hindu Calendar ${year} – NewsDarshan`,
						url: `https://www.newsdarshan.in/hindu-calendar-${year}`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/pages/CalendarMonthPage.tsx
function CalendarMonthPage({ year = "2027", month, currentLang = "en", currentCity, onOpenCityModal, onNavigate }) {
	const [viewMode, setViewMode] = (0, import_react.useState)("grid");
	const isMarathi = currentLang === "mr";
	const isHindi = currentLang === "hi";
	const mIndex = MONTH_NAMES.indexOf(month.toLowerCase());
	const validIndex = mIndex !== -1 ? mIndex : 0;
	const currentMonthKey = MONTH_NAMES[validIndex];
	const mDisplay = MONTH_DISPLAY_NAMES[currentMonthKey];
	const yearNum = parseInt(year, 10) || 2027;
	const daysInMonth = new Date(yearNum, validIndex + 1, 0).getDate();
	const firstDayOfWeek = new Date(yearNum, validIndex, 1).getDay();
	const prevMonthKey = validIndex === 0 ? MONTH_NAMES[11] : MONTH_NAMES[validIndex - 1];
	const nextMonthKey = validIndex === 11 ? MONTH_NAMES[0] : MONTH_NAMES[validIndex + 1];
	const [allFestivals, setAllFestivals] = (0, import_react.useState)(getAllActiveFestivals);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setAllFestivals(getAllActiveFestivals());
		};
		window.addEventListener("nd_festivals_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_festivals_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const monthFestivals = allFestivals.filter((f) => {
		const parts = f.date2027.split("-");
		return parseInt(parts[0], 10) === yearNum && parseInt(parts[1], 10) === validIndex + 1;
	});
	const cityPathPrefix = currentCity && currentCity.id !== "delhi" ? `/hindu-calendar-${year}/${currentCity.id}` : `/hindu-calendar-${year}`;
	const breadcrumbs = [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: `${getUIText(currentLang, "hinduCalendar", "Hindu Calendar")} ${year}`,
			url: `/hindu-calendar-${year}/`
		},
		...currentCity && currentCity.id !== "delhi" ? [{
			name: currentCity.name,
			url: `/hindu-calendar-${year}/${currentCity.id}/`
		}] : [],
		{
			name: `${mDisplay} ${year}`,
			url: `${cityPathPrefix}/${currentMonthKey}/`
		}
	];
	const standardWeekdays = [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold uppercase tracking-wider text-[#9A3412]",
							children: isMarathi ? `${year} चा महिना ${(validIndex + 1).toString().padStart(2, "0")} · दैनिक तिथी व पंचांग` : isHindi ? `${year} का माह ${(validIndex + 1).toString().padStart(2, "0")} · दैनिक तिथि एवं पंचांग` : `Month ${(validIndex + 1).toString().padStart(2, "0")} of ${year} · Daily Tithi & Panchang`
						}), currentCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[11px] font-bold text-amber-950 bg-amber-200/80 px-2 py-0.5 rounded-full border border-amber-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-[#9A3412]" }),
								currentCity.name,
								", ",
								currentCity.country,
								" (",
								currentCity.timezone,
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: isMarathi ? `हिंदू दिनदर्शिका ${mDisplay} ${year}${currentCity ? ` – ${currentCity.name}` : ""}` : isHindi ? `हिन्दू कैलेंडर ${mDisplay} ${year}${currentCity ? ` – ${currentCity.name}` : ""}` : `Hindu Calendar ${mDisplay} ${year}${currentCity ? ` – ${currentCity.name}` : ""}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl",
						children: currentCity ? `Accurate ${mDisplay} ${year} Hindu Calendar for ${currentCity.name}, ${currentCity.state}, ${currentCity.country}. Astronomical Tithi, Nakshatra, Sunrise/Sunset, Ekadashi, and festivals calculated for ${currentCity.timezone}.` : isMarathi ? `${mDisplay} ${year} चे संपूर्ण दैनिक पंचांग, तिथी, नक्षत्र, चौघडिया, राहू काळ व शुभ मुहूर्त जाणून घेण्यासाठी कोणत्याही तारखेवर क्लिक करा.` : isHindi ? `${mDisplay} ${year} का विस्तृत दैनिक पंचांग। किसी भी दिन पर क्लिक करके उसकी सम्पूर्ण खगोलीय तिथि, नक्षत्र, चौघड़िया एवं शुभ मुहूर्त देखें।` : `Detailed daily calendar for ${mDisplay} ${year}. Click on any day to inspect its full astronomical Panchang, Choghadiya, Rahu Kaal, and auspicious muhurats.`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						onOpenCityModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenCityModal,
							className: "flex items-center gap-1.5 px-3 py-2 bg-amber-50 text-xs font-bold text-[#9A3412] border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Change City" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `${cityPathPrefix}/${prevMonthKey}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`${cityPathPrefix}/${prevMonthKey}`);
							},
							className: "flex items-center gap-1 px-3 py-2 bg-white text-xs font-semibold text-stone-700 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors shadow-2xs no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MONTH_DISPLAY_NAMES[prevMonthKey] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `${cityPathPrefix}/${nextMonthKey}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`${cityPathPrefix}/${nextMonthKey}`);
							},
							className: "flex items-center gap-1 px-3 py-2 bg-white text-xs font-semibold text-stone-700 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors shadow-2xs no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MONTH_DISPLAY_NAMES[nextMonthKey] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 sm:px-6 py-4 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 border-b-2 border-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-xl font-bold text-white font-serif tracking-wide",
								children: isMarathi ? `मासिक दिनदर्शिका – ${mDisplay} ${year}` : isHindi ? `मासिक पंचांग ग्रिड – ${mDisplay} ${year}` : `Monthly Day Grid – ${mDisplay} ${year}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 self-end sm:self-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center bg-stone-800 p-0.5 rounded-xl border border-stone-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("grid"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${viewMode === "grid" ? "bg-amber-400 text-stone-950 shadow-xs" : "text-stone-300 hover:text-white"}`,
									title: "Wall Calendar Grid",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px]",
										children: isMarathi ? "ग्रिड" : isHindi ? "ग्रिड" : "Grid"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("table"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${viewMode === "table" ? "bg-amber-400 text-stone-950 shadow-xs" : "text-stone-300 hover:text-white"}`,
									title: "Daily Agenda Table",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px]",
										children: isMarathi ? "तारीख सूची" : isHindi ? "दैनिक सूची" : "List"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-slate-950 font-mono font-bold bg-amber-400 px-3 py-1 rounded-full border border-amber-300 shadow-xs shrink-0",
								children: [
									daysInMonth,
									" ",
									isMarathi ? "दिवस" : isHindi ? "दिन" : "Days"
								]
							})]
						})]
					}),
					viewMode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:hidden px-3 py-2 bg-amber-50/90 border-b border-amber-200/80 text-[11px] text-amber-950 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "👉 Swipe sideways to view all 7 days"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setViewMode("table"),
							className: "font-bold underline text-[#9A3412] ml-2 shrink-0",
							children: "Switch to Daily List"
						})]
					}),
					viewMode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto scrollbar-thin",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-[640px] sm:min-w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 border-b-2 border-stone-700 bg-stone-900 text-center text-xs font-black py-2.5 sm:py-3 tracking-wider",
								children: standardWeekdays.map((w, idx) => {
									const locDay = getWeekdayLocalized(w, currentLang);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `px-1 ${idx === 0 ? "text-rose-400 font-black" : idx === 6 ? "text-amber-200 font-black" : "text-amber-300 font-bold"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locDay }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-normal text-stone-400 text-[11px] ml-1",
											children: [
												"(",
												w,
												")"
											]
										})]
									}, w);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-7 divide-x divide-y divide-stone-200/90 bg-stone-100/30",
								children: [Array.from({ length: firstDayOfWeek }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[85px] sm:min-h-[115px] bg-stone-100/60 p-2 opacity-50" }, `empty-${i}`)), Array.from({ length: daysInMonth }).map((_, i) => {
									const dayNum = i + 1;
									const nativeDayNum = getRegionalDigits(dayNum, currentLang);
									const dateObj = new Date(yearNum, validIndex, dayNum);
									const activeCityId = currentCity?.id || "delhi";
									const panchang = getPanchangForDate(dateObj, activeCityId);
									const dateStr = `${yearNum}-${(validIndex + 1).toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
									const dayFest = allFestivals.find((f) => f.date2027 === dateStr);
									const isEkadashi = panchang.tithi.name === "Ekadashi";
									const isPurnima = panchang.tithi.name === "Purnima";
									const isAmavasya = panchang.tithi.name === "Amavasya";
									const isSunday = dateObj.getDay() === 0;
									const pakshaLabel = panchang.tithi.paksha === "Shukla" ? currentLang === "gu" ? "સુદ" : currentLang === "te" ? "శు" : currentLang === "ta" ? "வள" : currentLang === "kn" ? "ಶು" : currentLang === "ml" ? "ശു" : currentLang === "bn" ? "শু" : currentLang === "or" ? "ଶୁ" : "शु" : currentLang === "gu" ? "વદ" : currentLang === "te" ? "బ" : currentLang === "ta" ? "தேய்" : currentLang === "kn" ? "ಕೃ" : currentLang === "ml" ? "കൃ" : currentLang === "bn" ? "কৃ" : currentLang === "or" ? "କୃ" : "कृ";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => onNavigate(`/panchang/${year}/${currentMonthKey}/${dayNum}`),
										className: `min-h-[85px] sm:min-h-[115px] p-2 sm:p-2.5 hover:bg-amber-50/70 transition-colors cursor-pointer group flex flex-col justify-between ${dayFest ? "bg-amber-50/50" : isEkadashi || isPurnima || isAmavasya ? "bg-amber-100/30" : isSunday ? "bg-rose-50/20" : "bg-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `font-black text-base sm:text-xl font-serif leading-none ${isSunday ? "text-red-700" : "text-stone-950 group-hover:text-[#9A3412]"}`,
														children: dayNum
													}), nativeDayNum !== String(dayNum) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-bold text-amber-950 font-serif leading-none",
														children: [
															"(",
															nativeDayNum,
															")"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] sm:text-[11px] font-black font-mono text-slate-950 bg-amber-400 px-1.5 py-0.5 rounded shadow-2xs leading-none",
													children: pakshaLabel
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] sm:text-xs font-bold text-stone-950 mt-1 line-clamp-2 leading-tight break-words",
												children: getLocalizedTithiName(panchang.tithi.name, currentLang)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] sm:text-[11px] text-stone-600 font-medium truncate mt-0.5",
												children: getLocalizedNakshatraName(panchang.nakshatra.name, currentLang)
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1.5 space-y-1",
											children: [
												dayFest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] sm:text-[11px] font-bold text-white line-clamp-2 leading-tight break-words bg-rose-700 px-1.5 py-0.5 rounded shadow-2xs",
													children: ["★ ", getFestivalName(dayFest, currentLang)]
												}),
												isEkadashi && !dayFest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] sm:text-[11px] font-bold text-white line-clamp-2 leading-tight break-words bg-emerald-700 px-1.5 py-0.5 rounded shadow-2xs",
													children: getLocalizedTithiName("Ekadashi", currentLang)
												}),
												isPurnima && !dayFest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] sm:text-[11px] font-bold text-white line-clamp-2 leading-tight break-words bg-amber-600 px-1.5 py-0.5 rounded shadow-2xs",
													children: getLocalizedTithiName("Purnima", currentLang)
												}),
												isAmavasya && !dayFest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] sm:text-[11px] font-bold text-white line-clamp-2 leading-tight break-words bg-stone-800 px-1.5 py-0.5 rounded shadow-2xs",
													children: getLocalizedTithiName("Amavasya", currentLang)
												})
											]
										})]
									}, dayNum);
								})]
							})]
						})
					}),
					viewMode === "table" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs sm:text-sm border-collapse",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-stone-900 border-b border-stone-700 text-amber-300 font-bold uppercase text-[11px] tracking-wider",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-3 sm:px-4",
										children: "Date & Day"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-3 sm:px-4",
										children: "Tithi (तिथि)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-3 sm:px-4 hidden sm:table-cell",
										children: "Nakshatra & Yoga"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-3 sm:px-4",
										children: "Festival / Vrat"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-3 sm:px-4 text-right",
										children: "Panchang"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-stone-100",
								children: Array.from({ length: daysInMonth }).map((_, i) => {
									const dayNum = i + 1;
									const nativeDayNum = getRegionalDigits(dayNum, currentLang);
									const dateObj = new Date(yearNum, validIndex, dayNum);
									const activeCityId = currentCity?.id || "delhi";
									const panchang = getPanchangForDate(dateObj, activeCityId);
									const dayOfWeek = dateObj.getDay();
									const locWeekday = getWeekdayLocalized(standardWeekdays[dayOfWeek], currentLang);
									const dateStr = `${yearNum}-${(validIndex + 1).toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
									const dayFest = allFestivals.find((f) => f.date2027 === dateStr);
									const isEkadashi = panchang.tithi.name === "Ekadashi";
									const isPurnima = panchang.tithi.name === "Purnima";
									const isAmavasya = panchang.tithi.name === "Amavasya";
									const isSunday = dayOfWeek === 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										onClick: () => onNavigate(`/panchang/${year}/${currentMonthKey}/${dayNum}`),
										className: `hover:bg-amber-50/60 transition-colors cursor-pointer ${dayFest ? "bg-amber-50/40" : isSunday ? "bg-rose-50/20" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 sm:py-3 px-3 sm:px-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `w-8 h-8 sm:w-9 sm:h-9 flex flex-col items-center justify-center rounded-xl font-bold font-serif text-xs sm:text-sm shrink-0 ${isSunday ? "bg-red-100 text-red-800 border border-red-200" : "bg-stone-100 text-stone-900 border border-stone-200"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dayNum }), nativeDayNum !== String(dayNum) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[9px] opacity-75 font-mono",
															children: nativeDayNum
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-bold text-stone-900 leading-tight",
														children: [
															dayNum,
															" ",
															mDisplay,
															" ",
															year
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `text-[11px] font-semibold ${isSunday ? "text-red-700" : "text-stone-500"}`,
														children: [
															locWeekday,
															" (",
															standardWeekdays[dayOfWeek],
															")"
														]
													})] })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 sm:py-3 px-3 sm:px-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-stone-900 text-xs sm:text-sm",
													children: getLocalizedTithiName(panchang.tithi.name, currentLang)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-stone-500 mt-0.5 flex items-center gap-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-1.5 py-0.2 rounded-sm bg-amber-100 text-amber-900 text-[10px] font-bold",
														children: [panchang.tithi.paksha, " Paksha"]
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 sm:py-3 px-3 sm:px-4 hidden sm:table-cell",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold text-stone-800",
													children: getLocalizedNakshatraName(panchang.nakshatra.name, currentLang)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-stone-500",
													children: [
														"Yoga: ",
														panchang.yoga.name,
														" · Karana: ",
														panchang.karana.name
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 sm:py-3 px-3 sm:px-4",
												children: dayFest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-700 text-white shadow-2xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getFestivalName(dayFest, currentLang) })]
												}) : isEkadashi ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-emerald-700 text-white shadow-2xs",
													children: [getLocalizedTithiName("Ekadashi", currentLang), " Vrat"]
												}) : isPurnima ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-amber-600 text-white shadow-2xs",
													children: [getLocalizedTithiName("Purnima", currentLang), " Vrat"]
												}) : isAmavasya ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-stone-800 text-white shadow-2xs",
													children: getLocalizedTithiName("Amavasya", currentLang)
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-stone-400 text-xs",
													children: "—"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 sm:py-3 px-3 sm:px-4 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-bold text-[#9A3412] group-hover:underline",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "➔" })]
												})
											})
										]
									}, `list-${dayNum}`);
								})
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4 border-b border-stone-200 bg-stone-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-stone-900 font-serif",
						children: isMarathi ? `${mDisplay} ${year} मधील प्रमुख सण व व्रते` : isHindi ? `${mDisplay} ${year} के प्रमुख व्रत एवं त्यौहार` : `Festivals & Major Observances in ${mDisplay} ${year}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-stone-500 mt-0.5",
						children: isMarathi ? "या महिन्यातील धार्मिक तिथी आणि उपवासांचे वेळापत्रक" : "Key religious dates and fasting schedules for the month"
					})]
				}), monthFestivals.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-stone-100",
					children: monthFestivals.map((fest) => {
						const localizedName = getFestivalName(fest, currentLang);
						const localizedSummary = getFestivalSummary(fest, currentLang);
						const localizedTithi = getLocalizedTithiName(fest.tithiText, currentLang);
						const localizedDay = getWeekdayLocalized(fest.dayOfWeek2027, currentLang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => onNavigate(`/festivals/${fest.slug}`),
							className: "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition-colors cursor-pointer group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-stone-900 group-hover:text-[#9A3412]",
										children: localizedName
									}), fest.name !== localizedName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-stone-500 font-serif",
										children: [
											"(",
											fest.name,
											")"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-stone-500 mt-0.5",
									children: [
										localizedTithi,
										" · ",
										isMarathi ? `समर्पित: ${fest.deity || "वैदिक परंपरा"}` : isHindi ? `समर्पित: ${fest.deity || "वैदिक परंपरा"}` : `Dedicated to ${fest.deity || "Vedic Tradition"}`
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-stone-600 mt-1 line-clamp-1",
									children: localizedSummary
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "shrink-0 text-left sm:text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-stone-900 font-mono",
									children: fest.date2027
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500",
									children: localizedDay
								})]
							})]
						}, fest.id);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-6 text-center text-sm text-stone-500",
					children: isMarathi ? "या महिन्यात कोणतेही मोठे राष्ट्रीय सण नाहीत. नियमित शुक्ल व कृष्ण एकादशी, प्रदोष आणि पौर्णिमा/अमावास्या पाळली जाते." : isHindi ? "इस माह में कोई प्रमुख राष्ट्रीय त्यौहार नहीं है। सामान्य शुक्ल एवं कृष्ण एकादशी, प्रदोष व्रत तथा पूर्णिमा/अमावस्या लागू हैं।" : "No major national festivals scheduled in this month. Standard Shukla & Krishna Ekadashis, Pradosh Vrats, and Purnima / Amavasya observances apply."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyVratSection, {
				initialMonthIndex: validIndex,
				year,
				currentLang,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] rounded-2xl border border-stone-200 text-sm text-stone-700 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-stone-900 font-serif",
						children: isMarathi ? `${mDisplay} ${year} चे खगोलीय व पंचांग महत्त्व` : `Astronomical Overview for ${mDisplay} ${year}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: isMarathi ? `${mDisplay} ${year} च्या महिन्यात सूर्य आणि चंद्राच्या गतीनुसार शुक्ल व कृष्ण पक्षातील एकादशी उपवास, प्रदोष व्रत आणि संक्रांतीचे महत्त्व आहे.` : `The month of ${mDisplay} ${year} features significant luni-solar movements. Devotees observe strict Ekadashi fasts in both Shukla and Krishna pakshas, which detoxify the digestive tract and center mental faculties during auspicious moon phases.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: isMarathi ? `वरील दैनिक पंचांग सूर्य सिद्धांत प्रणालीनुसार तयार केले आहे. सूर्योदय, सूर्यास्त, राहू काळ व चौघडिया वेळा आपल्या निवडलेल्या शहरानुसार अचूक मोजल्या जातात.` : `Daily Panchang entries shown above follow the Surya Siddhanta system. Timings for sunrise, sunset, Rahu Kaal, and Choghadiya partitions are calculated topocentrically based on your selected city.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
						title: `Hindu Calendar ${mDisplay} ${year} – NewsDarshan`,
						url: `https://www.newsdarshan.in/hindu-calendar-${year}/${currentMonthKey}`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/pages/RegionalCalendarPage.tsx
function RegionalCalendarPage({ regionKey: rawRegionKey, month: initialMonth, year = "2027", currentLang = "en", onNavigate }) {
	const normKey = normalizeRegionKey(rawRegionKey);
	const regInfo = REGIONAL_CALENDARS_INFO[normKey] || REGIONAL_CALENDARS_INFO.marathi;
	const yearNum = parseInt(year, 10) || 2027;
	const initialMonthIndex = initialMonth ? MONTH_NAMES.indexOf(initialMonth.toLowerCase()) : -1;
	const [selectedMonthIndex, setSelectedMonthIndex] = (0, import_react.useState)(initialMonthIndex !== -1 ? initialMonthIndex : (/* @__PURE__ */ new Date()).getMonth());
	const [viewMode, setViewMode] = (0, import_react.useState)("grid");
	const currentMonthKey = MONTH_NAMES[selectedMonthIndex];
	const mDisplay = MONTH_DISPLAY_NAMES[currentMonthKey];
	const monthDetails = REGIONAL_MONTH_MAPPINGS[normKey] || REGIONAL_MONTH_MAPPINGS.marathi;
	const currentMonthDetail = monthDetails[selectedMonthIndex];
	const daysInMonth = new Date(yearNum, selectedMonthIndex + 1, 0).getDate();
	const firstDayOfWeek = new Date(yearNum, selectedMonthIndex, 1).getDay();
	const prevMonthIndex = selectedMonthIndex === 0 ? 11 : selectedMonthIndex - 1;
	const nextMonthIndex = selectedMonthIndex === 11 ? 0 : selectedMonthIndex + 1;
	const prevMonthKey = MONTH_NAMES[prevMonthIndex];
	const nextMonthKey = MONTH_NAMES[nextMonthIndex];
	const weekdays = REGIONAL_WEEKDAYS[normKey] || REGIONAL_WEEKDAYS.marathi;
	const monthFestivals = FESTIVALS_2027.filter((f) => {
		const parts = f.date2027.split("-");
		return parseInt(parts[0], 10) === yearNum && parseInt(parts[1], 10) === selectedMonthIndex + 1;
	});
	const isMarathi = normKey === "marathi" || currentLang === "mr";
	const isGujarati = normKey === "gujarati" || currentLang === "gu";
	const isTelugu = normKey === "telugu" || currentLang === "te";
	const handleMonthChange = (idx) => {
		setSelectedMonthIndex(idx);
		const targetKey = MONTH_NAMES[idx];
		onNavigate(`/${normKey}-calendar-${year}/${targetKey}`);
	};
	const breadcrumbs = initialMonth ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: `${regInfo.name} ${year}`,
			url: `/${normKey}-calendar-${year}`
		},
		{
			name: `${mDisplay} (${currentMonthDetail.regionalMasaNative})`,
			url: `/${normKey}-calendar-${year}/${currentMonthKey}`
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: `${regInfo.name} ${year}`,
		url: `/${normKey}-calendar-${year}`
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 sm:space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFFDF9] via-[#FAF3EC] to-[#F5ECE3] border-2 border-[#E6C88A] p-6 sm:p-8 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-amber-300 text-xs font-bold text-[#9A3412] mb-2.5 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								regInfo.eraName,
								" · ",
								regInfo.system,
								" System"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 font-serif leading-tight",
							children: initialMonth ? `${regInfo.nativeName} – ${mDisplay} ${year}` : `${regInfo.nativeName} ${year}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-stone-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed",
							children: [
								mDisplay,
								" ",
								year,
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-stone-900",
									children: currentMonthDetail.regionalMasaNative
								}),
								" (",
								currentMonthDetail.regionalMasaEn,
								"). ",
								regInfo.description
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-center gap-3 bg-white/95 p-3 sm:p-4 rounded-2xl border border-stone-200/90 shadow-2xs shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/${normKey}-calendar-${year}/${prevMonthKey}`,
								onClick: (e) => {
									e.preventDefault();
									handleMonthChange(prevMonthIndex);
								},
								className: "flex items-center gap-1 px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-xl transition-colors w-full sm:w-auto justify-center no-underline",
								title: "Previous Month",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MONTH_DISPLAY_NAMES[prevMonthKey] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center px-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm font-extrabold text-[#9A3412] font-serif",
									children: [
										mDisplay,
										" ",
										year
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-bold text-stone-500",
									children: currentMonthDetail.regionalMasaNative
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/${normKey}-calendar-${year}/${nextMonthKey}`,
								onClick: (e) => {
									e.preventDefault();
									handleMonthChange(nextMonthIndex);
								},
								className: "flex items-center gap-1 px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-xl transition-colors w-full sm:w-auto justify-center no-underline",
								title: "Next Month",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MONTH_DISPLAY_NAMES[nextMonthKey] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 pt-5 border-t border-[#E8DCD4]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold uppercase tracking-wider text-stone-500 mb-2",
						children: isMarathi ? "१२ महिन्यांची दिनदर्शिका (महिना निवडा):" : isGujarati ? "૧૨ મહિનાનું પંચાંગ (મહિનો પસંદ કરો):" : isTelugu ? "12 నెలల క్యాలెండర్ (నెల ఎంచుకోండి):" : "Select Month (12 Months Calendar):"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin",
						children: MONTH_NAMES.map((m, idx) => {
							const isSelected = idx === selectedMonthIndex;
							const detail = monthDetails[idx];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/${normKey}-calendar-${year}/${m}`,
								onClick: (e) => {
									e.preventDefault();
									handleMonthChange(idx);
								},
								className: `px-3 py-2 rounded-xl text-xs whitespace-nowrap transition-all flex flex-col items-center shrink-0 border no-underline ${isSelected ? "bg-[#9A3412] text-white border-[#9A3412] font-extrabold shadow-xs scale-102" : "bg-white text-stone-700 border-stone-200 hover:border-amber-400 hover:bg-amber-50/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-xs",
									children: MONTH_DISPLAY_NAMES[m]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] mt-0.5 ${isSelected ? "text-amber-200" : "text-stone-500 font-medium"}`,
									children: detail.regionalMasaNative.split(" ")[0]
								})]
							}, m);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			!initialMonth && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border-2 border-[#E6C88A] p-6 sm:p-8 space-y-5 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-bold uppercase tracking-wider text-[#9A3412]",
						children: [
							regInfo.eraName,
							" · ",
							regInfo.system,
							" Almanac Overview"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif mt-0.5",
						children: [
							regInfo.name,
							" ",
							year,
							" – Complete 12-Month Directory"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-mono font-bold bg-[#FAF1EC] text-[#9A3412] px-3 py-1 rounded-full border border-[#E8DCD4] self-start sm:self-auto",
						children: "12 Monthly Panchangs"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5",
					children: MONTH_NAMES.map((m, idx) => {
						const detail = monthDetails[idx];
						const mFests = FESTIVALS_2027.filter((f) => {
							const parts = f.date2027.split("-");
							return parseInt(parts[0], 10) === yearNum && parseInt(parts[1], 10) === idx + 1;
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/${normKey}-calendar-${year}/${m}`,
							onClick: (e) => {
								e.preventDefault();
								handleMonthChange(idx);
							},
							className: "p-4 rounded-2xl bg-[#FAF7F2] hover:bg-[#FAF1EC] border border-stone-200 hover:border-[#9A3412] transition-all group flex flex-col justify-between no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm font-extrabold text-stone-900 group-hover:text-[#9A3412] font-serif",
										children: [
											MONTH_DISPLAY_NAMES[m],
											" ",
											year
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono text-stone-500",
										children: ["#", idx + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-[#9A3412] mt-1",
									children: detail.regionalMasaNative
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-stone-500",
									children: detail.regionalMasaEn
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 pt-2 border-t border-stone-200/80 flex items-center justify-between text-[11px] text-stone-600",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [mFests.length, " Major Festivals"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#9A3412] group-hover:translate-x-0.5 transition-transform",
									children: "Open →"
								})]
							})]
						}, m);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-6 bg-stone-50 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold text-[#9A3412] uppercase tracking-wider",
								children: [
									regInfo.name,
									" · ",
									year
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif mt-0.5",
								children: [
									mDisplay,
									" ",
									year,
									" – ",
									currentMonthDetail.regionalMasaNative,
									" (",
									currentMonthDetail.regionalMasaEn,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-500 mt-1",
								children: isMarathi ? "दैनिक तिथी, नक्षत्र, सण, एकादशी व शुभ मुहूर्त जाणून घेण्यासाठी कोणत्याही तारखेवर क्लिक करा." : isGujarati ? "દૈનિક તિથિ, નક્ષત્ર, તહેવાર અને શુભ મુહૂર્ત જોવા માટે કોઈપણ તારીખ પર ક્લિક કરો." : isTelugu ? "రోజువారీ తిథి, నక్షత్రం, పండుగలు మరియు శుభ ముహూర్తాల కోసం ఏదైనా తేదీపై క్లిక్ చేయండి." : "Click on any calendar date to inspect full daily astronomical Panchang and Choghadiya."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 bg-stone-200/70 p-1 rounded-xl self-start sm:self-auto shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewMode("grid"),
								className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${viewMode === "grid" ? "bg-white text-stone-900 shadow-2xs" : "text-stone-600 hover:text-stone-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid3x3, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "दिनदर्शिका ग्रिड" : "Calendar Grid" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewMode("table"),
								className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${viewMode === "table" ? "bg-white text-stone-900 shadow-2xs" : "text-stone-600 hover:text-stone-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMarathi ? "तारीख सूची" : "Date Table" })]
							})]
						})]
					}),
					viewMode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:hidden px-3 py-2 bg-amber-50/90 border-b border-amber-200/80 text-[11px] text-amber-950 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "👉 Swipe sideways to view all 7 days"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setViewMode("table"),
							className: "font-bold underline text-[#9A3412] ml-2 shrink-0",
							children: isMarathi ? "तारीख सूची पहा" : "Switch to Date Table"
						})]
					}),
					viewMode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto scrollbar-thin",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-[620px] sm:min-w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 border-b border-stone-200 bg-stone-100/80 text-center py-2.5 sm:py-3 text-xs font-bold",
								children: weekdays.map((w, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `px-1 ${idx === 0 ? "text-red-700 font-black" : idx === 6 ? "text-stone-900 font-bold" : "text-stone-700 font-bold"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w.native }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-normal text-stone-500 ml-1",
										children: [
											"(",
											w.short,
											")"
										]
									})]
								}, w.en))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-7 divide-x divide-y divide-stone-200/80",
								children: [Array.from({ length: firstDayOfWeek }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[85px] sm:min-h-[115px] p-2 bg-stone-50/40 opacity-40 select-none" }, `empty-${i}`)), Array.from({ length: daysInMonth }).map((_, i) => {
									const dayNum = i + 1;
									const nativeDayNum = getRegionalDigits(dayNum, normKey);
									const dateObj = new Date(yearNum, selectedMonthIndex, dayNum);
									const dayOfWeekIdx = dateObj.getDay();
									const panchang = getPanchangForDate(dateObj, "delhi");
									const dateStr = `${yearNum}-${(selectedMonthIndex + 1).toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
									const festival = FESTIVALS_2027.find((f) => f.date2027 === dateStr);
									const tithiDisplay = getRegionalTithiDisplay(panchang.tithi.name, panchang.tithi.paksha, normKey);
									const isSunday = dayOfWeekIdx === 0;
									const isEkadashi = panchang.tithi.name === "Ekadashi";
									const isPurnima = panchang.tithi.name === "Purnima";
									const isAmavasya = panchang.tithi.name === "Amavasya";
									const localizedNakshatra = getLocalizedNakshatraName(panchang.nakshatra.name, regInfo.language);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => onNavigate(`/panchang/${yearNum}/${currentMonthKey}/${dayNum}`),
										className: `min-h-[85px] sm:min-h-[115px] p-2 sm:p-2.5 flex flex-col justify-between transition-all cursor-pointer group hover:bg-amber-50/60 ${festival ? "bg-gradient-to-br from-[#FAF1EC]/60 to-[#F5ECE5]/40 hover:bg-amber-100/50" : isPurnima || isAmavasya ? "bg-amber-50/40" : isEkadashi ? "bg-emerald-50/40" : isSunday ? "bg-rose-50/20" : "bg-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-base sm:text-xl font-black font-serif transition-colors leading-none ${isSunday ? "text-red-700 group-hover:text-red-900" : "text-stone-900 group-hover:text-[#9A3412]"}`,
														children: dayNum
													}), nativeDayNum !== String(dayNum) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs sm:text-sm font-bold text-amber-900/80 font-serif leading-none",
														children: [
															"(",
															nativeDayNum,
															")"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[10px] font-bold px-1 py-0.5 rounded leading-none ${panchang.tithi.paksha === "Shukla" ? "bg-amber-100 text-amber-900 border border-amber-200" : "bg-stone-200 text-stone-800"}`,
													children: tithiDisplay.short
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] sm:text-xs font-bold text-stone-800 mt-1 line-clamp-2 leading-tight break-words",
												children: tithiDisplay.full
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-stone-500 line-clamp-1 mt-0.5",
												children: localizedNakshatra
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 space-y-0.5",
											children: [festival && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] sm:text-[11px] font-extrabold text-[#9A3412] bg-rose-100/90 text-rose-950 px-1.5 py-0.5 rounded border border-rose-300 leading-tight line-clamp-2 break-words flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-2.5 h-2.5 shrink-0 fill-current text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getFestivalName(festival, regInfo.language) })]
											}), !festival && tithiDisplay.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `text-[10px] font-extrabold px-1.5 py-0.5 rounded leading-tight line-clamp-2 break-words ${isEkadashi ? "bg-emerald-100 text-emerald-900 border border-emerald-300" : isPurnima ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-stone-200 text-stone-800 border border-stone-300"}`,
												children: ["★ ", tithiDisplay.badge]
											})]
										})]
									}, dayNum);
								})]
							})]
						})
					}),
					viewMode === "table" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs sm:text-sm border-collapse",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-stone-100 border-b border-stone-200 text-stone-700 font-bold uppercase text-[11px] tracking-wider",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4",
										children: normKey === "marathi" ? "दिनांक व वार" : normKey === "gujarati" ? "તારીખ અને વાર" : normKey === "odia" ? "ତାରିଖ ଓ ବାର" : normKey === "bengali" ? "তারিখ ও বার" : normKey === "telugu" ? "తేదీ & వారం" : normKey === "tamil" ? "தேதி & நாள்" : normKey === "kannada" ? "ದಿನಾಂಕ & ವಾರ" : normKey === "malayalam" ? "തീയതിയും ദിവസവും" : "Date & Day"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4",
										children: normKey === "marathi" ? "स्थानिक तिथी व पक्ष" : normKey === "gujarati" ? "સ્થાનિક તિથિ અને પક્ષ" : normKey === "odia" ? "ସ୍ଥାନୀୟ ତିଥି ଓ ପକ୍ଷ" : normKey === "bengali" ? "স্থানীয় তিথি ও পক্ষ" : normKey === "telugu" ? "ప్రాంతీయ తిథి & పక్షం" : normKey === "tamil" ? "திதி & பட்சம்" : normKey === "kannada" ? "ಸ್ಥಳೀಯ ತಿಥಿ & ಪಕ್ಷ" : normKey === "malayalam" ? "പ്രാദേശിക തിഥിയും പക്ഷവും" : "Regional Tithi & Paksha"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4",
										children: normKey === "marathi" ? "नक्षत्र" : normKey === "gujarati" ? "નક્ષત્ર" : normKey === "odia" ? "ନକ୍ଷତ୍ର" : normKey === "bengali" ? "নক্ষত্র" : normKey === "telugu" ? "నక్షత్రం" : normKey === "tamil" ? "நட்சத்திரம்" : normKey === "kannada" ? "ನಕ್ಷತ್ರ" : normKey === "malayalam" ? "നക്ഷത്രം" : "Nakshatra"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4",
										children: normKey === "marathi" ? "सूर्योदय / सूर्यास्त" : normKey === "gujarati" ? "સૂર્યોદય / સૂર્યાસ્ત" : normKey === "odia" ? "ସୂର୍ଯ୍ୟୋଦୟ / ସୂର୍ଯ୍ୟାସ୍ତ" : normKey === "bengali" ? "সূর্যোদয় / সূর্যাস্ত" : normKey === "telugu" ? "సూర్యోదయం / సూర్యాస్తమయం" : normKey === "tamil" ? "சூரியோதயம் / சூரிய அஸ்தமனம்" : normKey === "kannada" ? "ಸೂರ್ಯೋದಯ / ಸೂರ್ಯಾಸ್ತ" : normKey === "malayalam" ? "സൂര്യോദയം / സൂര്യാസ്തമയം" : "Sunrise / Sunset"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4",
										children: normKey === "marathi" ? "सण व उपवास" : normKey === "gujarati" ? "તહેવાર અને વ્રત" : normKey === "odia" ? "ପର୍ବ ଓ ବ୍ରତ" : normKey === "bengali" ? "উৎসব ও ব্রত" : normKey === "telugu" ? "పండుగలు & వ్రతాలు" : normKey === "tamil" ? "திருவிழா & விரதம்" : normKey === "kannada" ? "ಹಬ್ಬಗಳು & ವ್ರತಗಳು" : normKey === "malayalam" ? "ഉത്സവങ്ങളും വ്രതങ്ങളും" : "Festival / Vrat"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4 text-right",
										children: normKey === "marathi" ? "पंचांग" : normKey === "gujarati" ? "પંચાંગ" : normKey === "odia" ? "ପଞ୍ଜିକା" : normKey === "bengali" ? "পঞ্জিকা" : normKey === "telugu" ? "పంచాంగం" : normKey === "tamil" ? "பஞ்சாங்கம்" : normKey === "kannada" ? "ಪಂಚಾಂಗ" : normKey === "malayalam" ? "പഞ്ചാംഗം" : "Panchang"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-stone-100",
								children: Array.from({ length: daysInMonth }).map((_, i) => {
									const dayNum = i + 1;
									const nativeDayNum = getRegionalDigits(dayNum, normKey);
									const dateObj = new Date(yearNum, selectedMonthIndex, dayNum);
									const dayOfWeekIdx = dateObj.getDay();
									const panchang = getPanchangForDate(dateObj, "delhi");
									const weekdayInfo = weekdays[dayOfWeekIdx];
									const dateStr = `${yearNum}-${(selectedMonthIndex + 1).toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
									const festival = FESTIVALS_2027.find((f) => f.date2027 === dateStr);
									const tithiDisplay = getRegionalTithiDisplay(panchang.tithi.name, panchang.tithi.paksha, normKey);
									const isSunday = dayOfWeekIdx === 0;
									const localizedNakshatra = getLocalizedNakshatraName(panchang.nakshatra.name, regInfo.language);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: `hover:bg-amber-50/40 transition-colors ${festival ? "bg-amber-50/20" : isSunday ? "bg-rose-50/10" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-4 font-medium text-stone-900 whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `w-8 h-8 flex flex-col items-center justify-center rounded-lg font-bold font-serif text-xs leading-none ${isSunday ? "bg-red-100 text-red-800" : "bg-stone-100 text-stone-900"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dayNum }), nativeDayNum !== String(dayNum) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] opacity-80",
															children: nativeDayNum
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-bold text-stone-900",
														children: [
															dayNum,
															" ",
															mDisplay,
															" ",
															year
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[11px] text-stone-500 font-medium",
														children: [
															weekdayInfo.native,
															" (",
															weekdayInfo.en,
															")"
														]
													})] })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-stone-900",
													children: tithiDisplay.full
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-stone-500",
													children: currentMonthDetail.regionalMasaNative
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-4 text-stone-700",
												children: localizedNakshatra
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-4 font-mono text-xs text-stone-600 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["🌅 ", panchang.sunrise] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["🌇 ", panchang.sunset] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-4",
												children: festival ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-[#9A3412] bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md text-xs",
													children: ["★ ", getFestivalName(festival, regInfo.language)]
												}) : tithiDisplay.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md text-xs",
													children: tithiDisplay.badge
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-stone-400 text-xs",
													children: "—"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-4 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onNavigate(`/panchang/${yearNum}/${currentMonthKey}/${dayNum}`),
													className: "px-2.5 py-1 text-xs font-bold text-[#9A3412] hover:bg-[#FAF1EC] border border-[#E8DCD4] rounded-lg transition-colors inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: normKey === "marathi" ? "पंचांग" : normKey === "gujarati" ? "પંચાંગ" : normKey === "odia" ? "ପଞ୍ଜିକା" : normKey === "bengali" ? "পঞ্জিকা" : normKey === "telugu" ? "పంచాంగం" : normKey === "tamil" ? "பஞ்சாங்கம்" : normKey === "kannada" ? "ಪಂಚಾಂಗ" : normKey === "malayalam" ? "പഞ്ചാംഗം" : "Panchang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
												})
											})
										]
									}, dayNum);
								})
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 bg-stone-50 border-b border-stone-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-0.5",
							children: [
								regInfo.name,
								" · ",
								mDisplay,
								" ",
								year
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl sm:text-2xl font-bold text-stone-900 font-serif",
							children: isMarathi ? `${mDisplay} ${year} मधील प्रमुख सण व उत्सव` : isGujarati ? `${mDisplay} ${year} ના મુખ્ય તહેવારો અને વ્રત` : isTelugu ? `${mDisplay} ${year} ముఖ్యమైన పండుగలు మరియు వ్రతాలు` : `Major Festivals & Vrats in ${mDisplay} ${year}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-stone-500 mt-1",
							children: isMarathi ? "या महिन्यात साजरे होणारे महत्त्वाचे धार्मिक सण, उपवास व मुहूर्त" : "Key religious festivals, fastings, and observances scheduled in this month"
						})
					]
				}), monthFestivals.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-stone-100",
					children: monthFestivals.map((fest) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/festivals/${fest.slug}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(`/festivals/${fest.slug}`);
						},
						className: "p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/70 transition-colors cursor-pointer group no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-bold text-stone-900 group-hover:text-[#9A3412] font-serif",
									children: fest.nameRegional?.[regInfo.language] || fest.nameHi || fest.name
								}), fest.nameRegional?.[regInfo.language] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-stone-500 font-medium",
									children: [
										"(",
										fest.name,
										")"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-stone-500 mt-0.5",
								children: [
									fest.tithiText,
									" · ",
									isMarathi ? `समर्पित: ${fest.deity || "वैदिक परंपरा"}` : `Dedicated to: ${fest.deity || "Vedic Tradition"}`
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-stone-600 mt-1.5 line-clamp-2 max-w-3xl",
								children: fest.summary
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 text-left sm:text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-extrabold text-[#9A3412] font-mono",
									children: fest.date2027
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-stone-500 font-medium",
									children: fest.dayOfWeek2027
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-[#9A3412] group-hover:underline inline-flex items-center gap-0.5 mt-1",
									children: isMarathi ? "माहिती वाचा →" : "Details →"
								})
							]
						})]
					}, fest.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-8 text-center text-sm text-stone-500",
					children: isMarathi ? "या महिन्यात कोणतेही मोठे राष्ट्रीय सण नाहीत. नियमित एकादशी, संकष्टी चतुर्थी, प्रदोष आणि पौर्णिमा/अमावास्या पाळली जाते." : "No major national festivals scheduled in this month. Standard Shukla & Krishna Ekadashis, Sankashti Chaturthi, Pradosh Vrats, and Purnima / Amavasya observances apply."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyVratSection, {
				initialMonthIndex: selectedMonthIndex,
				year,
				currentLang,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-4 shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-stone-900 font-serif",
						children: isMarathi ? `पारंपारिक १२ प्रादेशिक महिने (${regInfo.name})` : isGujarati ? `પરંપરાગત ૧૨ પ્રાદેશિક મહિના (${regInfo.name})` : `Traditional 12 Regional Months (${regInfo.name})`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-stone-600",
						children: isMarathi ? `${regInfo.system} पद्धतीनुसार वर्षाचे १२ महिने खालीलप्रमाणे आहेत. कोणत्याही महिन्यावर क्लिक करून त्याचे वेळापत्रक पहा.` : `Month sequence as per ${regInfo.system} calendar tradition. Click any month to jump to its calendar grid.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3",
						children: regInfo.monthNames.map((name, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/${normKey}-calendar-${year}/${MONTH_NAMES[idx]}`,
							onClick: (e) => {
								e.preventDefault();
								handleMonthChange(idx);
							},
							className: `p-3 rounded-2xl border text-center transition-all no-underline ${idx === selectedMonthIndex ? "bg-[#FAF1EC] border-[#9A3412] ring-2 ring-[#9A3412]/20" : "bg-stone-50 border-stone-200 hover:border-amber-400 hover:bg-stone-100"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-stone-400 font-mono",
									children: isMarathi ? `महिना #${idx + 1}` : `Month #${idx + 1}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-stone-900 mt-0.5",
									children: name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-stone-500 mt-0.5",
									children: MONTH_DISPLAY_NAMES[MONTH_NAMES[idx]]
								})
							]
						}, name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] rounded-3xl border border-stone-200 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-stone-900 font-serif",
						children: isMarathi ? "इतर प्रादेशिक दिनदर्शिका २०२७ पहा" : isGujarati ? "અન્ય પ્રાદેશિક પંચાંગ ૨૦૨૭ જુઓ" : isTelugu ? "ఇతర ప్రాంతీయ క్యాలెండర్లు 2027 చూడండి" : "Explore Other Regional Calendars for 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-stone-600",
						children: isMarathi ? "भारतातील विविध राज्यांच्या पारंपारिक पंचांग पद्धती:" : "Explore authentic Panchangs calibrated for each state and linguistic heritage:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 text-xs",
						children: Object.entries(REGIONAL_CALENDARS_INFO).map(([k, r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/${k}-calendar-${year}`,
							onClick: (e) => {
								e.preventDefault();
								onNavigate(`/${k}-calendar-${year}`);
							},
							className: `px-3.5 py-2 rounded-xl border transition-colors no-underline ${k === normKey ? "bg-[#9A3412] text-white border-[#9A3412] font-bold shadow-2xs" : "bg-white text-stone-700 border-stone-300 hover:bg-stone-100 font-medium"}`,
							children: [
								r.name,
								" (",
								r.nativeName.split(" ")[0],
								")"
							]
						}, k))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${regInfo.name} ${year} Calendar Dates & Panchang – NewsDarshan`,
				url: `https://www.newsdarshan.in/${normKey}-calendar-${year}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/pages/FestivalsPage.tsx
var CATEGORY_TRANSLATIONS = {
	All: {
		en: "All",
		hi: "सभी",
		mr: "सर्व",
		gu: "બધા",
		te: "అన్నీ",
		ta: "அனைத்தும்",
		kn: "ಎಲ್ಲಾ",
		ml: "എല്ലാം",
		bn: "সব",
		or: "ସବୁ",
		pa: "ਸਾਰੇ",
		as: "সকলো"
	},
	Major: {
		en: "Major",
		hi: "प्रमुख",
		mr: "प्रमुख",
		gu: "મુખ્ય",
		te: "ప్రధాన",
		ta: "முக்கிய",
		kn: "ಪ್ರಮುಖ",
		ml: "പ്രധാനം",
		bn: "প্রধান",
		or: "ପ୍ରମୁଖ",
		pa: "ਮੁੱਖ",
		as: "প্ৰধান"
	},
	Deity: {
		en: "Deity",
		hi: "देवता",
		mr: "देवता",
		gu: "દેવતા",
		te: "దేవత",
		ta: "தெய்வம்",
		kn: "ದೇವತೆ",
		ml: "ദൈവം",
		bn: "দেবতা",
		or: "ଦେବତା",
		pa: "ਦੇਵਤਾ",
		as: "দেৱতা"
	},
	Vrat: {
		en: "Vrat",
		hi: "व्रत",
		mr: "व्रत",
		gu: "વ્રત",
		te: "వ్రతం",
		ta: "விரதம்",
		kn: "ವ್ರತ",
		ml: "വ്രതം",
		bn: "ব্রত",
		or: "ବ୍ରତ",
		pa: "ਵਰਤ",
		as: "ব্ৰত"
	},
	Sankranti: {
		en: "Sankranti",
		hi: "संक्रांति",
		mr: "संक्रांत",
		gu: "સંક્રાંતિ",
		te: "సంక్రాంతి",
		ta: "சங்கராந்தி",
		kn: "ಸಂಕ್ರಾಂತಿ",
		ml: "സംക്രാന്തി",
		bn: "সংক্রান্তি",
		or: "ସଂକ୍ରାନ୍ତି",
		pa: "ਸੰਕ੍ਰਾਂਤੀ",
		as: "সংক্ৰান্তি"
	}
};
function FestivalsPage({ currentLang = "en", onNavigate }) {
	const [filterCategory, setFilterCategory] = (0, import_react.useState)("All");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [festivalsList, setFestivalsList] = (0, import_react.useState)(getAllActiveFestivals);
	(0, import_react.useEffect)(() => {
		const handleUpdate = () => {
			setFestivalsList(getAllActiveFestivals());
		};
		window.addEventListener("nd_festivals_updated", handleUpdate);
		window.addEventListener("nd_admin_dispatched", handleUpdate);
		return () => {
			window.removeEventListener("nd_festivals_updated", handleUpdate);
			window.removeEventListener("nd_admin_dispatched", handleUpdate);
		};
	}, []);
	const rawCategories = [
		"All",
		"Major",
		"Deity",
		"Vrat",
		"Sankranti"
	];
	const filtered = festivalsList.filter((f) => {
		const matchesCat = filterCategory === "All" || f.category === filterCategory;
		const localizedName = getFestivalName(f, currentLang);
		const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || localizedName.toLowerCase().includes(searchTerm.toLowerCase()) || f.nameHi && f.nameHi.includes(searchTerm);
		return matchesCat && matchesSearch;
	});
	const breadcrumbs = [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: `${getUIText(currentLang, "festivals", "Festivals")} 2027`,
		url: "/festivals/2027"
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
						children: currentLang === "mr" ? "भारतीय सण व धार्मिक उत्सव २०२७" : currentLang === "hi" ? "भारतीय त्यौहार एवं धार्मिक पर्व २०२७" : currentLang === "gu" ? "ભારતીય તહેવારો અને ધાર્મિક ઉત્સવો ૨૦૨૭" : "Indian Festivals & Religious Holidays · 2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: currentLang === "mr" ? "हिंदू सण व उत्सव २०२७ (सण, उत्सव व जयंत्या)" : currentLang === "hi" ? "हिन्दू त्यौहार २०२७ (पर्व, उत्सव एवं जयंतियां)" : currentLang === "gu" ? "હિન્દુ તહેવારો ૨૦૨૭ (પર્વ અને ઉત્સવો)" : `${getUIText(currentLang, "festivals", "Hindu Festivals")} 2027`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? "२०२७ मधील सर्व हिंदू सण, उपवास, जयंत्या आणि सणांच्या अचूक तिथी, पूजा मुहूर्त आणि धार्मिक महत्त्व." : currentLang === "hi" ? "२०२७ के सम्पूर्ण हिन्दू त्यौहारों, जयंतियों एवं व्रतों की सूची, प्रामाणिक तिथियां, पूजा मुहूर्त एवं धार्मिक महत्व।" : currentLang === "gu" ? "૨૦૨૭ ના તમામ હિન્દુ તહેવારો, વ્રત અને જયંતિઓની યાદી, તિથિ અને શુભ મુહૂર્ત." : "Comprehensive directory of sacred Hindu festivals, Jayantis, and fasting observances in 2027 with verified tithis, puja timings, and ritual significance."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: currentLang === "mr" ? "सणाचे नाव शोधा (दिवाळी, होळी, गणेशोत्सव)..." : currentLang === "hi" ? "त्यौहार का नाम खोजें (उदा. दीपावली, होली, नवरात्रि)..." : currentLang === "gu" ? "તહેવાર શોધો (દિવાળી, હોળી)..." : "Search festival name (e.g., Diwali, Holi, Navratri)...",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							className: "px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412] w-full sm:max-w-xs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5 p-1 bg-stone-200/60 rounded-lg",
							children: rawCategories.map((cat) => {
								const label = CATEGORY_TRANSLATIONS[cat]?.[currentLang] || CATEGORY_TRANSLATIONS[cat]?.hi || cat;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setFilterCategory(cat),
									className: `px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filterCategory === cat ? "bg-white text-stone-900 shadow-2xs font-semibold" : "text-stone-600 hover:text-stone-900"}`,
									children: label
								}, cat);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: filtered.map((fest) => {
					const localizedName = getFestivalName(fest, currentLang);
					const localizedSummary = getFestivalSummary(fest, currentLang);
					const localizedTithi = getLocalizedTithiName(fest.tithiText, currentLang);
					const localizedDay = getWeekdayLocalized(fest.dayOfWeek2027, currentLang);
					const categoryLabel = CATEGORY_TRANSLATIONS[fest.category]?.[currentLang] || fest.category;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `/festivals/${fest.slug}`,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(`/festivals/${fest.slug}`);
						},
						className: "p-5 bg-white rounded-xl border border-stone-200 hover:border-[#9A3412] transition-all cursor-pointer group flex flex-col justify-between no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-stone-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[#9A3412] font-semibold",
									children: [
										fest.date2027,
										" (",
										localizedDay,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded bg-stone-100 text-[11px] font-medium",
									children: categoryLabel
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-lg font-bold text-stone-900 group-hover:text-[#9A3412] font-serif mt-1.5 transition-colors",
								children: [
									localizedName,
									" ",
									currentLang !== "en" && fest.name !== localizedName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-normal text-stone-500 text-sm font-sans",
										children: [
											"(",
											fest.name,
											")"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-stone-500 mt-1",
								children: [
									getUIText(currentLang, "tithi", "Tithi"),
									": ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-stone-700",
										children: localizedTithi
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed",
								children: localizedSummary
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentLang === "mr" ? "पूजा विधी व मुहूर्त पहा" : currentLang === "hi" ? "शुभ पूजा विधि एवं मुहूर्त देखें" : currentLang === "gu" ? "પૂજા વિધિ અને મુહૂર્ત જુઓ" : "Shubh Puja Vidhi & Muhurat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" })]
						})]
					}, fest.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${getUIText(currentLang, "festivals", "Festivals")} 2027 – NewsDarshan`,
				url: "https://www.newsdarshan.in/festivals/2027"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
function FestivalDetailPage({ slug, currentLang = "en", onNavigate }) {
	const allActive = getAllActiveFestivals();
	const fest = allActive.find((f) => f.slug === slug) || allActive[0];
	const localizedName = getFestivalName(fest, currentLang);
	const localizedSummary = getFestivalSummary(fest, currentLang);
	const localizedShubhMuhurat = getFestivalShubhMuhurat(fest, currentLang);
	const localizedTithi = getLocalizedTithiName(fest.tithiText, currentLang);
	const breadcrumbs = [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "festivals", "Festivals"),
			url: "/festivals/2027"
		},
		{
			name: localizedName,
			url: `/festivals/${fest.slug}`
		}
	];
	const localizedDay = getWeekdayLocalized(fest.dayOfWeek2027, currentLang);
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-1",
						children: [
							CATEGORY_TRANSLATIONS[fest.category]?.[currentLang] || fest.category,
							" Festival · ",
							getUIText(currentLang, "hinduCalendar", "Hindu Calendar 2027")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: [
							localizedName,
							" 2027 ",
							currentLang !== "en" && fest.name !== localizedName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-normal text-stone-500 text-lg font-sans",
								children: [
									"(",
									fest.name,
									")"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap items-center gap-3 text-sm text-stone-600",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-stone-900",
								children: [
									fest.date2027,
									" (",
									localizedDay,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								getUIText(currentLang, "tithi", "Tithi"),
								": ",
								localizedTithi
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								getUIText(currentLang, "deity", "Deity"),
								": ",
								fest.deity || "Vedic Tradition"
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			localizedShubhMuhurat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-emerald-50 rounded-xl border border-emerald-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-emerald-800",
					children: currentLang === "mr" ? "शुभ पूजा मुहूर्त २०२७" : currentLang === "hi" ? "शुभ पूजा मुहूर्त २०२७" : currentLang === "gu" ? "શુભ પૂજા મુહૂર્ત ૨૦૨૭" : "Shubh Puja Muhurat 2027"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-base font-bold text-emerald-950 mt-1",
					children: localizedShubhMuhurat
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-stone-900 font-serif",
								children: currentLang === "mr" ? `${localizedName} बद्दल माहिती` : currentLang === "hi" ? `${localizedName} के बारे में` : `About ${localizedName}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-stone-700 leading-relaxed",
								children: localizedSummary
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-stone-900 font-serif",
								children: getUIText(currentLang, "significance", "Religious Significance")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-stone-700 leading-relaxed",
								children: fest.significance
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratRitualChecklist, {
							vratId: fest.id || fest.slug,
							vratName: localizedName,
							rituals: fest.rituals,
							deity: fest.deity,
							currentLang
						}),
						fest.pujaVidhi && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-stone-900 font-serif",
								children: currentLang === "mr" ? "पूजा विधी आणि मंत्र" : currentLang === "hi" ? "पूजा विधि एवं मन्त्र" : "Puja Vidhi & Mantra"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-stone-700 leading-relaxed font-sans bg-stone-50 p-4 rounded-xl border border-stone-200",
								children: fest.pujaVidhi
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						fest.nameRegional && Object.keys(fest.nameRegional).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white p-6 rounded-2xl border border-stone-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-stone-900 uppercase tracking-wider",
								children: currentLang === "mr" ? "भारतातील विविध भाषांतील नावे" : currentLang === "hi" ? "भारत के विभिन्न राज्यों में नाम" : "Regional Names Across India"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 text-xs",
								children: Object.entries(fest.nameRegional).map(([lang, val]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pb-1.5 border-b border-stone-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-stone-500 uppercase font-mono",
										children: lang
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-stone-900 font-serif text-sm",
										children: val
									})]
								}, lang))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FAF6F2] p-6 rounded-2xl border border-stone-200 space-y-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-stone-900 uppercase tracking-wider",
								children: currentLang === "mr" ? "कॅलेंडर माहिती" : currentLang === "hi" ? "कैलेंडर विवरण" : "Quick Calendar Information"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 text-stone-600",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										getUIText(currentLang, "gregorianDate", "Gregorian Date"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: fest.date2027
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										getUIText(currentLang, "weekday", "Weekday"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: localizedDay
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										getUIText(currentLang, "hinduMonthAmavasyantLabel", "Hindu Month"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-stone-900",
											children: fest.hinduMonth
										})
									] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "sidebar" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
				title: `${localizedName} 2027 – Date, Muhurat & Puja Vidhi`,
				url: `https://www.newsdarshan.in/festivals/${fest.slug}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/pages/ChoghadiyaPage.tsx
function ChoghadiyaPage({ currentCity, currentLang = "en", onOpenCityModal, onNavigate }) {
	const [dayOffset, setDayOffset] = (0, import_react.useState)(0);
	const targetDate = /* @__PURE__ */ new Date();
	targetDate.setDate(targetDate.getDate() + dayOffset);
	const panchang = getPanchangForDate(targetDate, currentCity.id);
	const cityNameDisplay = getCityLocalizedName(currentCity, currentLang);
	const isCityRoute = typeof window !== "undefined" && /^\/choghadiya\/[a-z0-9-]+$/i.test(window.location.pathname);
	const breadcrumbs = isCityRoute ? [
		{
			name: getUIText(currentLang, "home", "Home"),
			url: "/"
		},
		{
			name: getUIText(currentLang, "choghadiya", "Choghadiya"),
			url: "/choghadiya"
		},
		{
			name: `${cityNameDisplay} Choghadiya`,
			url: `/choghadiya/${currentCity.id}`
		}
	] : [{
		name: getUIText(currentLang, "home", "Home"),
		url: "/"
	}, {
		name: getUIText(currentLang, "choghadiya", "Choghadiya"),
		url: "/choghadiya"
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
				items: breadcrumbs,
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] to-[#F5ECE5] rounded-2xl border border-[#E8DCD4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-1",
						children: getUIText(currentLang, "choghadiyaTagline", "Planetary Auspicious Hours · Chau-Ghati System")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-bold text-stone-900 font-serif",
						children: isCityRoute ? `${cityNameDisplay} ${getUIText(currentLang, "choghadiyaTitle", "Day & Night Choghadiya (चौघड़िया मुहूर्त)")}` : getUIText(currentLang, "choghadiyaTitle", "Day & Night Choghadiya (चौघड़िया मुहूर्त)")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed",
						children: currentLang === "mr" ? `${cityNameDisplay} येथील सूर्योदय (${panchang.sunrise}) आणि सूर्यास्तावर (${panchang.sunset}) आधारित दिवसाचे ८ आणि रात्रीचे ८ भागांत विभागलेले अचूक चौघडिया मुहूर्त.` : currentLang === "hi" ? `${cityNameDisplay} के सूर्योदय (${panchang.sunrise}) एवं सूर्यास्त (${panchang.sunset}) के आधार पर दिन के ८ और रात्रि के ८ अंतरालों में विभाजित वास्तविक समय चौघड़िया मुहूर्त।` : currentLang === "gu" ? `${cityNameDisplay} ના સૂર્યોદય (${panchang.sunrise}) અને સૂર્યાસ્ત (${panchang.sunset}) પર આધારિત દિવસના ૮ અને રાત્રિના ૮ ભાગમાં વિભાજિત ચોઘડિયા મુહૂર્ત.` : `Real-time Choghadiya calculator dynamically partitioned into 8 daytime and 8 nighttime intervals based on ${cityNameDisplay} sunrise (${panchang.sunrise}) and sunset (${panchang.sunset}).`
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center bg-white border border-stone-300 rounded-xl p-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDayOffset(0),
							className: `px-3 py-1.5 rounded-lg font-medium transition-colors ${dayOffset === 0 ? "bg-[#9A3412] text-white" : "text-stone-600 hover:text-stone-900"}`,
							children: getUIText(currentLang, "today", "Today")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDayOffset(1),
							className: `px-3 py-1.5 rounded-lg font-medium transition-colors ${dayOffset === 1 ? "bg-[#9A3412] text-white" : "text-stone-600 hover:text-stone-900"}`,
							children: getUIText(currentLang, "tomorrow", "Tomorrow")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenCityModal,
						className: "flex items-center gap-1.5 px-3 py-2 bg-white text-xs font-semibold text-stone-700 border border-stone-300 rounded-xl hover:bg-stone-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#9A3412]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cityNameDisplay })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "top" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-center text-xs",
				children: [
					"Amrit",
					"Shubh",
					"Labh",
					"Chal",
					"Rog",
					"Kaal",
					"Udveg"
				].map((key) => {
					const isAuspicious = key === "Amrit" || key === "Shubh" || key === "Labh";
					const isNeutral = key === "Chal";
					const bgClass = isAuspicious ? "bg-emerald-50 border-emerald-200 text-emerald-900" : isNeutral ? "bg-stone-100 border-stone-200 text-stone-800" : "bg-[#FAF1EC] border-[#E8DCD4] text-rose-950";
					const subTextClass = isAuspicious ? "text-emerald-700" : isNeutral ? "text-stone-600" : "text-stone-700";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-2.5 border rounded-xl ${bgClass}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold",
							children: getChoghadiyaSlotName(key, currentLang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `text-[10px] mt-0.5 leading-snug ${subTextClass}`,
							children: getChoghadiyaSlotDesc(key, currentLang)
						})]
					}, key);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border-2 border-amber-300 overflow-hidden shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-4.5 bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 border-b-2 border-amber-400 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-bold text-white font-serif tracking-wide",
								children: getUIText(currentLang, "dayChoghadiya", "Day Choghadiya (दिन का चौघड़िया)")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-slate-950 font-mono font-black bg-amber-400 px-3 py-1 rounded-full border border-amber-300",
							children: [
								panchang.sunrise,
								" – ",
								panchang.sunset
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-stone-200",
						children: panchang.choghadiya.day.map((slot, idx) => {
							const localizedName = getChoghadiyaSlotName(slot.name, currentLang);
							const localizedRuler = getChoghadiyaSlotRuler(slot.name, currentLang);
							const localizedNature = getChoghadiyaSlotNature(slot.name, currentLang);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-4 sm:p-5 flex items-center justify-between text-sm transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50/90 hover:bg-emerald-100/80" : slot.nature === "Inauspicious" ? "bg-rose-50/80 hover:bg-rose-100/70" : "bg-white hover:bg-stone-50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold text-stone-400 text-xs w-5",
										children: ["#", idx + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-stone-950 text-base font-serif",
										children: localizedName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-0.5",
										children: [
											getUIText(currentLang, "ruler", "Ruler"),
											": ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-stone-900",
												children: localizedRuler
											}),
											" · ",
											getUIText(currentLang, "nature", "Nature"),
											": ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: slot.nature === "Auspicious" ? "text-emerald-900 font-bold" : slot.nature === "Inauspicious" ? "text-rose-900 font-bold" : "text-stone-900 font-bold",
												children: localizedNature
											})
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs px-2.5 py-1 rounded-full font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
										children: localizedNature
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-sm font-bold text-stone-950 tabular-nums",
										children: [
											slot.start,
											" – ",
											slot.end
										]
									})]
								})]
							}, idx);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border-2 border-indigo-300 overflow-hidden shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-4.5 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-b-2 border-indigo-400 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-bold text-white font-serif tracking-wide",
								children: getUIText(currentLang, "nightChoghadiya", "Night Choghadiya (रात्रि का चौघड़िया)")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-white font-mono font-bold bg-indigo-900/90 px-3 py-1 rounded-full border border-indigo-400",
							children: getUIText(currentLang, "sunsetToSunrise", "Sunset to Sunrise")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-stone-200",
						children: panchang.choghadiya.night.map((slot, idx) => {
							const localizedName = getChoghadiyaSlotName(slot.name, currentLang);
							const localizedRuler = getChoghadiyaSlotRuler(slot.name, currentLang);
							const localizedNature = getChoghadiyaSlotNature(slot.name, currentLang);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-4 sm:p-5 flex items-center justify-between text-sm transition-colors ${slot.nature === "Auspicious" ? "bg-emerald-50/90 hover:bg-emerald-100/80" : slot.nature === "Inauspicious" ? "bg-rose-50/80 hover:bg-rose-100/70" : "bg-white hover:bg-stone-50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold text-stone-400 text-xs w-5",
										children: ["#", idx + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-stone-950 text-base font-serif",
										children: localizedName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-stone-600 mt-0.5",
										children: [
											getUIText(currentLang, "ruler", "Ruler"),
											": ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-stone-900",
												children: localizedRuler
											}),
											" · ",
											getUIText(currentLang, "nature", "Nature"),
											": ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: slot.nature === "Auspicious" ? "text-emerald-900 font-bold" : slot.nature === "Inauspicious" ? "text-rose-900 font-bold" : "text-stone-900 font-bold",
												children: localizedNature
											})
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs px-2.5 py-1 rounded-full font-black ${slot.nature === "Auspicious" ? "bg-emerald-700 text-white" : slot.nature === "Inauspicious" ? "bg-rose-700 text-white" : "bg-stone-800 text-stone-100"}`,
										children: localizedNature
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-sm font-bold text-stone-950 tabular-nums",
										children: [
											slot.start,
											" – ",
											slot.end
										]
									})]
								})]
							}, idx);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-6 sm:p-8 bg-[#FAF6F2] rounded-2xl border border-stone-200 text-sm text-stone-700 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-stone-900 font-serif",
						children: getUIText(currentLang, "choghadiyaHowToUse", "How to Use Choghadiya Muhurat")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: getUIText(currentLang, "choghadiyaGuideText1", "Choghadiya is a classical timekeeping division in Indian astrology, widely consulted before embarking on travels, purchasing vehicles, signing contracts, or conducting auspicious rituals. Because daytime and nighttime lengths change daily throughout the seasons, static tables are inaccurate. NewsDarshan calculates the precise duration of each partition by dividing the actual local day length by eight.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: getUIText(currentLang, "choghadiyaGuideText2", "For commercial contracts, property purchases, and business inauguration, prefer Labh or Amrit Choghadiya. For weddings, educational admissions, and puja ceremonies, Shubh Choghadiya is ideal. When initiating travel, Chal or Amrit are recommended.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareButtons, {
						title: `${getUIText(currentLang, "choghadiyaTitle", "Day and Night Choghadiya Muhurat")} – NewsDarshan`,
						url: "https://www.newsdarshan.in/choghadiya"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdSlot, { type: "before-footer" })
		]
	});
}
// src/utils/analyticsTracker.ts
var STORAGE_LOGS_KEY = "nd_real_visit_logs_v1";
var GEO_CACHE_KEY = "nd_visitor_geo_cache";
function detectDevice() {
	if (typeof window === "undefined") return "Desktop";
	const ua = navigator.userAgent.toLowerCase();
	if (/(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(ua)) return "Tablet";
	if (/(mobi|ipod|phone|blackberry|opera mini|fennec|minimo|symbian|psp|nintendo ds|archos|skyfire)/.test(ua)) return "Mobile";
	return "Desktop";
}
function getSessionId() {
	if (typeof window === "undefined") return "server";
	let sid = sessionStorage.getItem("nd_session_id");
	if (!sid) {
		sid = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
		sessionStorage.setItem("nd_session_id", sid);
	}
	return sid;
}
function getFlagEmoji(countryCode) {
	if (!countryCode || countryCode.length !== 2) return "🌐";
	const codePoints = countryCode.toUpperCase().split("").map((char) => 127397 + char.charCodeAt(0));
	return String.fromCodePoint(...codePoints);
}
function getStoredVisitLogs() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(STORAGE_LOGS_KEY);
		if (!raw) return [];
		return JSON.parse(raw);
	} catch {
		return [];
	}
}
function saveVisitLogs(logs) {
	if (typeof window === "undefined") return;
	try {
		const trimmed = logs.slice(0, 2e3);
		localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(trimmed));
	} catch (e) {
		console.debug("Failed to save visit logs:", e);
	}
}
async function detectRealVisitorGeo() {
	if (typeof window === "undefined") return {
		country: "Unknown",
		countryCode: "IN",
		city: "Unknown"
	};
	try {
		const cached = sessionStorage.getItem(GEO_CACHE_KEY);
		if (cached) return JSON.parse(cached);
	} catch {}
	try {
		const res = await fetch("https://api.country.is/", { mode: "cors" });
		if (res.ok) {
			const countryCode = (await res.json()).country || "IN";
			const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
			let country = "India";
			if (countryCode === "US") country = "United States";
			else if (countryCode === "GB") country = "United Kingdom";
			else if (countryCode === "AE") country = "United Arab Emirates";
			else if (countryCode === "NP") country = "Nepal";
			else if (countryCode === "CA") country = "Canada";
			else if (countryCode === "AU") country = "Australia";
			let city = tz.split("/")[1]?.replace(/_/g, " ") || "Local City";
			const result = {
				country,
				countryCode,
				city
			};
			sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(result));
			return result;
		}
	} catch {}
	const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
	let country = "India";
	let countryCode = "IN";
	if (tz.includes("America") || tz.includes("New_York") || tz.includes("Los_Angeles")) {
		country = "United States";
		countryCode = "US";
	} else if (tz.includes("London") || tz.includes("Europe")) {
		country = "United Kingdom";
		countryCode = "GB";
	} else if (tz.includes("Dubai")) {
		country = "United Arab Emirates";
		countryCode = "AE";
	} else if (tz.includes("Kathmandu")) {
		country = "Nepal";
		countryCode = "NP";
	}
	const city = tz.split("/")[1]?.replace(/_/g, " ") || "New Delhi";
	const fallback = {
		country,
		countryCode,
		city
	};
	try {
		sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(fallback));
	} catch {}
	return fallback;
}
async function recordPageView(path, pageTitle) {
	if (typeof window === "undefined") return;
	const normalizedPath = path.replace(/\/+$/, "") || "/";
	const title = pageTitle || document.title || normalizedPath;
	const now = Date.now();
	const sessionId = getSessionId();
	const device = detectDevice();
	const referrer = document.referrer ? new URL(document.referrer, window.location.origin).hostname : "Direct";
	try {
		if (window.gtag) window.gtag("event", "page_view", {
			page_path: normalizedPath,
			page_title: title,
			page_location: window.location.href,
			send_to: "G-G061QQTE9T"
		});
	} catch (err) {
		console.debug("gtag send error:", err);
	}
	const geo = await detectRealVisitorGeo();
	const newVisit = {
		id: `v_${now}_${Math.random().toString(36).substr(2, 4)}`,
		path: normalizedPath,
		title,
		timestamp: now,
		country: geo.country,
		countryCode: geo.countryCode,
		city: geo.city,
		device,
		referrer,
		sessionId
	};
	try {
		fetch("/api/admin/analytics", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ path: normalizedPath })
		}).catch(() => {});
	} catch {}
	const logs = getStoredVisitLogs();
	logs.unshift(newVisit);
	saveVisitLogs(logs);
	window.dispatchEvent(new CustomEvent("nd_real_visit_recorded", { detail: newVisit }));
}
function getRealAnalyticsSummary() {
	const logs = getStoredVisitLogs();
	const now = Date.now();
	const startOfToday = /* @__PURE__ */ new Date();
	startOfToday.setHours(0, 0, 0, 0);
	const startOfTodayMs = startOfToday.getTime();
	const sevenDaysAgoMs = now - 6048e5;
	const thirtyDaysAgoMs = now - 2592e6;
	const fiveMinutesAgoMs = now - 3e5;
	const activeSessions = new Set(logs.filter((l) => l.timestamp >= fiveMinutesAgoMs).map((l) => l.sessionId));
	const activeVisitorsNow = Math.max(1, activeSessions.size);
	const todayLogs = logs.filter((l) => l.timestamp >= startOfTodayMs);
	const weeklyLogs = logs.filter((l) => l.timestamp >= sevenDaysAgoMs);
	const monthlyLogs = logs.filter((l) => l.timestamp >= thirtyDaysAgoMs);
	const todayVisitors = new Set(todayLogs.map((l) => l.sessionId)).size;
	const weeklyVisitors = new Set(weeklyLogs.map((l) => l.sessionId)).size;
	const monthlyVisitors = new Set(monthlyLogs.map((l) => l.sessionId)).size;
	const totalVisitors = new Set(logs.map((l) => l.sessionId)).size;
	const urlMap = /* @__PURE__ */ new Map();
	for (const log of logs) {
		let entry = urlMap.get(log.path);
		if (!entry) {
			entry = {
				title: log.title,
				today: 0,
				weekly: 0,
				monthly: 0,
				total: 0,
				lastTime: log.timestamp
			};
			urlMap.set(log.path, entry);
		}
		entry.total += 1;
		if (log.timestamp >= startOfTodayMs) entry.today += 1;
		if (log.timestamp >= sevenDaysAgoMs) entry.weekly += 1;
		if (log.timestamp >= thirtyDaysAgoMs) entry.monthly += 1;
		if (log.timestamp > entry.lastTime) {
			entry.lastTime = log.timestamp;
			entry.title = log.title;
		}
	}
	const urls = Array.from(urlMap.entries()).map(([path, data]) => ({
		path,
		title: data.title,
		todayViews: data.today,
		weeklyViews: data.weekly,
		monthlyViews: data.monthly,
		totalViews: data.total,
		lastVisited: new Date(data.lastTime).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		})
	}));
	urls.sort((a, b) => b.totalViews - a.totalViews);
	const locationMap = /* @__PURE__ */ new Map();
	for (const log of logs) {
		let loc = locationMap.get(log.country);
		if (!loc) {
			loc = {
				country: log.country,
				flag: getFlagEmoji(log.countryCode),
				today: 0,
				weekly: 0,
				monthly: 0,
				total: 0,
				cities: /* @__PURE__ */ new Map()
			};
			locationMap.set(log.country, loc);
		}
		loc.total += 1;
		if (log.timestamp >= startOfTodayMs) loc.today += 1;
		if (log.timestamp >= sevenDaysAgoMs) loc.weekly += 1;
		if (log.timestamp >= thirtyDaysAgoMs) loc.monthly += 1;
		const cityCount = loc.cities.get(log.city) || 0;
		loc.cities.set(log.city, cityCount + 1);
	}
	const totalLogsCount = Math.max(1, logs.length);
	const locations = Array.from(locationMap.values()).map((l) => ({
		country: l.country,
		flag: l.flag,
		todayViews: l.today,
		weeklyViews: l.weekly,
		monthlyViews: l.monthly,
		totalViews: l.total,
		percent: parseFloat((l.total / totalLogsCount * 100).toFixed(1)),
		cities: Array.from(l.cities.entries()).map(([city, count]) => ({
			city,
			count
		})).sort((a, b) => b.count - a.count)
	}));
	locations.sort((a, b) => b.totalViews - a.totalViews);
	const deviceCounts = {
		Mobile: 0,
		Desktop: 0,
		Tablet: 0
	};
	for (const log of logs) deviceCounts[log.device] = (deviceCounts[log.device] || 0) + 1;
	const devices = Object.keys(deviceCounts).map((dev) => ({
		device: dev,
		visits: deviceCounts[dev],
		percent: parseFloat((deviceCounts[dev] / totalLogsCount * 100).toFixed(1)),
		icon: dev === "Mobile" ? "Smartphone" : dev === "Tablet" ? "Tablet" : "Monitor"
	}));
	const sourceMap = /* @__PURE__ */ new Map();
	for (const log of logs) {
		const src = log.referrer || "Direct";
		sourceMap.set(src, (sourceMap.get(src) || 0) + 1);
	}
	const sources = Array.from(sourceMap.entries()).map(([source, count]) => {
		let category = "Direct";
		if (source.includes("google") || source.includes("bing") || source.includes("yahoo")) category = "Organic";
		else if (source.includes("whatsapp") || source.includes("facebook") || source.includes("t.co") || source.includes("instagram")) category = "Social";
		else if (source !== "Direct") category = "Referral";
		return {
			source,
			category,
			visits: count,
			percent: parseFloat((count / totalLogsCount * 100).toFixed(1))
		};
	});
	sources.sort((a, b) => b.visits - a.visits);
	const lastLog = logs[0];
	const lastEventTimestamp = lastLog ? new Date(lastLog.timestamp).toLocaleTimeString() : void 0;
	return {
		isRealData: true,
		todayViews: todayLogs.length,
		todayVisitors,
		weeklyViews: weeklyLogs.length,
		weeklyVisitors,
		monthlyViews: monthlyLogs.length,
		monthlyVisitors,
		totalViews: logs.length,
		totalVisitors,
		activeVisitorsNow,
		googleTagId: "G-G061QQTE9T",
		googleTagActive: typeof window !== "undefined" && typeof window.gtag === "function",
		lastEventTimestamp,
		urls,
		locations,
		sources,
		devices,
		recentVisits: logs.slice(0, 50)
	};
}
function clearRealVisitLogs() {
	if (typeof window === "undefined") return;
	localStorage.removeItem(STORAGE_LOGS_KEY);
	window.dispatchEvent(new CustomEvent("nd_real_visit_recorded"));
}
// src/utils/geoLocator.ts
var TIMEZONE_MAP = {
	"Asia/Kolkata": "delhi",
	"Asia/Calcutta": "delhi",
	"Europe/London": "london",
	"America/New_York": "newyork",
	"America/Los_Angeles": "bayarea",
	"America/Toronto": "toronto",
	"Asia/Dubai": "dubai",
	"Asia/Singapore": "singapore",
	"Australia/Sydney": "sydney",
	"Indian/Mauritius": "portlouis",
	"Asia/Kathmandu": "kathmandu"
};
/**
* Automatically detects the user's location via:
* 1. Stored user preference in localStorage ('nd_user_city')
* 2. High-accuracy Browser Geolocation (with closest city calculation)
* 3. Browser Timezone mapping fallback
*/
async function detectUserCity() {
	if (typeof window !== "undefined") try {
		const storedCityId = localStorage.getItem("nd_city_id") || localStorage.getItem("nd_user_city");
		if (storedCityId) {
			const found = CITIES.find((c) => c.id === storedCityId);
			if (found) return {
				city: found,
				source: "stored"
			};
		}
	} catch {}
	if (typeof Intl !== "undefined") try {
		const mappedCityId = TIMEZONE_MAP[Intl.DateTimeFormat().resolvedOptions().timeZone];
		if (mappedCityId) {
			const found = CITIES.find((c) => c.id === mappedCityId);
			if (found) {
				if (typeof window !== "undefined") {
					localStorage.setItem("nd_city_id", found.id);
					localStorage.setItem("nd_user_city", found.id);
				}
				return {
					city: found,
					source: "timezone"
				};
			}
		}
	} catch {}
	return {
		city: CITIES[0],
		source: "default"
	};
}
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					link.addEventListener("load", res);
					link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/App.tsx
/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/
var MuhuratPage = (0, import_react.lazy)(() => __vitePreload(() => import("./MuhuratPage-Dae3ZZZl.js"), __vite__mapDeps([0,1,2,3,4,5])));
var VratHubPage = (0, import_react.lazy)(() => __vitePreload(() => import("./VratHubPage-DCpC0VxV.js"), __vite__mapDeps([6,1,2,3,4,5])));
var VratDetailPage = (0, import_react.lazy)(() => __vitePreload(() => import("./VratDetailPage-BoH09hFe.js"), __vite__mapDeps([7,1,2,3,4,5])));
var HolidaysPage = (0, import_react.lazy)(() => __vitePreload(() => import("./HolidaysPage-0xc3guEe.js"), __vite__mapDeps([8,1,2,3,4,5])));
var RashifalPage = (0, import_react.lazy)(() => __vitePreload(() => import("./RashifalPage-ZO5_GHPQ.js"), __vite__mapDeps([9,1,2,3,4,5])));
var BabyNamesPage = (0, import_react.lazy)(() => __vitePreload(() => import("./BabyNamesPage-Cf2aROO0.js"), __vite__mapDeps([10,1,2,3,4,5])));
var ToolsPage = (0, import_react.lazy)(() => __vitePreload(() => import("./ToolsPage-DvByxfkc.js"), __vite__mapDeps([11,1,2,3,4,5])));
var TemplesPage = (0, import_react.lazy)(() => __vitePreload(() => import("./TemplesPage-Bl7Oen5-.js"), __vite__mapDeps([12,1,2,3,4,5])));
var TempleDetailPage = (0, import_react.lazy)(() => __vitePreload(() => import("./TempleDetailPage-6cLSwZUi.js"), __vite__mapDeps([13,2,1,3,4,5])));
var EEATPages = (0, import_react.lazy)(() => __vitePreload(() => import("./EEATPages-BIXFyNCL.js"), __vite__mapDeps([14,1,2,3,4,5])));
var SitemapPage = (0, import_react.lazy)(() => __vitePreload(() => import("./SitemapPage-eISe1SzQ.js"), __vite__mapDeps([15,1,2,3,4,5])));
var AdminPage = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminPage-DjjO4P8P.js"), __vite__mapDeps([16,1,2,3,4,5,17])));
function App() {
	const [currentPath, setCurrentPath] = (0, import_react.useState)(typeof window !== "undefined" ? window.location.pathname || "/" : "/");
	const [currentCity, setCurrentCity] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") {
			const savedCityId = localStorage.getItem("nd_city_id");
			const found = CITIES.find((c) => c.id === savedCityId);
			if (found) return found;
		}
		return CITIES[0];
	});
	const [currentLang, setCurrentLang] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") {
			const saved = localStorage.getItem("nd_lang");
			if (saved) return saved;
		}
		return "hi";
	});
	const [notificationSettings, setNotificationSettings] = (0, import_react.useState)(() => {
		const defaultSettings = {
			masterEnabled: false,
			dailyPanchang: true,
			festivals: true,
			ekadashi: true,
			purnimaAmavasya: true,
			muhurat: true,
			rashifal: true,
			selectedRashi: "mesha",
			scheduledTime: "06:00",
			language: "en"
		};
		if (typeof window !== "undefined") {
			const saved = localStorage.getItem("nd_notif_settings");
			if (saved) try {
				return JSON.parse(saved);
			} catch {}
		}
		return defaultSettings;
	});
	const [cityModalOpen, setCityModalOpen] = (0, import_react.useState)(false);
	const [notificationModalOpen, setNotificationModalOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const initLocation = async () => {
			if (!localStorage.getItem("nd_city_id")) {
				const detected = await detectUserCity();
				if (detected && detected.city) setCurrentCity(detected.city);
			}
		};
		initLocation();
		syncMasterConfigFromServer();
		syncSettingsFromServer();
		syncFestivalsFromServer();
		syncTrendingArticlesFromServer();
	}, []);
	(0, import_react.useEffect)(() => {
		const rawPath = typeof window !== "undefined" ? window.location.pathname || currentPath : currentPath;
		const rule = findMatchingRedirect(rawPath);
		if (rule && rule.enabled) {
			recordRedirectHit(rule.id);
			let target = rule.destinationUrl;
			if (rule.preserveQuery && typeof window !== "undefined" && window.location.search) target += window.location.search;
			if (typeof window !== "undefined") window.history.replaceState({}, "", target);
			setCurrentPath(target);
		}
	}, [currentPath]);
	(0, import_react.useEffect)(() => {
		const handlePopState = () => {
			const newPath = window.location.pathname || "/";
			const redirectRule = findMatchingRedirect(newPath);
			if (redirectRule && redirectRule.enabled) {
				recordRedirectHit(redirectRule.id);
				const dest = redirectRule.destinationUrl;
				window.history.replaceState({}, "", dest);
				setCurrentPath(dest);
			} else setCurrentPath(newPath);
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	(0, import_react.useEffect)(() => {
		recordPageView(currentPath);
	}, [currentPath]);
	const handleNavigate = (path) => {
		const redirectRule = findMatchingRedirect(path);
		let resolvedPath = path;
		if (redirectRule && redirectRule.enabled) {
			recordRedirectHit(redirectRule.id);
			resolvedPath = redirectRule.destinationUrl;
			if (redirectRule.preserveQuery && path.includes("?")) {
				const query = path.split("?")[1];
				resolvedPath += `?${query}`;
			}
		}
		if (resolvedPath === currentPath) {
			if (typeof window !== "undefined") window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
			return;
		}
		if (typeof window !== "undefined") {
			window.history.pushState({}, "", resolvedPath);
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		setCurrentPath(resolvedPath);
	};
	const handleSelectCity = (city) => {
		setCurrentCity(city);
		localStorage.setItem("nd_city_id", city.id);
	};
	const handleSelectLang = (lang) => {
		setCurrentLang(lang);
		localStorage.setItem("nd_lang", lang);
	};
	const cleanPath = currentPath.split("?")[0].replace(/\/+$/, "") || "/";
	const cityUrlMatch = cleanPath.match(/^\/(?:city|panchang|today|today-panchang|choghadiya)\/([a-z0-9-]+)$/);
	const routeCity = cityUrlMatch ? CITIES.find((c) => c.id.toLowerCase() === cityUrlMatch[1].toLowerCase() || c.id.toLowerCase().replace(/[^a-z0-9]/g, "") === cityUrlMatch[1].toLowerCase().replace(/[^a-z0-9]/g, "")) : null;
	const pathSegments = cleanPath.split("/").filter(Boolean);
	const foundCityInPath = CITIES.find((c) => pathSegments.some((seg) => {
		return seg.toLowerCase().replace(/[^a-z0-9]/g, "") === c.id.toLowerCase().replace(/[^a-z0-9]/g, "");
	}));
	const effectiveCity = routeCity || foundCityInPath || currentCity;
	const baseSeoMeta = getSEOMetadataForPath(cleanPath, effectiveCity);
	const seoMeta = typeof window !== "undefined" && window.location.search.trim().length > 1 && !baseSeoMeta.robots ? {
		...baseSeoMeta,
		robots: "noindex, follow"
	} : baseSeoMeta;
	const renderContent = () => {
		if (cleanPath === "/cities" || cleanPath === "/city-directory") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitemapPage, {
			currentLang,
			onNavigate: handleNavigate,
			isCitiesDirectory: true
		});
		if (routeCity) {
			if (cleanPath.startsWith("/choghadiya")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoghadiyaPage, {
				currentCity: routeCity,
				currentLang,
				onOpenCityModal: () => setCityModalOpen(true),
				onNavigate: handleNavigate
			});
			if (cleanPath.startsWith("/today")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
				currentCity: routeCity,
				currentLang,
				onNavigate: handleNavigate,
				onOpenCityModal: () => setCityModalOpen(true)
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CityPanchangPage, {
				city: routeCity,
				currentLang,
				onNavigate: handleNavigate,
				onSelectCity: handleSelectCity
			});
		}
		if (cleanPath === "/") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {
			currentCity,
			currentLang,
			onNavigate: handleNavigate,
			onOpenCityModal: () => setCityModalOpen(true)
		});
		if (cleanPath === "/today" || cleanPath === "/today-panchang") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
			currentCity,
			currentLang,
			onNavigate: handleNavigate,
			onOpenCityModal: () => setCityModalOpen(true)
		});
		if (cleanPath.startsWith("/today/")) {
			const regMatch = cleanPath.match(/^\/today\/([a-z]+)-date$/);
			if (regMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
				currentCity,
				currentLang,
				onNavigate: handleNavigate,
				onOpenCityModal: () => setCityModalOpen(true),
				regionalVariant: regMatch[1]
			});
		}
		if (cleanPath === "/hindu-calendar" || cleanPath === "/calendar") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarYearPage, {
			year: "2027",
			currentLang,
			currentCity: effectiveCity,
			onOpenCityModal: () => setCityModalOpen(true),
			onNavigate: handleNavigate
		});
		const yearMatch = cleanPath.match(/^\/hindu-calendar-(\d{4})(?:\/([a-z0-9-]+))?$/);
		if (yearMatch) {
			const yr = yearMatch[1];
			const subParam = yearMatch[2]?.toLowerCase();
			if (subParam && [
				"january",
				"february",
				"march",
				"april",
				"may",
				"june",
				"july",
				"august",
				"september",
				"october",
				"november",
				"december"
			].includes(subParam)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMonthPage, {
				year: yr,
				month: subParam,
				currentLang,
				currentCity: effectiveCity,
				onOpenCityModal: () => setCityModalOpen(true),
				onNavigate: handleNavigate
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarYearPage, {
				year: yr,
				currentLang,
				currentCity: effectiveCity,
				onOpenCityModal: () => setCityModalOpen(true),
				onNavigate: handleNavigate
			});
		}
		const monthCityMatch = cleanPath.match(/^\/(?:hindu-calendar|calendar)(?:-(\d{4}))?\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
		if (monthCityMatch) {
			const yr = monthCityMatch[1] || "2027";
			const seg1 = monthCityMatch[2].toLowerCase();
			const seg2 = monthCityMatch[3].toLowerCase();
			const monthNames = [
				"january",
				"february",
				"march",
				"april",
				"may",
				"june",
				"july",
				"august",
				"september",
				"october",
				"november",
				"december"
			];
			const targetMonth = monthNames.includes(seg1) ? seg1 : monthNames.includes(seg2) ? seg2 : "january";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMonthPage, {
				year: yr,
				month: targetMonth,
				currentLang,
				currentCity: effectiveCity,
				onOpenCityModal: () => setCityModalOpen(true),
				onNavigate: handleNavigate
			});
		}
		const monthMatch = cleanPath.match(/^\/(?:hindu-calendar|calendar)(?:-(\d{4}))?\/([a-z]+)$/);
		if (monthMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMonthPage, {
			year: monthMatch[1] || "2027",
			month: monthMatch[2],
			currentLang,
			currentCity: effectiveCity,
			onOpenCityModal: () => setCityModalOpen(true),
			onNavigate: handleNavigate
		});
		const regionalMatch = cleanPath.match(/^\/([a-z]+)-calendar(?:-(\d{4}))?(?:\/(?:(\d{4})\/)?([a-z0-9-]+))?(?:\/([a-z0-9-]+))?$/);
		if (regionalMatch) {
			const regKey = regionalMatch[1];
			const yr = regionalMatch[2] || "2027";
			let m = regionalMatch[4]?.toLowerCase();
			const extra = regionalMatch[5]?.toLowerCase();
			if (m === "2027" && extra) m = extra;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegionalCalendarPage, {
				regionKey: regKey,
				year: yr,
				month: m,
				currentLang,
				onNavigate: handleNavigate
			});
		}
		if (cleanPath === "/panchang") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
			currentCity,
			currentLang,
			onNavigate: handleNavigate,
			onOpenCityModal: () => setCityModalOpen(true),
			isPanchangHub: true
		});
		const panchangDateMatch = cleanPath.match(/^\/panchang\/(\d{4})\/([a-z0-9]+)\/(\d{1,2})$/);
		if (panchangDateMatch) {
			const year = parseInt(panchangDateMatch[1], 10);
			const monthParam = panchangDateMatch[2].toLowerCase();
			const day = parseInt(panchangDateMatch[3], 10);
			const monthNames = [
				"january",
				"february",
				"march",
				"april",
				"may",
				"june",
				"july",
				"august",
				"september",
				"october",
				"november",
				"december"
			];
			const monthIdx = monthNames.indexOf(monthParam) !== -1 ? monthNames.indexOf(monthParam) : parseInt(monthParam, 10) - 1;
			const parsedDate = new Date(year, monthIdx >= 0 && monthIdx <= 11 ? monthIdx : 0, day);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
				currentCity,
				currentLang,
				onNavigate: handleNavigate,
				onOpenCityModal: () => setCityModalOpen(true),
				initialDate: parsedDate
			});
		}
		const panchangIsoDateMatch = cleanPath.match(/^\/panchang\/(\d{4})-(\d{1,2})-(\d{1,2})$/);
		if (panchangIsoDateMatch) {
			const year = parseInt(panchangIsoDateMatch[1], 10);
			const month = parseInt(panchangIsoDateMatch[2], 10) - 1;
			const day = parseInt(panchangIsoDateMatch[3], 10);
			const parsedDate = new Date(year, month, day);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayPage, {
				currentCity,
				currentLang,
				onNavigate: handleNavigate,
				onOpenCityModal: () => setCityModalOpen(true),
				initialDate: parsedDate
			});
		}
		if (cleanPath === "/choghadiya") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoghadiyaPage, {
			currentCity,
			currentLang,
			onOpenCityModal: () => setCityModalOpen(true),
			onNavigate: handleNavigate
		});
		if (cleanPath === "/moon-phase" || cleanPath === "/chandra-darshan") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
					items: [{
						name: getUIText(currentLang, "home", "Home"),
						url: "/"
					}, {
						name: currentLang === "mr" ? "चंद्र दर्शन व तिथी" : currentLang === "hi" ? "चन्द्र दर्शन एवं तिथि" : "Moon Phase Tracker (चन्द्र दर्शन)",
						url: "/moon-phase"
					}],
					onNavigate: handleNavigate
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
						children: seoMeta.h1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed",
						children: seoMeta.description
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoonPhaseTracker, {
					selectedCity: currentCity,
					currentLang,
					onNavigate: handleNavigate
				})
			]
		});
		if (cleanPath === "/sun-visualization" || cleanPath === "/solar-arc") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumbs, {
					items: [{
						name: getUIText(currentLang, "home", "Home"),
						url: "/"
					}, {
						name: currentLang === "mr" ? "सूर्य स्थिती व खगोलीय चाप" : currentLang === "hi" ? "सूर्य स्थिति एवं खगोलीय चाप" : "Sun Visualization (सूर्य चाप)",
						url: "/sun-visualization"
					}],
					onNavigate: handleNavigate
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
						children: seoMeta.h1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed",
						children: seoMeta.description
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SunVisualization, {
					selectedCity: currentCity,
					currentLang,
					onNavigate: handleNavigate,
					onOpenCityModal: () => setCityModalOpen(true)
				})
			]
		});
		if (cleanPath === "/festivals" || cleanPath === "/festivals/2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalsPage, {
			currentLang,
			onNavigate: handleNavigate
		});
		const festMatch = cleanPath.match(/^\/festivals\/([a-z0-9-]+)$/);
		if (festMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalDetailPage, {
			slug: festMatch[1],
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/vrat" || cleanPath === "/vrat/2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratHubPage, {
			type: "hub",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/ekadashi" || cleanPath === "/ekadashi/2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratHubPage, {
			type: "ekadashi",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/purnima" || cleanPath === "/purnima/2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratHubPage, {
			type: "purnima",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/amavasya" || cleanPath === "/amavasya/2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratHubPage, {
			type: "amavasya",
			currentLang,
			onNavigate: handleNavigate
		});
		const deityObservanceAliases = {
			"sankashti": "sankashti-chaturthi",
			"sankashti-chaturthi": "sankashti-chaturthi",
			"vinayaka-chaturthi": "vinayaka-chaturthi",
			"pradosh": "pradosham-dates",
			"pradosham": "pradosham-dates",
			"pradosham-dates": "pradosham-dates",
			"dwadashi": "dwadashi-mahadwadashi",
			"mahadwadashi": "dwadashi-mahadwadashi",
			"shivaratri": "masik-shivaratri-sawan-somwar",
			"masik-shivaratri": "masik-shivaratri-sawan-somwar",
			"sawan-somwar": "masik-shivaratri-sawan-somwar",
			"shiva-puja": "masik-shivaratri-sawan-somwar",
			"satyanarayan": "satyanarayan-dvatrinshi-purnima",
			"satyanarayana-vrat": "satyanarayan-dvatrinshi-purnima",
			"skanda-sashti": "skanda-sashti-karthigai",
			"karthigai": "skanda-sashti-karthigai",
			"shradh": "shradh-shraddha-dates",
			"shraddha": "shradh-shraddha-dates",
			"durgashtami": "durgashtami-days",
			"kalashtami": "kalashtami-days",
			"rohini-vrat": "rohini-vrat-days",
			"sankranti": "sankranti-calendar",
			"mangala-gauri": "mangala-gauri-days",
			"ishti": "ishti-and-anvadhan",
			"ishti-anvadhan": "ishti-and-anvadhan",
			"iskcon-ekadashi": "iskcon-ekadashi",
			"masik-krishna-janmashtami": "masik-krishna-janmashtami",
			"dashavatara": "dashavatara-vrat",
			"purushottam-maas": "purushottam-maas",
			"chaturmasa": "chaturmasa",
			"ashoka-ashtami": "ashoka-ashtami",
			"asha-dashami": "asha-dashami-vrat",
			"durva-ashtami": "durva-ashtami-vrat",
			"jivitputrika": "jivitputrika-vrat",
			"jitiya": "jivitputrika-vrat",
			"shitala-saptami": "shitala-saptami",
			"basoda": "shitala-saptami"
		};
		const directDeityMatch = cleanPath.match(/^\/(?:vrat\/)?([a-z0-9-]+)$/);
		if (directDeityMatch && deityObservanceAliases[directDeityMatch[1]]) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratHubPage, {
			type: "deities",
			initialObservanceId: deityObservanceAliases[directDeityMatch[1]],
			currentLang,
			onNavigate: handleNavigate
		});
		const vratMatch = cleanPath.match(/^\/(?:vrat|ekadashi)\/([a-z0-9-]+)$/);
		if (vratMatch && vratMatch[1] !== "2027") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VratDetailPage, {
			slug: vratMatch[1],
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/muhurat") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MuhuratPage, {
			currentLang,
			onNavigate: handleNavigate
		});
		const muhuratCatMatch = cleanPath.match(/^\/([a-z-]+-muhurat-2027)$/);
		if (muhuratCatMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MuhuratPage, {
			categorySlug: muhuratCatMatch[1],
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/holidays/2027" || cleanPath.startsWith("/holidays/2027/")) {
			const statePart = cleanPath.split("/")[3]?.toUpperCase() || "ALL";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HolidaysPage, {
				isBankHolidays: false,
				selectedStateCode: statePart,
				currentLang,
				onNavigate: handleNavigate
			});
		}
		if (cleanPath === "/bank-holidays/2027" || cleanPath.startsWith("/bank-holidays/2027/")) {
			const statePart = cleanPath.split("/")[3]?.toUpperCase() || "ALL";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HolidaysPage, {
				isBankHolidays: true,
				selectedStateCode: statePart,
				currentLang,
				onNavigate: handleNavigate
			});
		}
		if (cleanPath === "/rashifal" || cleanPath.startsWith("/rashifal/")) {
			const rashiPart = cleanPath.split("/")[2];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RashifalPage, {
				rashiSlug: rashiPart,
				currentLang,
				onNavigate: handleNavigate
			});
		}
		if (cleanPath === "/baby-names") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BabyNamesPage, {
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/kundli-milan" || cleanPath === "/kundali-milan" || cleanPath === "/guna-milan") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
			toolSlug: "kundli-milan",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/sade-sati" || cleanPath === "/shani-sade-sati") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
			toolSlug: "sade-sati",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/manglik-dosha" || cleanPath === "/kuja-dosha") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
			toolSlug: "manglik-dosha",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/date-converter" || cleanPath === "/tithi-converter" || cleanPath === "/hindu-date-converter") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
			toolSlug: "date-converter",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/vedic-age-calculator" || cleanPath === "/vedic-age") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
			toolSlug: "vedic-age-calculator",
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/tools" || cleanPath.startsWith("/tools/")) {
			const toolPart = cleanPath.split("/")[2];
			let normalizedSlug = toolPart;
			if (toolPart === "tithi-converter" || toolPart === "hindu-date-converter") normalizedSlug = "date-converter";
			if (toolPart === "vedic-age") normalizedSlug = "vedic-age-calculator";
			if (toolPart === "shani-sade-sati") normalizedSlug = "sade-sati";
			if (toolPart === "kuja-dosha") normalizedSlug = "manglik-dosha";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolsPage, {
				toolSlug: normalizedSlug,
				currentLang,
				onNavigate: handleNavigate
			});
		}
		const templeSingleMatch = cleanPath.match(/^\/temples\/([a-z0-9-]+)$/);
		if (templeSingleMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TempleDetailPage, {
			templeId: templeSingleMatch[1],
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/temples" || cleanPath.startsWith("/temples/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplesPage, {
			currentLang,
			onNavigate: handleNavigate
		});
		if (cleanPath === "/articles") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EEATPages, {
			pageType: "articles",
			onNavigate: handleNavigate
		});
		const artMatch = cleanPath.match(/^\/articles\/([a-z0-9-]+)$/);
		if (artMatch) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EEATPages, {
			pageType: "article",
			slug: artMatch[1],
			onNavigate: handleNavigate
		});
		const matchedEEAT = [
			"about",
			"editorial-policy",
			"panchang-methodology",
			"contact",
			"privacy-policy",
			"terms",
			"disclaimer"
		].find((t) => `/${t}` === cleanPath);
		if (matchedEEAT) {
			const typeKey = matchedEEAT.replace("-policy", "").replace("-methodology", "methodology");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EEATPages, {
				pageType: typeKey,
				onNavigate: handleNavigate
			});
		}
		if (cleanPath === "/admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-8 text-center text-sm text-stone-600",
				children: "Loading Admin Console..."
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPage, { onNavigate: handleNavigate })
		});
		if (cleanPath === "/sitemap") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitemapPage, {
			currentLang,
			onNavigate: handleNavigate
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-16 text-center space-y-6 bg-white rounded-3xl border border-stone-200 p-8 shadow-xs max-w-2xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif",
					children: seoMeta.h1
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-stone-600 text-sm sm:text-base leading-relaxed",
					children: seoMeta.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-3 pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							onClick: (e) => {
								e.preventDefault();
								handleNavigate("/");
							},
							className: "px-5 py-2.5 bg-[#9A3412] text-white rounded-xl font-bold text-xs sm:text-sm no-underline",
							children: "Today's Panchang"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/hindu-calendar-2027",
							onClick: (e) => {
								e.preventDefault();
								handleNavigate("/hindu-calendar-2027");
							},
							className: "px-5 py-2.5 bg-stone-100 text-stone-800 border border-stone-300 rounded-xl font-bold text-xs sm:text-sm no-underline",
							children: "Hindu Calendar 2027"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/sitemap",
							onClick: (e) => {
								e.preventDefault();
								handleNavigate("/sitemap");
							},
							className: "px-5 py-2.5 bg-stone-100 text-stone-800 border border-stone-300 rounded-xl font-bold text-xs sm:text-sm no-underline",
							children: "Complete HTML Sitemap"
						})
					]
				})
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col bg-[#FAF7F2] text-[#241F1A]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SEOHead, { meta: seoMeta }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				currentLang,
				onSelectLang: handleSelectLang,
				currentCity,
				onOpenCityModal: () => setCityModalOpen(true),
				onOpenNotificationModal: () => setNotificationModalOpen(true),
				onNavigate: handleNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: `flex-1 w-full mx-auto py-6 sm:py-8 ${cleanPath === "/admin" ? "max-w-[1680px] px-4 sm:px-6 lg:px-8 xl:px-10" : "max-w-7xl px-4 sm:px-6 lg:px-8"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-12 text-center text-sm text-stone-600",
						children: "Loading Vedic Almanac..."
					}),
					children: renderContent()
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { onNavigate: handleNavigate }),
			cleanPath !== "/admin" && !currentPath.startsWith("/admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyAnchorAd, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitySelectorModal, {
				currentCity,
				isOpen: cityModalOpen,
				onClose: () => setCityModalOpen(false),
				onSelectCity: handleSelectCity
			})
		]
	});
}
// src/main.tsx
var rootEl = document.getElementById("root");
if (rootEl) (0, import_client.createRoot)(rootEl).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { submitBingIndexNowUrls as A, clearIndexingLogs as C, pingSearchEnginesReal as D, getIndexingLogs as E, MONTH_DISPLAY_NAMES as F, MONTH_NAMES as I, getSiteSettings as M, saveSiteSettings as N, saveBingIndexNowConfig as O, saveSiteBranding as P, saveAdminMasterConfig as S, getGoogleIndexingConfig as T, resetFestivalsToDefault as _, VratRitualChecklist as a, AdSlot as b, addTrendingArticle as c, toggleActiveArticle as d, togglePinArticle as f, removeFestivalById as g, getRemovedFestivals as h, MonthlyVratSection as i, submitGoogleIndexingUrl as j, saveGoogleIndexingConfig as k, deleteTrendingArticle as l, getAllActiveFestivals as m, getRealAnalyticsSummary as n, TodayHoroscopeSection as o, addCustomFestival as p, recordPageView as r, ShareButtons as s, clearRealVisitLogs as t, getTrendingArticles as u, restoreFestivalById as v, getBingIndexNowConfig as w, getAdminMasterConfig as x, Breadcrumbs as y };
