// src/utils/seoControlStore.ts
var SITE_URL = "https://www.newsdarshan.in";
var SEO_RULES_STORAGE_KEY = "nd_seo_custom_rules_v1";
var REDIRECT_RULES_STORAGE_KEY = "nd_redirect_rules_v1";
var COMMON_APP_PATHS = [
	{
		path: "/",
		label: "Home Page (/)",
		category: "Core"
	},
	{
		path: "/today",
		label: "Today's Panchang (/today)",
		category: "Core"
	},
	{
		path: "/hindu-calendar-2027",
		label: "Hindu Calendar 2027 (/hindu-calendar-2027)",
		category: "Calendar"
	},
	{
		path: "/hindu-calendar-2027/january",
		label: "Calendar January 2027 (/hindu-calendar-2027/january)",
		category: "Calendar"
	},
	{
		path: "/choghadiya",
		label: "Choghadiya Timings (/choghadiya)",
		category: "Astrology"
	},
	{
		path: "/festivals/2027",
		label: "Festivals 2027 Hub (/festivals/2027)",
		category: "Festivals"
	},
	{
		path: "/festivals/diwali-deepavali-2027",
		label: "Diwali 2027 (/festivals/diwali-deepavali-2027)",
		category: "Festivals"
	},
	{
		path: "/festivals/maha-shivratri-2027",
		label: "Maha Shivratri 2027 (/festivals/maha-shivratri-2027)",
		category: "Festivals"
	},
	{
		path: "/festivals/holi-2027",
		label: "Holi 2027 (/festivals/holi-2027)",
		category: "Festivals"
	},
	{
		path: "/vrat",
		label: "Hindu Vrat Hub (/vrat)",
		category: "Vrat"
	},
	{
		path: "/vrat/sankashti-chaturthi",
		label: "Sankashti Chaturthi (/vrat/sankashti-chaturthi)",
		category: "Vrat"
	},
	{
		path: "/vrat/pradosham-dates",
		label: "Pradosham Dates (/vrat/pradosham-dates)",
		category: "Vrat"
	},
	{
		path: "/vrat/vinayaka-chaturthi",
		label: "Vinayaka Chaturthi (/vrat/vinayaka-chaturthi)",
		category: "Vrat"
	},
	{
		path: "/vrat/dwadashi-mahadwadashi",
		label: "Dwadashi & Mahadwadashi (/vrat/dwadashi-mahadwadashi)",
		category: "Vrat"
	},
	{
		path: "/vrat/satyanarayan-dvatrinshi-purnima",
		label: "Satyanarayan Vrat (/vrat/satyanarayan-dvatrinshi-purnima)",
		category: "Vrat"
	},
	{
		path: "/ekadashi/2027",
		label: "Ekadashi 2027 Schedule (/ekadashi/2027)",
		category: "Vrat"
	},
	{
		path: "/purnima/2027",
		label: "Purnima 2027 Dates (/purnima/2027)",
		category: "Vrat"
	},
	{
		path: "/amavasya/2027",
		label: "Amavasya 2027 Dates (/amavasya/2027)",
		category: "Vrat"
	},
	{
		path: "/muhurat",
		label: "Shubh Muhurat Hub (/muhurat)",
		category: "Muhurat"
	},
	{
		path: "/marriage-muhurat-2027",
		label: "Marriage Muhurat (/marriage-muhurat-2027)",
		category: "Muhurat"
	},
	{
		path: "/griha-pravesh-muhurat-2027",
		label: "Griha Pravesh Muhurat (/griha-pravesh-muhurat-2027)",
		category: "Muhurat"
	},
	{
		path: "/rashifal",
		label: "Daily Rashifal Horoscope (/rashifal)",
		category: "Astrology"
	},
	{
		path: "/kundli-milan",
		label: "Kundli Gun Milan (/kundli-milan)",
		category: "Tools"
	},
	{
		path: "/sade-sati",
		label: "Shani Sade Sati Checker (/sade-sati)",
		category: "Tools"
	},
	{
		path: "/date-converter",
		label: "Gregorian to Hindu Date Converter (/date-converter)",
		category: "Tools"
	},
	{
		path: "/manglik-dosha",
		label: "Manglik Dosha Calculator (/manglik-dosha)",
		category: "Tools"
	},
	{
		path: "/baby-names",
		label: "Hindu Baby Names (/baby-names)",
		category: "Tools"
	},
	{
		path: "/temples",
		label: "Famous Temples Directory (/temples)",
		category: "Culture"
	},
	{
		path: "/articles",
		label: "Vedic Articles & Guides (/articles)",
		category: "Editorial"
	},
	{
		path: "/telugu-calendar-2027",
		label: "Telugu Calendar 2027 (/telugu-calendar-2027)",
		category: "Regional"
	},
	{
		path: "/marathi-calendar-2027",
		label: "Marathi Calendar 2027 (/marathi-calendar-2027)",
		category: "Regional"
	},
	{
		path: "/gujarati-calendar-2027",
		label: "Gujarati Calendar 2027 (/gujarati-calendar-2027)",
		category: "Regional"
	},
	{
		path: "/tamil-calendar-2027",
		label: "Tamil Calendar 2027 (/tamil-calendar-2027)",
		category: "Regional"
	},
	{
		path: "/bengali-calendar-2027",
		label: "Bengali Calendar 2027 (/bengali-calendar-2027)",
		category: "Regional"
	},
	{
		path: "/holidays/2027",
		label: "Government Holidays 2027 (/holidays/2027)",
		category: "Holidays"
	},
	{
		path: "/bank-holidays/2027",
		label: "Bank Holidays 2027 (/bank-holidays/2027)",
		category: "Holidays"
	},
	{
		path: "/sitemap",
		label: "HTML Sitemap (/sitemap)",
		category: "SEO"
	}
];
var INITIAL_SEO_RULES = [
	{
		id: "seo-home",
		path: "/",
		title: "Hindu Calendar 2027 & Daily Panchang | NewsDarshan",
		description: "Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, Shubh Muhurat, and Rashifal.",
		canonicalUrl: `${SITE_URL}/`,
		h1: "Hindu Calendar 2027 & Daily Panchang",
		ogTitle: "Hindu Calendar 2027 & Daily Panchang | NewsDarshan",
		ogDescription: "Accurate Vedic Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, and Hindu Festivals 2027 for 100+ cities.",
		robots: "index, follow",
		enabled: true,
		notes: "Primary root index for NewsDarshan portal",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-today",
		path: "/today",
		title: "Today Panchang – Tithi, Nakshatra & Rahu Kaal",
		description: "Check today's Hindu date, Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, Abhijit Muhurat, and Day-Night Choghadiya for your city.",
		canonicalUrl: `${SITE_URL}/today`,
		h1: "Today's Panchang & Hindu Calendar",
		ogTitle: "Today's Hindu Panchang & Auspicious Timings",
		ogDescription: "Daily Tithi, Nakshatra, Rahu Kaal, Abhijit Muhurat, and Choghadiya timings computed for your city.",
		robots: "index, follow",
		enabled: true,
		notes: "High-intent real-time daily landing page",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-calendar-2027",
		path: "/hindu-calendar-2027",
		title: "Hindu Calendar 2027 – 12 Months, Festivals & Tithi",
		description: "Complete 2027 Hindu Calendar for all 12 months with festivals, Ekadashi, Purnima, Amavasya, Sankranti, Vikram Samvat 2083-2084, and Shubh Muhurat.",
		canonicalUrl: `${SITE_URL}/hindu-calendar-2027`,
		h1: "Hindu Calendar 2027 (हिन्दू पंचांग २०२७)",
		ogTitle: "Hindu Calendar 2027 – 12 Months & Festivals Schedule",
		ogDescription: "Full 12-month Hindu Calendar 2027 with Vikram Samvat 2083-2084 and Shalivahana Shaka 1948-1949.",
		robots: "index, follow",
		enabled: true,
		notes: "Pillar page for full year queries",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-choghadiya",
		path: "/choghadiya",
		title: "Today's Choghadiya – Day & Night Muhurat Timings",
		description: "Check Day and Night Choghadiya timings for today and tomorrow: Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg periods adjusted for local sunrise.",
		canonicalUrl: `${SITE_URL}/choghadiya`,
		h1: "Today's Choghadiya Muhurat (चौघड़िया)",
		ogTitle: "Today's Choghadiya – Day & Night Shubh Muhurat",
		ogDescription: "Accurate 8-period daytime and nighttime Choghadiya table for starting new ventures and travel.",
		robots: "index, follow",
		enabled: true,
		notes: "Daily muhurat high-volume page",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-kundli-milan",
		path: "/kundli-milan",
		title: "Kundli Gun Milan Calculator – 36 Guna Match",
		description: "Calculate 36 Guna Milan (Ashta Koota) compatibility for marriage with instant Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, and Nadi scores.",
		canonicalUrl: `${SITE_URL}/kundli-milan`,
		h1: "Kundli Milan & 36 Guna Match Calculator (कुंडली गुण मिलान)",
		ogTitle: "Kundli Gun Milan (36 Gunas) Marriage Compatibility",
		ogDescription: "Vedic Ashta Koota horoscope matching score with Nadi and Bhakoot Dosha analysis.",
		robots: "index, follow",
		enabled: true,
		notes: "Top performing Vedic astrological tool",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-festivals-2027",
		path: "/festivals/2027",
		title: "Hindu Festivals 2027 – Dates, Tithi & Puja Timings",
		description: "Complete list of Hindu Festivals 2027 with exact dates, tithis, puja vidhi, shubh muhurat, and regional celebrations across India.",
		canonicalUrl: `${SITE_URL}/festivals/2027`,
		h1: "Hindu Festivals 2027 (त्यौहार एवं पर्व)",
		ogTitle: "Hindu Festivals 2027 – Complete Dates & Puja Timings",
		ogDescription: "All major 2027 Hindu festivals including Diwali, Holi, Navratri, Maha Shivratri, and Ganesh Chaturthi.",
		robots: "index, follow",
		enabled: true,
		notes: "Key festival directory listing",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-vrat-hub",
		path: "/vrat",
		title: "Hindu Vrat & Upvas 2027 – Fasting Dates & Rules",
		description: "Directory of Hindu Vrats in 2027: Sankashti Chaturthi, Pradosh, Vinayaka Chaturthi, Mahadwadashi, Masik Shivratri, Sawan Somwar, and Satyanarayan.",
		canonicalUrl: `${SITE_URL}/vrat`,
		h1: "Hindu Vrat, Deities & Upvas Calendar 2027 (व्रत एवं उपवास)",
		ogTitle: "Hindu Vrat & Upvas Calendar 2027 – Dates & Rules",
		ogDescription: "Scriptural fasting dates, Parana rules, and deity observances for 2027.",
		robots: "index, follow",
		enabled: true,
		notes: "Comprehensive Vrat and Deity Hub",
		lastUpdated: "2027-01-01"
	},
	{
		id: "seo-sade-sati",
		path: "/sade-sati",
		title: "Shani Sade Sati & Dhaiya Checker 2027",
		description: "Check Saturn Sade Sati (7.5 years) or Dhaiya (2.5 years) for your Janma Rashi in 2027. View Rising, Peak, or Setting phases and Vedic remedies.",
		canonicalUrl: `${SITE_URL}/sade-sati`,
		h1: "Shani Sade Sati & Dhaiya Calculator (शनि साढ़े साती कैलकुलेटर)",
		ogTitle: "Shani Sade Sati & Dhaiya Calculator 2027",
		ogDescription: "Check Rising, Peak, or Setting Saturn transit phases with traditional Vedic remedies.",
		robots: "index, follow",
		enabled: true,
		notes: "High demand transit calculator",
		lastUpdated: "2027-01-01"
	}
];
var INITIAL_REDIRECT_RULES = [
	{
		id: "red-1",
		sourcePath: "/old-panchang",
		destinationUrl: "/today",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Legacy daily panchang migration",
		hitCount: 38,
		lastTriggered: "2027-01-02 08:14",
		createdAt: "2027-01-01"
	},
	{
		id: "red-2",
		sourcePath: "/panchang-today",
		destinationUrl: "/today",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Common search query slug normalization",
		hitCount: 114,
		lastTriggered: "2027-01-03 12:45",
		createdAt: "2027-01-01"
	},
	{
		id: "red-3",
		sourcePath: "/calendar-2027",
		destinationUrl: "/hindu-calendar-2027",
		statusCode: 301,
		preserveQuery: false,
		enabled: true,
		notes: "Canonical calendar URL consolidation",
		hitCount: 76,
		lastTriggered: "2027-01-03 15:20",
		createdAt: "2027-01-01"
	},
	{
		id: "red-4",
		sourcePath: "/horoscope",
		destinationUrl: "/rashifal",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Horoscope alias redirect",
		hitCount: 52,
		lastTriggered: "2027-01-02 18:02",
		createdAt: "2027-01-01"
	},
	{
		id: "red-5",
		sourcePath: "/daily-choghadiya",
		destinationUrl: "/choghadiya",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Daily choghadiya keyword rewrite",
		hitCount: 29,
		lastTriggered: "2027-01-02 09:30",
		createdAt: "2027-01-01"
	},
	{
		id: "red-6",
		sourcePath: "/kundali-matching",
		destinationUrl: "/kundli-milan",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Synonym consolidation for Kundli Milan",
		hitCount: 88,
		lastTriggered: "2027-01-03 11:15",
		createdAt: "2027-01-01"
	},
	{
		id: "red-7",
		sourcePath: "/shani-sadesati",
		destinationUrl: "/sade-sati",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Alternate spelling redirect",
		hitCount: 19,
		lastTriggered: "2027-01-01 19:40",
		createdAt: "2027-01-01"
	},
	{
		id: "red-8",
		sourcePath: "/vrat-calendar",
		destinationUrl: "/vrat",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Generic vrat calendar route",
		hitCount: 44,
		lastTriggered: "2027-01-03 14:10",
		createdAt: "2027-01-01"
	},
	{
		id: "red-9",
		sourcePath: "/diwali-2027",
		destinationUrl: "/festivals/diwali-deepavali-2027",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Canonical Diwali 2027 festival shortlink",
		hitCount: 63,
		lastTriggered: "2027-01-03 16:55",
		createdAt: "2027-01-01"
	},
	{
		id: "red-10",
		sourcePath: "/festivals/diwali-lakshmi-puja-2027",
		destinationUrl: "/festivals/diwali-deepavali-2027",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Legacy Diwali slug canonical consolidation",
		hitCount: 0,
		createdAt: "2027-01-01"
	},
	{
		id: "red-11",
		sourcePath: "/festivals/vijayadashami-dussehra-2027",
		destinationUrl: "/festivals/dussehra-vijayadashami-2027",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Legacy Dussehra slug canonical consolidation",
		hitCount: 0,
		createdAt: "2027-01-01"
	},
	{
		id: "red-12",
		sourcePath: "/vivah-muhurat-2027",
		destinationUrl: "/marriage-muhurat-2027",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Legacy Vivah Muhurat slug consolidation",
		hitCount: 0,
		createdAt: "2027-01-01"
	},
	{
		id: "red-13",
		sourcePath: "/city-directory",
		destinationUrl: "/cities",
		statusCode: 301,
		preserveQuery: true,
		enabled: true,
		notes: "Canonical city directory consolidation",
		hitCount: 0,
		createdAt: "2027-01-01"
	}
];
function normalizePath(path) {
	if (!path) return "/";
	const clean = path.split("?")[0].trim().replace(/\/+$/, "") || "/";
	return clean.startsWith("/") ? clean : `/${clean}`;
}
function getCustomSEORules() {
	if (typeof window === "undefined") return INITIAL_SEO_RULES;
	try {
		const raw = localStorage.getItem(SEO_RULES_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(SEO_RULES_STORAGE_KEY, JSON.stringify(INITIAL_SEO_RULES));
			return INITIAL_SEO_RULES;
		}
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SEO_RULES;
	} catch (e) {
		console.warn("Failed to parse custom SEO rules from localStorage:", e);
		return INITIAL_SEO_RULES;
	}
}
function saveCustomSEORules(rules) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(SEO_RULES_STORAGE_KEY, JSON.stringify(rules));
	} catch (e) {
		console.error("Failed to save custom SEO rules to localStorage:", e);
	}
}
function upsertCustomSEORule(rule) {
	const current = getCustomSEORules();
	const normalizedTarget = normalizePath(rule.path);
	const updatedRule = {
		...rule,
		path: normalizedTarget,
		lastUpdated: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
	};
	const existingIndex = current.findIndex((r) => r.id === rule.id || normalizePath(r.path) === normalizedTarget);
	let updatedList;
	if (existingIndex >= 0) {
		updatedList = [...current];
		updatedList[existingIndex] = {
			...updatedList[existingIndex],
			...updatedRule
		};
	} else updatedList = [updatedRule, ...current];
	saveCustomSEORules(updatedList);
	return updatedList;
}
function deleteCustomSEORule(id) {
	const updated = getCustomSEORules().filter((r) => r.id !== id);
	saveCustomSEORules(updated);
	return updated;
}
function getSEORuleForPath(rawPath) {
	const path = normalizePath(rawPath);
	return getCustomSEORules().find((r) => r.enabled && normalizePath(r.path) === path);
}
function getRedirectRules() {
	if (typeof window === "undefined") return INITIAL_REDIRECT_RULES;
	try {
		const raw = localStorage.getItem(REDIRECT_RULES_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(REDIRECT_RULES_STORAGE_KEY, JSON.stringify(INITIAL_REDIRECT_RULES));
			return INITIAL_REDIRECT_RULES;
		}
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_REDIRECT_RULES;
	} catch (e) {
		console.warn("Failed to parse redirect rules from localStorage:", e);
		return INITIAL_REDIRECT_RULES;
	}
}
function saveRedirectRules(rules) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(REDIRECT_RULES_STORAGE_KEY, JSON.stringify(rules));
	} catch (e) {
		console.error("Failed to save redirect rules to localStorage:", e);
	}
}
function upsertRedirectRule(rule) {
	const current = getRedirectRules();
	const normalizedSource = normalizePath(rule.sourcePath);
	const updatedRule = {
		...rule,
		sourcePath: normalizedSource,
		destinationUrl: rule.destinationUrl.trim()
	};
	const existingIndex = current.findIndex((r) => r.id === rule.id || normalizePath(r.sourcePath) === normalizedSource);
	let updatedList;
	if (existingIndex >= 0) {
		updatedList = [...current];
		updatedList[existingIndex] = {
			...updatedList[existingIndex],
			...updatedRule
		};
	} else updatedList = [updatedRule, ...current];
	saveRedirectRules(updatedList);
	return updatedList;
}
function deleteRedirectRule(id) {
	const updated = getRedirectRules().filter((r) => r.id !== id);
	saveRedirectRules(updated);
	return updated;
}
function findMatchingRedirect(rawPath) {
	const path = normalizePath(rawPath);
	return getRedirectRules().find((r) => r.enabled && normalizePath(r.sourcePath) === path);
}
function recordRedirectHit(ruleId) {
	if (typeof window === "undefined") return;
	const current = getRedirectRules();
	const nowStr = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 16);
	saveRedirectRules(current.map((r) => {
		if (r.id === ruleId) return {
			...r,
			hitCount: (r.hitCount || 0) + 1,
			lastTriggered: nowStr
		};
		return r;
	}));
}
function exportSEODataJSON() {
	const seoRules = getCustomSEORules();
	const redirectRules = getRedirectRules();
	const payload = {
		app: "NewsDarshan SEO Control Center",
		exportDate: (/* @__PURE__ */ new Date()).toISOString(),
		version: "1.0",
		seoRules,
		redirectRules
	};
	return JSON.stringify(payload, null, 2);
}
function importSEODataJSON(jsonStr) {
	try {
		const data = JSON.parse(jsonStr);
		if (!data || typeof data !== "object") return {
			success: false,
			message: "Invalid JSON file format."
		};
		let seoCount = 0;
		let redirectCount = 0;
		if (Array.isArray(data.seoRules)) {
			saveCustomSEORules(data.seoRules);
			seoCount = data.seoRules.length;
		}
		if (Array.isArray(data.redirectRules)) {
			saveRedirectRules(data.redirectRules);
			redirectCount = data.redirectRules.length;
		}
		return {
			success: true,
			message: `Successfully imported ${seoCount} SEO metadata rules and ${redirectCount} redirect rules.`,
			seoCount,
			redirectCount
		};
	} catch (err) {
		return {
			success: false,
			message: err?.message || "Error parsing imported JSON."
		};
	}
}
function resetToDefaultSEORules() {
	saveCustomSEORules(INITIAL_SEO_RULES);
	return INITIAL_SEO_RULES;
}
function resetToDefaultRedirects() {
	saveRedirectRules(INITIAL_REDIRECT_RULES);
	return INITIAL_REDIRECT_RULES;
}
export { exportSEODataJSON as a, getRedirectRules as c, normalizePath as d, recordRedirectHit as f, upsertRedirectRule as g, upsertCustomSEORule as h, deleteRedirectRule as i, getSEORuleForPath as l, resetToDefaultSEORules as m, SITE_URL as n, findMatchingRedirect as o, resetToDefaultRedirects as p, deleteCustomSEORule as r, getCustomSEORules as s, COMMON_APP_PATHS as t, importSEODataJSON as u };
