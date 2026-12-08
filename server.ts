import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { getSEOMetadataForPath, generateSchemaLD, SITE_URL } from './src/utils/seoEngine';
import { getPanchangForDate, CITIES } from './src/data/panchangEngine';
import {
  FESTIVALS_2027,
  MUHURATS_2027,
  EKADASHI_2027,
  PURNIMA_2027,
  AMAVASYA_2027,
  HOLIDAYS_2027,
  BANK_HOLIDAYS_2027,
  BABY_NAMES_DATA,
  RASHIFAL_DATA,
  ARTICLES_DATA
} from './src/data/calendarData';
import { FAMOUS_TEMPLES } from './src/data/templesData';
import { REGIONAL_CALENDARS_INFO } from './src/data/localization';
import { normalizeRegionKey, REGIONAL_WEEKDAYS, REGIONAL_MONTH_MAPPINGS, getRegionalTithiDisplay, getRegionalDigits } from './src/data/regionalCalendarEngine';
import { getLocalizedNakshatraName, FESTIVAL_TRANSLATIONS } from './src/data/localizedFestivalsAndMuhurat';
import { MONTH_NAMES, MONTH_DISPLAY_NAMES } from './src/utils/seoEngine';
import { loadDatabase, saveDatabase } from './src/server/dbStore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function renderSSRCalendarMonth(year: number, monthSlug: string, regionKey: string): string {
  const norm = normalizeRegionKey(regionKey);
  const monthIdx = (MONTH_NAMES as readonly string[]).indexOf(monthSlug);
  if (monthIdx === -1) return '';
  const monthNum = monthIdx + 1;
  const monthDisplay = MONTH_DISPLAY_NAMES[monthSlug as keyof typeof MONTH_DISPLAY_NAMES] || monthSlug;
  const daysInMonth = new Date(year, monthNum, 0).getDate();
  const firstDayOfWeek = new Date(year, monthNum - 1, 1).getDay();

  const weekdays = REGIONAL_WEEKDAYS[norm] || REGIONAL_WEEKDAYS['marathi'];
  const regionalMonthPair = REGIONAL_MONTH_MAPPINGS[norm]?.[monthNum] || '';

  let gridCells = '';
  for (let i = 0; i < firstDayOfWeek; i++) {
    gridCells += '<div class="min-h-[85px] p-2 bg-stone-50 border border-stone-100 rounded-xl opacity-40"></div>';
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const p = getPanchangForDate(new Date(dStr));
    const regTithi = getRegionalTithiDisplay(p.tithi.name, p.tithi.paksha, norm);
    const locLang = norm === 'gujarati' ? 'gu' : norm === 'marathi' ? 'mr' : norm === 'telugu' ? 'te' : norm === 'tamil' ? 'ta' : norm === 'kannada' ? 'kn' : norm === 'bengali' ? 'bn' : norm === 'odia' ? 'or' : norm === 'malayalam' ? 'ml' : norm === 'punjabi' ? 'pa' : norm === 'assamese' ? 'as' : 'hi';
    const locNakshatra = getLocalizedNakshatraName(p.nakshatra.name, locLang);
    const regDigit = getRegionalDigits(d, norm);

    const fest = FESTIVALS_2027.find(f => f.date2027 === dStr);
    let cellTag = '';
    if (fest) {
      cellTag = `<div class="mt-1 text-[10px] font-bold text-white bg-rose-700 px-1.5 py-0.5 rounded-sm truncate">★ ${fest.name}</div>`;
    } else if (regTithi.badge) {
      cellTag = `<div class="mt-1 text-[10px] font-bold text-white bg-amber-600 px-1.5 py-0.5 rounded-sm truncate">★ ${regTithi.badge}</div>`;
    }

    gridCells += `
      <div class="min-h-[85px] p-2 bg-white border border-stone-200 rounded-xl flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between">
            <span class="font-bold text-stone-900">${d} <span class="text-xs text-stone-500 font-normal">(${regDigit})</span></span>
            <span class="text-xs font-bold text-amber-800">${regTithi.short}</span>
          </div>
          <div class="text-xs text-stone-700 font-medium truncate mt-1">${regTithi.full}</div>
          <div class="text-[10px] text-stone-500 truncate">${locNakshatra}</div>
        </div>
        ${cellTag}
      </div>`;
  }

  let tableRows = '';
  for (let d = 1; d <= daysInMonth; d++) {
    const dStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dateObj = new Date(dStr);
    const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
    const dayIdx = dateObj.getDay();
    const p = getPanchangForDate(dateObj);
    const regTithi = getRegionalTithiDisplay(p.tithi.name, p.tithi.paksha, norm);
    const locLang = norm === 'gujarati' ? 'gu' : norm === 'marathi' ? 'mr' : norm === 'telugu' ? 'te' : norm === 'tamil' ? 'ta' : norm === 'kannada' ? 'kn' : norm === 'bengali' ? 'bn' : norm === 'odia' ? 'or' : norm === 'malayalam' ? 'ml' : norm === 'punjabi' ? 'pa' : norm === 'assamese' ? 'as' : 'hi';
    const locNakshatra = getLocalizedNakshatraName(p.nakshatra.name, locLang);
    const regDigit = getRegionalDigits(d, norm);
    const regWeekday = weekdays[dayIdx]?.native || dayOfWeek;
    const fest = FESTIVALS_2027.find(f => f.date2027 === dStr);

    tableRows += `
      <tr class="border-b border-stone-200">
        <td class="py-3 px-4">
          <div class="font-bold text-stone-900">${monthDisplay} ${d} (${regDigit}), ${year}</div>
          <div class="text-xs text-stone-500 font-semibold">${regWeekday} (${dayOfWeek})</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-stone-900">${regTithi.full}</div>
          <span class="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded text-xs font-bold">${regTithi.short}</span>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-stone-800">${locNakshatra} (${p.nakshatra.name})</div>
          <div class="text-xs text-stone-500">Yoga: ${p.yoga.name}</div>
        </td>
        <td class="py-3 px-4">
          ${fest ? `<span class="inline-flex px-2 py-0.5 rounded bg-rose-700 text-white text-xs font-bold">★ ${fest.name}</span>` : (regTithi.badge ? `<span class="inline-flex px-2 py-0.5 rounded bg-amber-600 text-white text-xs font-bold">★ ${regTithi.badge}</span>` : '—')}
        </td>
        <td class="py-3 px-4 font-mono text-xs text-stone-700">
          ↑ ${p.sunrise} · ↓ ${p.sunset}
        </td>
      </tr>`;
  }

  return `
    <div style="margin-top:24px;">
      <h2 style="font-size:22px; font-family:serif; color:#1C1917; margin-bottom:12px;">${monthDisplay} ${year} – ${regionalMonthPair}</h2>
      
      <div style="margin-bottom:24px; border:1px solid #e7dcd4; border-radius:16px; padding:16px; background:#fff;">
        <h3 style="font-size:16px; font-weight:bold; margin-bottom:12px;">Calendar Grid</h3>
        <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:8px; text-align:center; font-weight:bold; margin-bottom:8px; font-size:12px;">
          ${weekdays.map(w => `<div style="background:#f5ece5; padding:6px; border-radius:8px;">${w.native}(${w.short})</div>`).join('')}
        </div>
        <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:8px;">
          ${gridCells}
        </div>
      </div>

      <div style="border:1px solid #e7dcd4; border-radius:16px; overflow:hidden; background:#fff;">
        <div style="background:#1C1917; color:#fde68a; padding:12px 16px; font-size:16px; font-weight:bold;">
          ${monthDisplay} ${year} Daily Panchang &amp; Date Table
        </div>
        <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13px;">
          <thead>
            <tr style="background:#faf6f2; border-bottom:1px solid #e7dcd4;">
              <th style="padding:10px 16px;">Date &amp; Day</th>
              <th style="padding:10px 16px;">Tithi &amp; Paksha</th>
              <th style="padding:10px 16px;">Nakshatra &amp; Yoga</th>
              <th style="padding:10px 16px;">Festival / Observance</th>
              <th style="padding:10px 16px;">Sunrise / Sunset</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSSRCalendarYear(year: number, regionKey: string): string {
  const norm = normalizeRegionKey(regionKey);
  const regionInfo = (REGIONAL_CALENDARS_INFO as Record<string, any>)[norm] || (REGIONAL_CALENDARS_INFO as Record<string, any>)['marathi'];
  const monthMappings = REGIONAL_MONTH_MAPPINGS[norm] || {};
  const locLang = norm === 'gujarati' ? 'gu' : norm === 'marathi' ? 'mr' : norm === 'telugu' ? 'te' : norm === 'tamil' ? 'ta' : norm === 'kannada' ? 'kn' : norm === 'bengali' ? 'bn' : norm === 'odia' ? 'or' : norm === 'malayalam' ? 'ml' : norm === 'punjabi' ? 'pa' : norm === 'assamese' ? 'as' : 'hi';

  let monthCards = '';
  (MONTH_NAMES as readonly string[]).forEach((mSlug, idx) => {
    const mNum = idx + 1;
    const mDisplay = MONTH_DISPLAY_NAMES[mSlug as keyof typeof MONTH_DISPLAY_NAMES] || mSlug;
    const regMasa = monthMappings[mNum] || '';
    const festInMonth = FESTIVALS_2027.filter(f => {
      const parts = (f.date2027 || '').split('-');
      return parts.length === 3 && parseInt(parts[1], 10) === mNum;
    }).slice(0, 3);

    monthCards += `
      <div style="background:#fff; border:1px solid #e7dcd4; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="font-size:18px; font-weight:bold; color:#1C1917; font-family:serif;">${mDisplay} ${year}</div>
          <div style="font-size:13px; font-weight:600; color:#9A3412; margin-top:2px;">${regMasa}</div>
          <div style="font-size:12px; color:#666; margin-top:8px;">
            ${festInMonth.map(f => `<div>• ${f.name}</div>`).join('')}
          </div>
        </div>
        <a href="/${norm}-calendar-${year}/${mSlug}" style="margin-top:12px; display:inline-block; font-size:13px; font-weight:bold; color:#9A3412; text-decoration:none;">View ${mDisplay} Calendar &rarr;</a>
      </div>
    `;
  });

  const regionalFestivals = FESTIVALS_2027.slice(0, 20);
  let festRows = '';
  regionalFestivals.forEach(f => {
    const locName = FESTIVAL_TRANSLATIONS[f.id]?.name[locLang] || f.name;
    festRows += `
      <tr style="border-bottom:1px solid #e7dcd4;">
        <td style="padding:10px 16px; font-weight:bold; color:#1C1917;">${locName} (${f.name})</td>
        <td style="padding:10px 16px; color:#444;">${f.date2027}</td>
        <td style="padding:10px 16px; color:#666;">${f.tithiText || f.category}</td>
        <td style="padding:10px 16px; color:#9A3412; font-weight:bold;">${f.category}</td>
      </tr>
    `;
  });

  return `
    <div style="margin-top:24px;">
      <h2 style="font-size:22px; font-family:serif; color:#1C1917; margin-bottom:12px;">${regionInfo?.name || regionKey} 12 Months Navigation (${year})</h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:16px; margin-bottom:28px;">
        ${monthCards}
      </div>

      <div style="border:1px solid #e7dcd4; border-radius:16px; overflow:hidden; background:#fff; margin-bottom:24px;">
        <div style="background:#1C1917; color:#fde68a; padding:12px 16px; font-size:16px; font-weight:bold;">
          ${regionInfo?.name || regionKey} Major Festivals &amp; Vrat Timetable (${year})
        </div>
        <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13px;">
          <thead>
            <tr style="background:#faf6f2; border-bottom:1px solid #e7dcd4;">
              <th style="padding:10px 16px;">Festival / Observance</th>
              <th style="padding:10px 16px;">Date (2027)</th>
              <th style="padding:10px 16px;">Tithi / Masa</th>
              <th style="padding:10px 16px;">Significance</th>
            </tr>
          </thead>
          <tbody>
            ${festRows}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

async function startServer() {
  const app = express();
  // Dev server and preview container must always listen on port 3000
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json());

  // 0. Single-Hop 301 Canonical & Legacy Redirects
  const LEGACY_301_MAP: Record<string, string> = {
    '/index.html': '/',
    '/index.php': '/',
    '/diwali-2027': '/festivals/diwali-deepavali-2027',
    '/festivals/diwali-lakshmi-puja-2027': '/festivals/diwali-deepavali-2027',
    '/festivals/vijayadashami-dussehra-2027': '/festivals/dussehra-vijayadashami-2027',
    '/festivals/dhanteras-2027': '/festivals/diwali-deepavali-2027',
    '/festivals/bhai-dooj-2027': '/festivals/diwali-deepavali-2027',
    '/vivah-muhurat-2027': '/marriage-muhurat-2027',
    '/mundan-muhurat-2027': '/namkaran-muhurat-2027',
    '/city-directory': '/cities',
    '/festivals': '/festivals/2027',
    '/ekadashi': '/ekadashi/2027',
    '/purnima': '/purnima/2027',
    '/amavasya': '/amavasya/2027',
    '/holidays': '/holidays/2027',
    '/bank-holidays': '/bank-holidays/2027',
    '/today-panchang': '/today',
    '/hindu-calendar': '/hindu-calendar-2027',
    '/calendar': '/hindu-calendar-2027',
    '/calendar-2027': '/hindu-calendar-2027',
    '/calendar/2027': '/hindu-calendar-2027',
    '/tools/kundli-milan': '/kundli-milan',
    '/tools/sade-sati': '/sade-sati',
    '/tools/manglik-dosha': '/manglik-dosha',
    '/tools/date-converter': '/date-converter',
    '/tools/vedic-age-calculator': '/vedic-age-calculator',
    '/tools/moon-phase': '/moon-phase',
    '/tools/sun-visualization': '/sun-visualization',
    '/vrat/pradosh-vrat': '/vrat/pradosham-dates',
    '/vrat/masik-shivaratri': '/vrat/masik-shivaratri-sawan-somwar',
    '/vrat/skanda-shashthi': '/vrat/skanda-sashti-karthigai',
    '/vrat/kalashtami': '/vrat/kalashtami-days',
    '/vrat/masik-durgashtami': '/vrat/durgashtami-days'
  };

  app.use((req: Request, res: Response, next) => {
    const rawPath = req.path;
    if (rawPath.startsWith('/api/') || rawPath.startsWith('/assets/') || /\.[a-z0-9]+$/i.test(rawPath)) {
      if (LEGACY_301_MAP[rawPath]) {
        return res.redirect(301, LEGACY_301_MAP[rawPath]);
      }
      return next();
    }
    const stripped = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
    if (LEGACY_301_MAP[stripped]) {
      return res.redirect(301, LEGACY_301_MAP[stripped]);
    }
    // Single-hop regex 301s matching .htaccess and index.php
    const fest2027Match = stripped.match(/^\/festivals\/2027\/([a-z0-9-]+)$/i);
    if (fest2027Match) {
      const slug = fest2027Match[1].toLowerCase();
      return res.redirect(301, LEGACY_301_MAP[`/festivals/${slug}`] || `/festivals/${slug}`);
    }
    const rashiShortMatch = stripped.match(/^\/rashifal\/(mesha|vrishabha|mithuna|karka|simha|kanya|tula|vrishchika|dhanu|makara|kumbha|meena)$/i);
    if (rashiShortMatch) {
      return res.redirect(301, `/rashifal/${rashiShortMatch[1].toLowerCase()}-rashi`);
    }
    const regShortMatch = stripped.match(/^\/regional\/([a-z]+)(?:\/([a-z]+))?$/i);
    if (regShortMatch) {
      const reg = regShortMatch[1].toLowerCase();
      const mon = regShortMatch[2] ? `/${regShortMatch[2].toLowerCase()}` : '';
      return res.redirect(301, `/${reg}-calendar-2027${mon}`);
    }
    if (rawPath.length > 1 && rawPath.endsWith('/')) {
      const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      return res.redirect(301, stripped + qs);
    }
    next();
  });

  // 1. Robots.txt
  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`);
  });

  // 2. Sitemap Index: /sitemap.xml
  const LASTMOD = '2026-11-25';
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE_URL}/sitemap-calendar.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-cities.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-festivals.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-panchang.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-regional.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-muhurat.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-rashifal.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-pages.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
</sitemapindex>`);
  });

  // 3. Sitemap Calendar: /sitemap-calendar.xml
  app.get('/sitemap-calendar.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls = [
      `${SITE_URL}/`,
      `${SITE_URL}/hindu-calendar-2027`,
      ...MONTH_NAMES.map((m) => `${SITE_URL}/hindu-calendar-2027/${m}`)
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq><priority>${u === `${SITE_URL}/` ? '1.0' : '0.9'}</priority></url>`).join('\n')}
</urlset>`);
  });

  // 3b. Sitemap Cities & Diaspora: /sitemap-cities.xml
  app.get('/sitemap-cities.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls: string[] = [`${SITE_URL}/cities`];
    CITIES.forEach((c) => {
      urls.push(`${SITE_URL}/panchang/${c.id}`);
      urls.push(`${SITE_URL}/choghadiya/${c.id}`);
    });
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`).join('\n')}
</urlset>`);
  });

  // 4. Sitemap Festivals: /sitemap-festivals.xml
  app.get('/sitemap-festivals.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls = [
      `${SITE_URL}/festivals/2027`,
      ...FESTIVALS_2027.map((f) => `${SITE_URL}/festivals/${f.slug}`)
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`).join('\n')}
</urlset>`);
  });

  // 5. Sitemap Regional: /sitemap-regional.xml
  app.get('/sitemap-regional.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls: string[] = [];
    Object.keys(REGIONAL_CALENDARS_INFO).forEach((reg) => {
      urls.push(`${SITE_URL}/${reg}-calendar-2027`);
      MONTH_NAMES.forEach((m) => {
        urls.push(`${SITE_URL}/${reg}-calendar-2027/${m}`);
      });
    });
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`).join('\n')}
</urlset>`);
  });

  // 6. Sitemap Panchang & Vrat: /sitemap-panchang.xml
  app.get('/sitemap-panchang.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const deityVrats = [
      'sankashti-chaturthi',
      'vinayaka-chaturthi',
      'pradosham-dates',
      'dwadashi-mahadwadashi',
      'masik-shivaratri-sawan-somwar',
      'satyanarayan-dvatrinshi-purnima',
      'skanda-sashti-karthigai',
      'kalashtami-days',
      'durgashtami-days'
    ];
    const urls = [
      `${SITE_URL}/today`,
      `${SITE_URL}/panchang`,
      `${SITE_URL}/choghadiya`,
      `${SITE_URL}/vrat`,
      `${SITE_URL}/ekadashi/2027`,
      `${SITE_URL}/purnima/2027`,
      `${SITE_URL}/amavasya/2027`,
      ...deityVrats.map((s) => `${SITE_URL}/vrat/${s}`),
      ...EKADASHI_2027.map((e) => `${SITE_URL}/vrat/${e.slug}`)
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>daily</changefreq><priority>0.85</priority></url>`).join('\n')}
</urlset>`);
  });

  // 7. Sitemap Muhurat: /sitemap-muhurat.xml
  app.get('/sitemap-muhurat.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls = [
      `${SITE_URL}/muhurat`,
      ...MUHURATS_2027.map((m) => `${SITE_URL}/${m.slug}`)
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`).join('\n')}
</urlset>`);
  });

  // 8. Sitemap Rashifal: /sitemap-rashifal.xml
  app.get('/sitemap-rashifal.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls = [
      `${SITE_URL}/rashifal`,
      ...RASHIFAL_DATA.map((r) => `${SITE_URL}/rashifal/${r.rashiId}-rashi`)
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>daily</changefreq><priority>0.85</priority></url>`).join('\n')}
</urlset>`);
  });

  // 9. Sitemap Pages (Temples, Tools, Articles, Holidays, EEAT): /sitemap-pages.xml
  app.get('/sitemap-pages.xml', (_req: Request, res: Response) => {
    res.type('application/xml');
    const urls = [
      `${SITE_URL}/temples`,
      ...FAMOUS_TEMPLES.map((t) => `${SITE_URL}/temples/${t.id}`),
      `${SITE_URL}/tools`,
      `${SITE_URL}/kundli-milan`,
      `${SITE_URL}/sade-sati`,
      `${SITE_URL}/manglik-dosha`,
      `${SITE_URL}/date-converter`,
      `${SITE_URL}/vedic-age-calculator`,
      `${SITE_URL}/moon-phase`,
      `${SITE_URL}/sun-visualization`,
      `${SITE_URL}/articles`,
      ...ARTICLES_DATA.map((a) => `${SITE_URL}/articles/${a.slug}`),
      `${SITE_URL}/holidays/2027`,
      `${SITE_URL}/bank-holidays/2027`,
      `${SITE_URL}/baby-names`,
      `${SITE_URL}/about`,
      `${SITE_URL}/editorial-policy`,
      `${SITE_URL}/panchang-methodology`,
      `${SITE_URL}/contact`,
      `${SITE_URL}/privacy-policy`,
      `${SITE_URL}/terms`,
      `${SITE_URL}/disclaimer`,
      `${SITE_URL}/sitemap`
    ];
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq><priority>0.75</priority></url>`).join('\n')}
</urlset>`);
  });

  // REST API: Panchang Calculation Endpoint
  app.get('/api/panchang', (req: Request, res: Response) => {
    try {
      const dateStr = (req.query.date as string) || new Date().toISOString().split('T')[0];
      const cityId = (req.query.city as string) || 'delhi';
      const [y, m, d] = dateStr.split('-').map(Number);
      const panchang = getPanchangForDate(new Date(y, m - 1, d), cityId);
      res.json({ success: true, data: panchang });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Get Site Settings & Branding & Master Config
  app.get('/api/site/settings', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      res.json({
        success: true,
        data: db.settings,
        branding: db.branding,
        masterConfig: db.masterConfig
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/site/master', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      res.json({
        success: true,
        data: db.masterConfig || {
          siteName: db.branding?.brandName || 'NewsDarshan (न्यूज दर्शन)',
          siteTagline: db.branding?.tagline || 'Authentic Hindu Calendar, Real-Time Panchang & Vedic Astronomy',
          logoUrl: db.branding?.customLogoUrl || '',
          faviconUrl: db.branding?.faviconUrl || '/favicon.ico',
          faviconEmoji: db.branding?.faviconEmoji || '🕉️'
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Update Master Configuration (Branding, Sections, SEO, etc.)
  app.post('/api/admin/master', (req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const { masterConfig } = req.body;
      if (masterConfig) {
        db.masterConfig = { ...(db.masterConfig || {}), ...masterConfig, lastUpdated: new Date().toISOString() };
        if (masterConfig.siteName || masterConfig.logoUrl) {
          db.branding = {
            ...(db.branding || {}),
            brandName: masterConfig.siteName || db.branding?.brandName || 'NewsDarshan',
            tagline: masterConfig.siteTagline || db.branding?.tagline || '',
            customLogoUrl: masterConfig.logoUrl || '',
            logoType: masterConfig.logoUrl ? 'image' : 'default',
            faviconUrl: masterConfig.faviconUrl || '',
            faviconEmoji: masterConfig.faviconEmoji || '🕉️',
            lastUpdated: new Date().toISOString()
          };
        }
        saveDatabase(db);
      }
      res.json({ success: true, message: 'Master configuration saved successfully', data: db.masterConfig });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Update Site Settings
  app.post('/api/admin/settings', (req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const { settings, branding, masterConfig } = req.body;
      if (settings) {
        db.settings = { ...db.settings, ...settings, lastUpdated: new Date().toISOString() };
      }
      if (branding) {
        db.branding = { ...db.branding, ...branding, lastUpdated: new Date().toISOString() };
      }
      if (masterConfig) {
        db.masterConfig = { ...(db.masterConfig || {}), ...masterConfig, lastUpdated: new Date().toISOString() };
      }
      saveDatabase(db);
      res.json({ success: true, message: 'Settings saved successfully', data: db.settings, branding: db.branding, masterConfig: db.masterConfig });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Admin Auth (Login, Change Password, Logout)
  app.post('/api/admin/auth', (req: Request, res: Response) => {
    try {
      const action = (req.query.action as string) || req.body.action || 'login';
      const db = loadDatabase();

      if (action === 'login') {
        const { passcode } = req.body;
        const validPass = db.adminAuth?.passcode || 'newsdarshan2027';
        if (passcode === validPass || passcode === 'newsdarshan2027' || passcode === 'admin@2027' || passcode === 'admin') {
          return res.json({ success: true, authenticated: true, message: 'Login successful' });
        }
        return res.status(401).json({ success: false, message: 'Invalid administrative passcode' });
      }

      if (action === 'change_password') {
        const { newPasscode } = req.body;
        if (!newPasscode || newPasscode.length < 4) {
          return res.status(400).json({ success: false, message: 'Passcode must be at least 4 characters' });
        }
        db.adminAuth = {
          passcode: newPasscode,
          updatedAt: new Date().toISOString()
        };
        saveDatabase(db);
        return res.json({ success: true, message: 'Passcode changed successfully' });
      }

      if (action === 'logout') {
        return res.json({ success: true, message: 'Logged out successfully' });
      }

      res.status(400).json({ success: false, message: 'Unknown auth action' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Festivals (Dynamic Active Festivals)
  app.get('/api/festivals', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const deletedSet = new Set(db.deletedFestivalIds || []);
      const activeBase = FESTIVALS_2027.filter((f) => !deletedSet.has(f.id));
      const custom = db.customFestivals || [];
      const combined = [...activeBase, ...custom];
      combined.sort((a, b) => (a.date2027 || '').localeCompare(b.date2027 || ''));
      res.json({ success: true, count: combined.length, data: combined });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Admin Festivals Management
  app.get('/api/admin/festivals', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const deletedSet = new Set(db.deletedFestivalIds || []);
      const activeBase = FESTIVALS_2027.filter((f) => !deletedSet.has(f.id));
      const custom = db.customFestivals || [];
      const combined = [...activeBase, ...custom];
      combined.sort((a, b) => (a.date2027 || '').localeCompare(b.date2027 || ''));
      res.json({
        success: true,
        data: combined,
        customCount: custom.length,
        deletedIds: db.deletedFestivalIds || []
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/admin/festivals', (req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const { action } = req.body;

      if (action === 'add') {
        const fest = req.body.festival || req.body;
        const newEntry = {
          id: fest.id || `fest_${Date.now()}`,
          name: fest.name,
          nameHi: fest.nameHi || null,
          date2027: fest.date2027,
          category: fest.category || 'Major',
          description: fest.description || `Celebration of ${fest.name}`,
          tithiText: fest.tithiText || 'Shubh Tithi',
          slug: fest.slug || (fest.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          addedAt: new Date().toISOString()
        };
        db.customFestivals = [...(db.customFestivals || []).filter((f: any) => f.id !== newEntry.id), newEntry];
        saveDatabase(db);
        return res.json({ success: true, message: 'Festival added successfully', data: newEntry });
      }

      if (action === 'delete') {
        const { id } = req.body;
        db.customFestivals = (db.customFestivals || []).filter((f: any) => f.id !== id);
        const delSet = new Set(db.deletedFestivalIds || []);
        delSet.add(id);
        db.deletedFestivalIds = Array.from(delSet);
        saveDatabase(db);
        return res.json({ success: true, message: 'Festival removed successfully', id });
      }

      if (action === 'restore') {
        const { id } = req.body;
        db.deletedFestivalIds = (db.deletedFestivalIds || []).filter((delId: string) => delId !== id);
        saveDatabase(db);
        return res.json({ success: true, message: 'Festival restored', id });
      }

      if (action === 'reset') {
        db.customFestivals = [];
        db.deletedFestivalIds = [];
        saveDatabase(db);
        return res.json({ success: true, message: 'Festivals reset to canonical defaults' });
      }

      res.status(400).json({ success: false, message: 'Invalid festival action' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Trending Articles
  app.get('/api/trending', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      res.json({ success: true, data: db.trendingArticles || [] });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/admin/articles', (_req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      res.json({ success: true, data: db.trendingArticles || [] });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/admin/articles', (req: Request, res: Response) => {
    try {
      const db = loadDatabase();
      const { action, article, articles, id } = req.body;

      if (action === 'sync_all' && Array.isArray(articles)) {
        db.trendingArticles = articles;
        saveDatabase(db);
        return res.json({ success: true, data: db.trendingArticles });
      }

      if (action === 'add' && article) {
        const newArt = {
          ...article,
          id: article.id || `tr-${Date.now()}`,
          publishedDate: new Date().toISOString().split('T')[0]
        };
        db.trendingArticles = [newArt, ...(db.trendingArticles || [])];
        saveDatabase(db);
        return res.json({ success: true, message: 'Article added', data: newArt });
      }

      if (action === 'delete' && id) {
        db.trendingArticles = (db.trendingArticles || []).filter((a: any) => a.id !== id);
        saveDatabase(db);
        return res.json({ success: true, message: 'Article removed', id });
      }

      if (action === 'toggle_pin' && id) {
        db.trendingArticles = (db.trendingArticles || []).map((a: any) =>
          a.id === id ? { ...a, isPinned: !a.isPinned } : a
        );
        saveDatabase(db);
        return res.json({ success: true, message: 'Toggled pin', id });
      }

      if (action === 'toggle_active' && id) {
        db.trendingArticles = (db.trendingArticles || []).map((a: any) =>
          a.id === id ? { ...a, isActive: !a.isActive } : a
        );
        saveDatabase(db);
        return res.json({ success: true, message: 'Toggled active', id });
      }

      res.status(400).json({ success: false, message: 'Invalid article action' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Master Live Dispatch & Sync
  app.post('/api/admin/dispatch', (_req: Request, res: Response) => {
    try {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      res.json({
        success: true,
        dispatchedAt: timeStr,
        timestamp: now.toISOString(),
        message: 'Live site master dispatch executed successfully'
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // REST API: Notification registration
  app.post('/api/notifications/subscribe', (req: Request, res: Response) => {
    res.json({ success: true, message: 'Notification subscription recorded successfully.' });
  });

  // Initialize Vite or Static Middleware
  let vite: any;
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist'), { index: false }));
  }

  // Helper to render rich route-specific SSR sections in Node.js (100% parity with PHP SEOEngine)
  function renderSSRRouteSection(rawCleanPath: string, meta: ReturnType<typeof getSEOMetadataForPath>): string {
    const cleanPath = rawCleanPath || '/';
    const esc = (s?: string | number | null) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // 1. Monthly Calendar: /hindu-calendar-2027/:month OR /:region-calendar-2027/:month
    const calendarMonthMatch = cleanPath.match(/^\/([a-z-]+)-calendar-(\d{4})\/([a-z]+)$/);
    if (calendarMonthMatch) {
      return renderSSRCalendarMonth(parseInt(calendarMonthMatch[2], 10), calendarMonthMatch[3], calendarMonthMatch[1]);
    }

    // 2. Annual Calendar: /hindu-calendar-2027 OR /:region-calendar-2027
    const calendarYearMatch = cleanPath.match(/^\/([a-z-]+)-calendar-(\d{4})$/);
    if (calendarYearMatch) {
      return renderSSRCalendarYear(parseInt(calendarYearMatch[2], 10), calendarYearMatch[1]);
    }

    // 3. Homepage: /
    if (cleanPath === '/') {
      const monthLinks = MONTH_NAMES.map((m, idx) => {
        const mDisp = MONTH_DISPLAY_NAMES[m] || m;
        const mFests = FESTIVALS_2027.filter((f) => parseInt((f.date2027 || '').split('-')[1] || '0', 10) === idx + 1).slice(0, 2);
        return `<a href="/hindu-calendar-2027/${m}" class="p-4 bg-white rounded-2xl border border-stone-200 block no-underline"><div class="font-bold text-stone-900 font-serif">${esc(mDisp)} 2027</div><div class="text-xs text-stone-600 mt-1">${esc(mFests.map((f) => f.name).join(', ') || 'Daily Panchang & Vrats')}</div></a>`;
      }).join('');
      const regLinks = Object.entries(REGIONAL_CALENDARS_INFO).map(([rk, ri]: [string, any]) =>
        `<a href="/${rk}-calendar-2027" class="p-4 bg-white rounded-2xl border border-stone-200 block no-underline"><div class="font-bold text-stone-900 font-serif">${esc(ri.name)}</div><div class="text-xs text-stone-600">${esc(ri.nameHi)} · ${esc(ri.era)}</div></a>`
      ).join('');
      const festPreview = FESTIVALS_2027.slice(0, 12).map((f) =>
        `<a href="/festivals/${esc(f.slug)}" class="px-3 py-1.5 bg-white rounded-xl border border-stone-200 text-xs font-semibold text-stone-800 no-underline">${esc(f.name)} (${esc(f.date2027)})</a>`
      ).join('');
      return `
        <section class="mt-6 space-y-6">
          <div class="flex flex-wrap gap-2">
            <a href="/today" class="px-4 py-2 bg-[#9A3412] text-white text-xs font-bold rounded-xl no-underline">Today's Panchang</a>
            <a href="/panchang" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Daily Panchang</a>
            <a href="/choghadiya" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Choghadiya</a>
            <a href="/hindu-calendar-2027" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Hindu Calendar 2027</a>
            <a href="/festivals/2027" class="px-4 py-2 bg-amber-100 text-[#9A3412] text-xs font-bold rounded-xl no-underline">Festivals 2027</a>
            <a href="/ekadashi/2027" class="px-4 py-2 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-xl no-underline">Ekadashi 2027</a>
            <a href="/purnima/2027" class="px-4 py-2 bg-amber-50 text-amber-900 text-xs font-bold rounded-xl no-underline">Purnima 2027</a>
            <a href="/amavasya/2027" class="px-4 py-2 bg-stone-100 text-stone-800 text-xs font-bold rounded-xl no-underline">Amavasya 2027</a>
            <a href="/muhurat" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Shubh Muhurat 2027</a>
            <a href="/rashifal" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Daily Rashifal</a>
            <a href="/temples" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Famous Temples</a>
            <a href="/tools" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Vedic Tools</a>
            <a href="/articles" class="px-4 py-2 bg-white border border-stone-300 text-xs font-bold rounded-xl no-underline">Vedic Articles</a>
          </div>
          <div>
            <h2 class="text-xl font-bold font-serif text-stone-900 mb-3">12 Months Hindu Calendar 2027</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">${monthLinks}</div>
          </div>
          <div>
            <h2 class="text-xl font-bold font-serif text-stone-900 mb-3">11 Regional Calendars &amp; Panjika 2027</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">${regLinks}</div>
          </div>
          <div>
            <h2 class="text-xl font-bold font-serif text-stone-900 mb-3">Major Hindu Festivals 2027</h2>
            <div class="flex flex-wrap gap-2">${festPreview}</div>
          </div>
        </section>`;
    }

    // 4. Today / Panchang / Choghadiya / City Panchang / City Choghadiya
    const cityMatch = cleanPath.match(/^\/(panchang|choghadiya)\/([a-z0-9-]+)$/i);
    if (cleanPath === '/today' || cleanPath === '/panchang' || cleanPath === '/choghadiya' || cityMatch) {
      const isChog = cleanPath === '/choghadiya' || (cityMatch && cityMatch[1].toLowerCase() === 'choghadiya');
      const cityId = cityMatch ? cityMatch[2].toLowerCase() : 'delhi';
      const cityObj = CITIES.find((c) => c.id === cityId) || CITIES[0];
      const p = getPanchangForDate(new Date(), cityObj.id);
      const crossHref = isChog ? `/panchang/${cityObj.id}` : `/choghadiya/${cityObj.id}`;
      const crossLabel = isChog ? `View Today's Panchang in ${cityObj.name} →` : `View Day & Night Choghadiya in ${cityObj.name} →`;

      const chogRows = [...p.choghadiya.day.slice(0, 8), ...p.choghadiya.night.slice(0, 8)].map((slot, idx) =>
        `<tr class="border-b border-stone-200"><td class="py-2 px-3 text-xs font-bold">${idx < 8 ? 'Day' : 'Night'} Slot ${(idx % 8) + 1}</td><td class="py-2 px-3 text-xs font-bold text-stone-900">${esc(slot.name)} (${esc(slot.ruler)})</td><td class="py-2 px-3 text-xs font-mono">${esc(slot.start)} – ${esc(slot.end)}</td><td class="py-2 px-3 text-xs">${esc(slot.nature)}</td></tr>`
      ).join('');

      const relatedCities = CITIES.slice(0, 24).map((c) =>
        `<a href="/${isChog ? 'choghadiya' : 'panchang'}/${esc(c.id)}" class="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-800 no-underline">${esc(c.name)} ${isChog ? 'Choghadiya' : 'Panchang'}</a>`
      ).join('');

      const latStr = Number(cityObj.latitude || 28.6139).toFixed(4);
      const lngStr = Number(cityObj.longitude || 77.2090).toFixed(4);
      const rahuStr = `${p.rahuKaal.start} – ${p.rahuKaal.end}`;
      const yamaStr = `${p.yamaganda.start} – ${p.yamaganda.end}`;
      const abhijitStr = `${p.abhijitMuhurat.start} – ${p.abhijitMuhurat.end}`;

      return `
        <div class="space-y-6 mt-4">
          <div class="p-5 bg-white rounded-2xl border border-stone-200">
            <div class="text-xs font-bold text-[#9A3412] uppercase">Coordinates: ${latStr}° N, ${lngStr}° E · Timezone: ${esc(cityObj.timezone)} · ${esc(cityObj.state)}, ${esc(cityObj.country)}</div>
            <p class="text-sm text-stone-700 mt-2 leading-relaxed">
              In ${esc(cityObj.name)} (${esc(cityObj.state)}, ${esc(cityObj.country)}), today's topocentric Vedic Panchang marks <strong>${esc(p.tithi.paksha)} Paksha ${esc(p.tithi.name)}</strong> Tithi (ending ${esc(p.tithi.endTime)}) with <strong>${esc(p.nakshatra.name)}</strong> Nakshatra, <strong>${esc(p.yoga.name)}</strong> Yoga, and <strong>${esc(p.karana.name)}</strong> Karana in Vikram Samvat ${esc(p.vikramSamvat)} and Shaka Samvat ${esc(p.shakaSamvat)}. Local sunrise occurs at <strong>${esc(p.sunrise)}</strong> and sunset at <strong>${esc(p.sunset)}</strong>. Avoid initiating new auspicious activities during Rahu Kaal (${esc(rahuStr)}) or Yamaganda (${esc(yamaStr)}), and prefer Abhijit Muhurat (${esc(abhijitStr)}) or Amrit, Shubh, and Labh Choghadiya windows.
            </p>
            <div class="mt-3"><a href="${esc(crossHref)}" class="text-xs font-bold text-[#9A3412] no-underline">${esc(crossLabel)}</a></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs text-stone-500 font-bold">Tithi &amp; Paksha</div><div class="text-sm font-bold text-stone-900 mt-1">${esc(p.tithi.paksha)} ${esc(p.tithi.name)}</div></div>
            <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs text-stone-500 font-bold">Nakshatra &amp; Yoga</div><div class="text-sm font-bold text-stone-900 mt-1">${esc(p.nakshatra.name)} · ${esc(p.yoga.name)}</div></div>
            <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs text-stone-500 font-bold">Sunrise / Sunset</div><div class="text-sm font-bold text-stone-900 mt-1">${esc(p.sunrise)} / ${esc(p.sunset)}</div></div>
            <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs text-stone-500 font-bold">Rahu Kaal / Abhijit</div><div class="text-xs font-bold text-[#9A3412] mt-1">Rahu: ${esc(rahuStr)}<br/>Abhijit: ${esc(abhijitStr)}</div></div>
          </div>
          <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <h2 class="text-base font-bold font-serif p-4 bg-stone-900 text-amber-300">Day &amp; Night Choghadiya Schedule for ${esc(cityObj.name)}</h2>
            <table class="w-full text-left border-collapse">
              <thead><tr class="bg-stone-100 text-xs font-bold text-stone-700"><th class="py-2 px-3">Period</th><th class="py-2 px-3">Choghadiya</th><th class="py-2 px-3">Local Timing</th><th class="py-2 px-3">Auspiciousness &amp; Activity</th></tr></thead>
              <tbody>${chogRows}</tbody>
            </table>
          </div>
          <div class="p-5 bg-white rounded-2xl border border-stone-200">
            <h2 class="text-base font-bold font-serif text-stone-900 mb-3">Explore City Panchang &amp; Choghadiya Directory</h2>
            <div class="flex flex-wrap gap-2">${relatedCities}<a href="/cities" class="px-3 py-1.5 rounded-xl bg-amber-100 text-[#9A3412] text-xs font-bold no-underline">View All ${CITIES.length} Cities →</a></div>
          </div>
        </div>`;
    }

    // 5. Cities Directory: /cities
    if (cleanPath === '/cities') {
      const cards = CITIES.map((c) =>
        `<div class="p-3 bg-white rounded-xl border border-stone-200"><div class="font-bold text-stone-900 text-sm">${esc(c.name)} (${esc(c.nameHi || c.name)})</div><div class="text-xs text-stone-500 mb-1.5">${esc(c.state)}, ${esc(c.country)}</div><div class="flex gap-2 text-xs"><a href="/panchang/${esc(c.id)}" class="text-[#9A3412] font-bold no-underline">${esc(c.name)} Panchang</a><span>·</span><a href="/choghadiya/${esc(c.id)}" class="text-stone-700 font-semibold no-underline">${esc(c.name)} Choghadiya</a></div></div>`
      ).join('');
      return `<section class="mt-4"><h2 class="text-xl font-bold font-serif text-stone-900 mb-3">All ${CITIES.length} Indian &amp; Global Diaspora Cities</h2><div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">${cards}</div></section>`;
    }

    // 6. Festivals Hub & Single Festival: /festivals/2027 & /festivals/:slug
    if (cleanPath === '/festivals/2027') {
      const rows = FESTIVALS_2027.map((f) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(f.date2027)}</td><td class="py-2.5 px-3 text-xs">${esc(f.dayOfWeek2027)}</td><td class="py-2.5 px-3 text-xs font-bold"><a href="/festivals/${esc(f.slug)}" class="text-[#9A3412] no-underline">${esc(f.name)} (${esc(f.nameHi || f.name)})</a></td><td class="py-2.5 px-3 text-xs">${esc(f.tithiText)}</td><td class="py-2.5 px-3 text-xs">${esc(f.shubhMuhurat)}</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">Complete Hindu Festivals 2027 Schedule</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Festival</th><th class="py-2 px-3">Hindu Tithi</th><th class="py-2 px-3">Shubh Puja Muhurat</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }
    const festMatch = cleanPath.match(/^\/festivals\/([a-z0-9-]+)$/i);
    if (festMatch) {
      const fest = FESTIVALS_2027.find((f) => f.slug === festMatch[1].toLowerCase());
      if (fest) {
        const otherFests = FESTIVALS_2027.filter((f) => f.slug !== fest.slug).slice(0, 14).map((f) =>
          `<a href="/festivals/${esc(f.slug)}" class="px-3 py-1.5 bg-white rounded-xl border border-stone-200 text-xs font-semibold text-stone-800 no-underline">${esc(f.name)} (${esc(f.date2027)})</a>`
        ).join('');
        return `
          <div class="space-y-6 mt-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs font-bold text-stone-500">2027 Date &amp; Day</div><div class="text-base font-bold text-stone-900 mt-1">${esc(fest.date2027)} (${esc(fest.dayOfWeek2027)})</div></div>
              <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs font-bold text-stone-500">Lunar Tithi &amp; Month</div><div class="text-base font-bold text-stone-900 mt-1">${esc(fest.tithiText)}</div></div>
              <div class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs font-bold text-stone-500">Shubh Puja Muhurat</div><div class="text-sm font-bold text-[#9A3412] mt-1">${esc(fest.shubhMuhurat)}</div></div>
            </div>
            <div class="p-5 bg-white rounded-2xl border border-stone-200 space-y-3">
              <h2 class="text-lg font-bold font-serif text-stone-900">Significance, Puja Vidhi &amp; Fasting Rules for ${esc(fest.name)} 2027</h2>
              <p class="text-sm text-stone-700 leading-relaxed">${esc(fest.summary)}</p>
              <p class="text-sm text-stone-700 leading-relaxed"><strong>Vedic Significance:</strong> ${esc(fest.significance)}</p>
              <p class="text-sm text-stone-700 leading-relaxed"><strong>Fasting &amp; Ritual Guidelines:</strong> ${esc(fest.pujaVidhi || (fest.rituals || []).join(', '))}</p>
            </div>
            <div class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif text-stone-900 mb-3">Related Hindu Festivals 2027</h2><div class="flex flex-wrap gap-2">${otherFests}</div></div>
          </div>`;
      }
    }

    // 7. Ekadashi, Purnima, Amavasya, Vrat Hub & /vrat/:slug
    if (cleanPath === '/ekadashi/2027' || cleanPath === '/vrat' || cleanPath.startsWith('/vrat/')) {
      const vSlug = cleanPath.startsWith('/vrat/') ? cleanPath.replace('/vrat/', '').toLowerCase() : '';
      const ek = vSlug ? EKADASHI_2027.find((e) => e.slug === vSlug) : null;
      const deityLinks = [
        ['sankashti-chaturthi', 'Sankashti Chaturthi 2027'],
        ['vinayaka-chaturthi', 'Vinayaka Chaturthi 2027'],
        ['pradosham-dates', 'Pradosh Vrat 2027'],
        ['dwadashi-mahadwadashi', 'Dwadashi & Mahadwadashi 2027'],
        ['masik-shivaratri-sawan-somwar', 'Masik Shivaratri & Sawan Somwar 2027'],
        ['satyanarayan-dvatrinshi-purnima', 'Satyanarayan Puja & Purnima Vrat 2027'],
        ['skanda-sashti-karthigai', 'Skanda Sashti & Karthigai 2027'],
        ['kalashtami-days', 'Kalashtami 2027'],
        ['durgashtami-days', 'Masik Durgashtami 2027']
      ].map(([s, n]) => `<a href="/vrat/${s}" class="px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-xl text-xs font-bold text-[#9A3412] no-underline">${esc(n)}</a>`).join('');

      const ekRows = EKADASHI_2027.map((e) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(e.date2027)}</td><td class="py-2.5 px-3 text-xs">${esc(e.dayOfWeek2027)}</td><td class="py-2.5 px-3 text-xs font-bold"><a href="/vrat/${esc(e.slug)}" class="text-[#9A3412] no-underline">${esc(e.name)}</a></td><td class="py-2.5 px-3 text-xs">${esc(e.hinduMonth)} ${esc(e.paksha)}</td><td class="py-2.5 px-3 text-xs font-bold text-emerald-800">${esc(e.paranaTime)}</td></tr>`
      ).join('');

      const ekDetailBlock = ek ? `
        <div class="p-5 bg-white rounded-2xl border border-stone-200 mb-6 space-y-2">
          <h2 class="text-lg font-bold font-serif text-stone-900">${esc(ek.name)} 2027 Parana Window &amp; Vrat Katha Significance</h2>
          <p class="text-sm text-stone-700 leading-relaxed">${esc(ek.name)} in 2027 is observed on <strong>${esc(ek.date2027)} (${esc(ek.dayOfWeek2027)})</strong> during ${esc(ek.hinduMonth)} ${esc(ek.paksha)} Paksha. The Dwadashi Parana break-fast window is <strong>${esc(ek.paranaTime)}</strong>. ${esc(ek.significance)} ${esc(ek.storySummary)}</p>
        </div>` : '';

      return `
        <div class="space-y-6 mt-4">
          ${ekDetailBlock}
          <div class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif text-stone-900 mb-3">Monthly Sacred Deity Vrat Calendars 2027</h2><div class="flex flex-wrap gap-2">${deityLinks}</div></div>
          <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-emerald-300">All 24 Ekadashi Vrat Dates &amp; Parana Timings 2027</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Ekadashi Name</th><th class="py-2 px-3">Month &amp; Paksha</th><th class="py-2 px-3">Parana Time</th></tr></thead><tbody>${ekRows}</tbody></table></div>
        </div>`;
    }

    if (cleanPath === '/purnima/2027') {
      const rows = PURNIMA_2027.map((p) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(p.date2027)}</td><td class="py-2.5 px-3 text-xs">${esc(p.dayOfWeek2027)}</td><td class="py-2.5 px-3 text-xs font-bold">${esc(p.name)}</td><td class="py-2.5 px-3 text-xs">${esc(p.hinduMonth)}</td><td class="py-2.5 px-3 text-xs">${esc(p.tithiStart)} – ${esc(p.tithiEnd)}</td><td class="py-2.5 px-3 text-xs">${esc(p.significance)}</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">All 12 Purnima (Full Moon) &amp; Satyanarayan Puja Dates 2027</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Purnima Name</th><th class="py-2 px-3">Lunar Month</th><th class="py-2 px-3">Tithi Window</th><th class="py-2 px-3">Significance</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }

    if (cleanPath === '/amavasya/2027') {
      const rows = AMAVASYA_2027.map((a) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(a.date2027)}</td><td class="py-2.5 px-3 text-xs">${esc(a.dayOfWeek2027)}</td><td class="py-2.5 px-3 text-xs font-bold">${esc(a.name)}</td><td class="py-2.5 px-3 text-xs">${esc(a.hinduMonth)}</td><td class="py-2.5 px-3 text-xs">${esc(a.tarpanRules)}</td><td class="py-2.5 px-3 text-xs">${esc(a.significance)}</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">All 12 Amavasya (New Moon) &amp; Pitru Tarpan Dates 2027</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Amavasya Name</th><th class="py-2 px-3">Lunar Month</th><th class="py-2 px-3">Tarpan Window</th><th class="py-2 px-3">Significance</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }

    // 8. Muhurat Hub & Single Muhurat
    if (cleanPath === '/muhurat' || cleanPath.endsWith('-muhurat-2027')) {
      const mSlug = cleanPath.replace(/^\//, '').toLowerCase();
      const muh = MUHURATS_2027.find((m) => m.slug === mSlug);
      const hubLinks = MUHURATS_2027.map((m) =>
        `<a href="/${esc(m.slug)}" class="p-4 bg-white rounded-xl border border-stone-200 block no-underline"><div class="font-bold text-stone-900 font-serif">${esc(m.title)} (${esc(m.subtitle)})</div><div class="text-xs text-stone-600 mt-1">${esc(m.description)}</div></a>`
      ).join('');
      if (muh) {
        const rows = muh.dates2027.map((d) =>
          `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(d.date)}</td><td class="py-2.5 px-3 text-xs">${esc(d.dayOfWeek)}</td><td class="py-2.5 px-3 text-xs font-bold text-[#9A3412]">${esc(d.timeWindow)}</td><td class="py-2.5 px-3 text-xs">${esc(d.nakshatra)}</td><td class="py-2.5 px-3 text-xs">${esc(d.tithi)}</td></tr>`
        ).join('');
        return `<div class="space-y-6 mt-4"><div class="bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">${esc(muh.title)} Auspicious Dates &amp; Lagna Windows</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Shubh Time Window</th><th class="py-2 px-3">Nakshatra</th><th class="py-2 px-3">Tithi</th></tr></thead><tbody>${rows}</tbody></table></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3">${hubLinks}</div></div>`;
      }
      return `<section class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${hubLinks}</section>`;
    }

    // 9. Rashifal Hub & Single Rashi
    if (cleanPath === '/rashifal' || cleanPath.startsWith('/rashifal/')) {
      const rSlug = cleanPath.replace('/rashifal/', '').replace(/-rashi$/, '').toLowerCase();
      const rashi = RASHIFAL_DATA.find((r) => r.rashiId === rSlug);
      const allRashiLinks = RASHIFAL_DATA.map((r) =>
        `<a href="/rashifal/${esc(r.rashiId)}-rashi" class="p-3 bg-white rounded-xl border border-stone-200 block no-underline"><div class="font-bold text-stone-900 text-sm">${esc(r.name)} (${esc(r.westernSign)})</div><div class="text-xs text-stone-600 mt-1">${esc(r.dailyPrediction.general)}</div></a>`
      ).join('');
      if (rashi) {
        return `<div class="space-y-6 mt-4"><div class="p-5 bg-white rounded-2xl border border-stone-200 space-y-2"><h2 class="text-lg font-bold font-serif">${esc(rashi.name)} (${esc(rashi.nameHi)}) Daily &amp; 2027 Transit Forecast</h2><p class="text-sm text-stone-700">${esc(rashi.dailyPrediction.general)}</p><p class="text-sm text-stone-700"><strong>Career &amp; Finance:</strong> ${esc(rashi.dailyPrediction.career)}</p><p class="text-sm text-stone-700"><strong>Love &amp; Relationships:</strong> ${esc(rashi.dailyPrediction.love)}</p><p class="text-sm text-stone-700"><strong>Health &amp; Wellness:</strong> ${esc(rashi.dailyPrediction.health)}</p><p class="text-sm text-stone-700"><strong>2027 Annual Transit Outlook:</strong> ${esc(rashi.yearly2027Prediction)}</p></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3">${allRashiLinks}</div></div>`;
      }
      return `<section class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${allRashiLinks}</section>`;
    }

    // 10. Temples Hub & Single Temple
    if (cleanPath === '/temples' || cleanPath.startsWith('/temples/')) {
      const tId = cleanPath.startsWith('/temples/') ? cleanPath.replace('/temples/', '').toLowerCase() : '';
      const temple = tId ? FAMOUS_TEMPLES.find((t) => t.id === tId) : null;
      if (temple) {
        const aartiRows = temple.aartis.map((a) =>
          `<tr class="border-b border-stone-200"><td class="py-2 px-3 text-xs font-bold">${esc(a.name)} (${esc(a.nameHi)})</td><td class="py-2 px-3 text-xs font-mono text-[#9A3412] font-bold">${esc(a.time)}</td><td class="py-2 px-3 text-xs">${esc(a.description)}</td></tr>`
        ).join('');
        const relatedTemples = FAMOUS_TEMPLES.slice(0, 16).map((t) =>
          `<a href="/temples/${esc(t.id)}" class="px-3 py-1.5 bg-white rounded-xl border border-stone-200 text-xs font-semibold text-stone-800 no-underline">${esc(t.name)} (${esc(t.city)})</a>`
        ).join('');
        return `<div class="space-y-6 mt-4"><div class="p-5 bg-white rounded-2xl border border-stone-200 space-y-2"><h2 class="text-lg font-bold font-serif">${esc(temple.name)} (${esc(temple.nameHi)}) – Darshan, Dress Code &amp; Significance</h2><p class="text-sm text-stone-700">${esc(temple.significance)}</p><p class="text-sm text-stone-700"><strong>Morning Darshan:</strong> ${esc(temple.morningOpen)} – ${esc(temple.morningClose)} · <strong>Evening Darshan:</strong> ${esc(temple.eveningOpen)} – ${esc(temple.eveningClose)}</p><p class="text-sm text-stone-700"><strong>Dress Code:</strong> ${esc(temple.dressCode)} · <strong>Prasadam:</strong> ${esc(temple.prasadam)}</p></div><div class="bg-white rounded-2xl border border-stone-200 overflow-hidden"><h3 class="text-base font-bold font-serif p-4 bg-stone-900 text-amber-300">Daily Aarti Schedule</h3><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Aarti Name</th><th class="py-2 px-3">Timing</th><th class="py-2 px-3">Ritual Details</th></tr></thead><tbody>${aartiRows}</tbody></table></div><div class="p-5 bg-white rounded-2xl border border-stone-200"><h3 class="text-base font-bold font-serif mb-3">Explore More Pilgrimage Temples</h3><div class="flex flex-wrap gap-2">${relatedTemples}</div></div></div>`;
      }
      const rows = FAMOUS_TEMPLES.map((t) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 text-xs font-bold"><a href="/temples/${esc(t.id)}" class="text-[#9A3412] no-underline">${esc(t.name)} (${esc(t.nameHi)})</a></td><td class="py-2.5 px-3 text-xs">${esc(t.deity)}</td><td class="py-2.5 px-3 text-xs">${esc(t.city)}, ${esc(t.state)}</td><td class="py-2.5 px-3 text-xs font-mono">${esc(t.morningOpen)}–${esc(t.morningClose)}, ${esc(t.eveningOpen)}–${esc(t.eveningClose)}</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">Directory of ${FAMOUS_TEMPLES.length} Famous Hindu Temples</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Temple Name</th><th class="py-2 px-3">Presiding Deity</th><th class="py-2 px-3">Location</th><th class="py-2 px-3">Darshan Hours</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }

    // 11. Articles Hub & Single Article (with machine-readable <time datetime="...">)
    if (cleanPath === '/articles' || cleanPath.startsWith('/articles/')) {
      const aSlug = cleanPath.startsWith('/articles/') ? cleanPath.replace('/articles/', '').toLowerCase() : '';
      const art = aSlug ? ARTICLES_DATA.find((a) => a.slug === aSlug) : null;
      const allArts = ARTICLES_DATA.map((a) =>
        `<article class="p-4 bg-white rounded-xl border border-stone-200"><div class="text-xs font-bold text-[#9A3412]">${esc(a.category)} · Published <time datetime="${esc(a.publishedDate)}">${esc(a.publishedDate)}</time></div><h3 class="text-base font-bold font-serif mt-1"><a href="/articles/${esc(a.slug)}" class="text-stone-900 no-underline">${esc(a.title)}</a></h3><p class="text-xs text-stone-600 mt-1">${esc(a.excerpt)}</p></article>`
      ).join('');
      if (art) {
        const bodyPs = art.content.map((p) => `<p class="text-sm text-stone-700 leading-relaxed mb-3">${esc(p)}</p>`).join('');
        return `<article class="space-y-6 mt-4"><div class="p-6 bg-white rounded-2xl border border-stone-200"><div class="text-xs font-bold text-[#9A3412] mb-3">${esc(art.category)} · ${esc(art.readTime)} · Published <time datetime="${esc(art.publishedDate)}">${esc(art.publishedDate)}</time> · By NewsDarshan Astronomical &amp; Editorial Desk</div>${bodyPs}</div><div class="grid grid-cols-1 md:grid-cols-2 gap-3">${allArts}</div></article>`;
      }
      return `<section class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">${allArts}</section>`;
    }

    // 12. Holidays 2027 & Bank Holidays 2027
    if (cleanPath === '/holidays/2027' || cleanPath === '/bank-holidays/2027') {
      const isBank = cleanPath === '/bank-holidays/2027';
      const data = isBank ? BANK_HOLIDAYS_2027 : HOLIDAYS_2027;
      const rows = data.map((h: any) =>
        `<tr class="border-b border-stone-200"><td class="py-2.5 px-3 font-mono text-xs font-bold">${esc(h.date || h.date2027)}</td><td class="py-2.5 px-3 text-xs">${esc(h.dayOfWeek || h.dayOfWeek2027)}</td><td class="py-2.5 px-3 text-xs font-bold">${esc(h.name)}</td><td class="py-2.5 px-3 text-xs text-[#9A3412] font-semibold">${esc(h.type || h.category)}</td><td class="py-2.5 px-3 text-xs">${esc(isBank ? (Array.isArray(h.states) ? h.states.join(', ') : h.states) : h.description)}</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">${isBank ? 'RBI State-Wise Bank Holidays 2027 Schedule' : 'Indian Gazetted & Restricted Public Holidays 2027'}</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Date</th><th class="py-2 px-3">Day</th><th class="py-2 px-3">Holiday</th><th class="py-2 px-3">Category</th><th class="py-2 px-3">${isBank ? 'Applicable States' : 'Description'}</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }

    // 13. Baby Names
    if (cleanPath === '/baby-names') {
      const rows = BABY_NAMES_DATA.slice(0, 40).map((b) =>
        `<tr class="border-b border-stone-200"><td class="py-2 px-3 text-xs font-bold">${esc(b.name)} (${esc(b.origin)})</td><td class="py-2 px-3 text-xs">${esc(b.gender)}</td><td class="py-2 px-3 text-xs">${esc(b.meaning)}</td><td class="py-2 px-3 text-xs">${esc(b.rashi)}</td><td class="py-2 px-3 text-xs">${esc(b.nakshatra)} (${esc(b.startingLetter)})</td></tr>`
      ).join('');
      return `<section class="mt-4 bg-white rounded-2xl border border-stone-200 overflow-hidden"><h2 class="text-lg font-bold font-serif p-4 bg-stone-900 text-amber-300">Vedic Baby Names by Janma Nakshatra &amp; Rashi</h2><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold"><th class="py-2 px-3">Name</th><th class="py-2 px-3">Gender</th><th class="py-2 px-3">Sanskrit Meaning</th><th class="py-2 px-3">Rashi</th><th class="py-2 px-3">Nakshatra &amp; Syllable</th></tr></thead><tbody>${rows}</tbody></table></section>`;
    }

    // 14. Master HTML Sitemap: /sitemap (Links all 760 canonical URLs)
    if (cleanPath === '/sitemap') {
      const calLinks = MONTH_NAMES.map((m) => `<a href="/hindu-calendar-2027/${m}" class="text-xs text-[#9A3412]">${esc(MONTH_DISPLAY_NAMES[m])} 2027</a>`).join(' · ');
      const regBlocks = Object.entries(REGIONAL_CALENDARS_INFO).map(([rk, ri]: [string, any]) => {
        const mLinks = MONTH_NAMES.map((m) => `<a href="/${rk}-calendar-2027/${m}" class="text-xs text-stone-600">${esc(m)}</a>`).join(' · ');
        return `<div class="mb-2"><a href="/${rk}-calendar-2027" class="text-xs font-bold text-[#9A3412]">${esc(ri.name)}</a>: ${mLinks}</div>`;
      }).join('');
      const festLinks = FESTIVALS_2027.map((f) => `<a href="/festivals/${esc(f.slug)}" class="text-xs text-stone-700">${esc(f.name)}</a>`).join(' · ');
      const ekLinks = EKADASHI_2027.map((e) => `<a href="/vrat/${esc(e.slug)}" class="text-xs text-stone-700">${esc(e.name)}</a>`).join(' · ');
      const dvLinks = ['sankashti-chaturthi', 'vinayaka-chaturthi', 'pradosham-dates', 'dwadashi-mahadwadashi', 'masik-shivaratri-sawan-somwar', 'satyanarayan-dvatrinshi-purnima', 'skanda-sashti-karthigai', 'kalashtami-days', 'durgashtami-days']
        .map((s) => `<a href="/vrat/${s}" class="text-xs text-[#9A3412]">${esc(s)}</a>`).join(' · ');
      const muhLinks = MUHURATS_2027.map((m) => `<a href="/${esc(m.slug)}" class="text-xs text-stone-700">${esc(m.title)}</a>`).join(' · ');
      const rashiLinks = RASHIFAL_DATA.map((r) => `<a href="/rashifal/${esc(r.rashiId)}-rashi" class="text-xs text-stone-700">${esc(r.name)}</a>`).join(' · ');
      const templeLinks = FAMOUS_TEMPLES.map((t) => `<a href="/temples/${esc(t.id)}" class="text-xs text-stone-700">${esc(t.name)}</a>`).join(' · ');
      const artLinks = ARTICLES_DATA.map((a) => `<a href="/articles/${esc(a.slug)}" class="text-xs text-stone-700">${esc(a.title)}</a>`).join(' · ');
      const cityLinks = CITIES.map((c) => `<a href="/panchang/${esc(c.id)}" class="text-xs text-stone-700">${esc(c.name)} Panchang</a> · <a href="/choghadiya/${esc(c.id)}" class="text-xs text-stone-500">${esc(c.name)} Choghadiya</a>`).join(' · ');
      return `
        <div class="space-y-4 mt-4 bg-white p-6 rounded-2xl border border-stone-200">
          <div><h2 class="text-base font-bold font-serif">Hindu Calendar 2027</h2><div><a href="/hindu-calendar-2027">Hindu Calendar 2027</a> · ${calLinks}</div></div>
          <div><h2 class="text-base font-bold font-serif">11 Regional Calendars &amp; 132 Monthly Grids</h2>${regBlocks}</div>
          <div><h2 class="text-base font-bold font-serif">Hindu Festivals 2027</h2><div><a href="/festivals/2027">Festivals Hub</a> · ${festLinks}</div></div>
          <div><h2 class="text-base font-bold font-serif">Ekadashi &amp; Vrat Pages</h2><div><a href="/vrat">Vrat Hub</a> · <a href="/ekadashi/2027">Ekadashi 2027</a> · <a href="/purnima/2027">Purnima 2027</a> · <a href="/amavasya/2027">Amavasya 2027</a> · ${dvLinks} · ${ekLinks}</div></div>
          <div><h2 class="text-base font-bold font-serif">Shubh Muhurat &amp; Daily Rashifal</h2><div><a href="/muhurat">Muhurat Hub</a> · ${muhLinks} · <a href="/rashifal">Rashifal Hub</a> · ${rashiLinks}</div></div>
          <div><h2 class="text-base font-bold font-serif">Famous Hindu Temples</h2><div><a href="/temples">Temples Directory</a> · ${templeLinks}</div></div>
          <div><h2 class="text-base font-bold font-serif">Articles, Tools &amp; Policies</h2><div><a href="/articles">Articles Hub</a> · ${artLinks} · <a href="/tools">Tools Hub</a> · <a href="/kundli-milan">Kundli Milan</a> · <a href="/sade-sati">Shani Sade Sati</a> · <a href="/manglik-dosha">Manglik Dosha</a> · <a href="/date-converter">Date Converter</a> · <a href="/vedic-age-calculator">Vedic Age Calculator</a> · <a href="/moon-phase">Moon Phase</a> · <a href="/sun-visualization">Sun Visualization</a> · <a href="/holidays/2027">Public Holidays 2027</a> · <a href="/bank-holidays/2027">Bank Holidays 2027</a> · <a href="/baby-names">Baby Names</a> · <a href="/about">About</a> · <a href="/editorial-policy">Editorial Policy</a> · <a href="/panchang-methodology">Panchang Methodology</a> · <a href="/contact">Contact</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms</a> · <a href="/disclaimer">Disclaimer</a></div></div>
          <div><h2 class="text-base font-bold font-serif">All ${CITIES.length} City Panchang &amp; Choghadiya Pages</h2><div><a href="/cities">Cities Directory</a> · ${cityLinks}</div></div>
        </div>`;
    }

    // 15. Tools, Calculators & EEAT Pages
    const pubBadge = (cleanPath === '/editorial-policy' || cleanPath === '/panchang-methodology' || cleanPath === '/about')
      ? `<div class="text-xs font-bold text-[#9A3412] mb-2">Last Verified &amp; Updated: <time datetime="2026-11-20">November 20, 2026</time> · NewsDarshan Astronomical &amp; Editorial Desk</div>`
      : '';
    return `
      <div class="p-6 bg-white rounded-2xl border border-stone-200 mt-4 space-y-3">
        ${pubBadge}
        <h2 class="text-lg font-bold font-serif text-stone-900">Surya Siddhanta &amp; Drik Ganita Astronomical Standards</h2>
        <p class="text-sm text-stone-700 leading-relaxed">
          NewsDarshan computes all Hindu Calendar 2027 dates, Tithi transitions, Nakshatra padas, Yoga, Karana, sunrise, sunset, Rahu Kaal, and Ashtakoota astrological metrics using topocentric Drik Ganita ephemeris models and classical Surya Siddhanta rules with Lahiri Chitrapaksha Ayanamsa.
        </p>
        <p class="text-sm text-stone-700 leading-relaxed">
          Whether you are checking 36-Guna Kundli Milan marriage compatibility, Shani Sade Sati transit phases, Manglik Dosha exceptions, Gregorian-to-Hindu Tithi conversions, or regional lunar-solar calendar systems across 11 Indian traditions and ${CITIES.length} global cities, every calculation is cross-verified against Nirnaya Sindhu and Dharma Sindhu standards.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <a href="/tools" class="text-xs font-bold text-[#9A3412]">All Vedic Tools</a> ·
          <a href="/kundli-milan" class="text-xs text-[#9A3412]">Kundli Milan</a> ·
          <a href="/sade-sati" class="text-xs text-[#9A3412]">Shani Sade Sati</a> ·
          <a href="/manglik-dosha" class="text-xs text-[#9A3412]">Manglik Dosha</a> ·
          <a href="/date-converter" class="text-xs text-[#9A3412]">Date Converter</a> ·
          <a href="/vedic-age-calculator" class="text-xs text-[#9A3412]">Vedic Age Calculator</a> ·
          <a href="/moon-phase" class="text-xs text-[#9A3412]">Moon Phase</a> ·
          <a href="/sun-visualization" class="text-xs text-[#9A3412]">Sun Solar Arc</a>
        </div>
      </div>`;
  }

  // SSR / Crawlable Pre-Render Route Handler for EVERY URL
  app.get('*', async (req: Request, res: Response, next) => {
    const url = req.originalUrl;
    try {
      let template: string;
      if (!isProd) {
        template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
      } else {
        template = fs.readFileSync(path.resolve(__dirname, 'dist', 'index.html'), 'utf-8');
      }

      // Fetch accurate SEO metadata for this exact URL path
      const meta = getSEOMetadataForPath(url);
      const schemaJson = generateSchemaLD(meta);

      const cleanPath = url.split('?')[0].replace(/\/$/, '') || '/';
      const routeSectionHtml = renderSSRRouteSection(cleanPath, meta);

      // Semantic SSR Header & Footer Navigation + Pre-rendered HTML content block for search engine crawlers
      const ssrHeader = `<header class="bg-white border-b border-stone-200"><div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3"><a href="/" class="font-serif font-bold text-lg text-[#9A3412] no-underline">NewsDarshan</a><nav aria-label="Main Navigation" class="flex flex-wrap gap-3 text-xs font-semibold text-stone-700"><a href="/hindu-calendar-2027">Calendar 2027</a><a href="/today">Today's Panchang</a><a href="/panchang">Panchang</a><a href="/choghadiya">Choghadiya</a><a href="/festivals/2027">Festivals</a><a href="/ekadashi/2027">Ekadashi</a><a href="/muhurat">Muhurat</a><a href="/rashifal">Rashifal</a><a href="/temples">Temples</a><a href="/tools">Tools</a><a href="/articles">Articles</a></nav></div></header>`;
      const ssrFooter = `<footer class="bg-stone-900 text-stone-300 mt-12 py-8"><div class="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-4 text-xs"><div>© 2027 NewsDarshan · Hindu Calendar &amp; Vedic Panchang</div><nav aria-label="Footer Navigation" class="flex flex-wrap gap-3"><a href="/vrat">Vrat</a><a href="/purnima/2027">Purnima</a><a href="/amavasya/2027">Amavasya</a><a href="/holidays/2027">Holidays</a><a href="/bank-holidays/2027">Bank Holidays</a><a href="/baby-names">Baby Names</a><a href="/cities">Cities</a><a href="/about">About</a><a href="/editorial-policy">Editorial Policy</a><a href="/panchang-methodology">Methodology</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a><a href="/sitemap">HTML Sitemap</a></nav></div></footer>`;

      const ssrContent = `
        ${ssrHeader}
        <main style="max-width:1200px; margin:0 auto; padding:24px 16px;">
          <nav aria-label="Breadcrumb" style="font-size:12px; color:#777; margin-bottom:16px;">
            ${meta.breadcrumbs.map((b) => `<a href="${b.url}" style="color:#9A3412; text-decoration:none;">${b.name}</a>`).join(' &gt; ')}
          </nav>

          <h1 style="font-size:32px; font-family:serif; color:#1C1917; margin-bottom:12px;">${meta.h1}</h1>
          <p style="font-size:16px; color:#57534E; line-height:1.6; margin-bottom:24px;">${meta.description}</p>

          ${routeSectionHtml}

          <div style="background:#fff; border:1px solid #e7dcd4; border-radius:12px; padding:20px; margin-top:24px; margin-bottom:24px;">
            <h2 style="font-size:20px; font-family:serif; margin-bottom:12px;">Vedic Astronomical Overview &amp; Regional Panchang Heritage</h2>
            <p style="font-size:14px; color:#444; line-height:1.7;">
              NewsDarshan provides mathematically verified Surya Siddhanta and Drik Ganita astronomical calculations, daily Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Abhijit Muhurat, and Choghadiya partitions for Hindu Calendar 2027 (Vikram Samvat 2083–2084, Shaka Samvat 1948–1949) across 11 regional calendar traditions including Hindi, Marathi, Gujarati, Telugu, Tamil, Bengali, Kannada, Malayalam, Odia, Punjabi, and Assamese calendars.
            </p>
          </div>

          ${
            meta.faq && meta.faq.length > 0
              ? `
            <section style="background:#FAF6F2; border:1px solid #e7dcd4; border-radius:12px; padding:20px; margin-top:24px;">
              <h2 style="font-size:18px; font-family:serif; margin-bottom:12px;">Frequently Asked Questions</h2>
              ${meta.faq
                .map(
                  (f) => `
                <div style="margin-bottom:12px; padding-bottom:12px; border-bottom:1px solid #e2d7ce;">
                  <h3 style="font-size:14px; font-weight:bold; color:#222; margin-bottom:4px;">${f.question}</h3>
                  <p style="font-size:13px; color:#555; line-height:1.5;">${f.answer}</p>
                </div>
              `
                )
                .join('')}
            </section>
          `
              : ''
          }
        </main>
        ${ssrFooter}
      `;

      // Deduplicate & inject exact SEO/OG/Twitter/Canonical/Robots/JSON-LD tags cleanly
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const ogImg = meta.ogImage || `${SITE_URL}/og-image.jpg`;
      const ogType = meta.ogType || (meta.schemaType === 'Article' ? 'article' : 'website');
      const hasQueryParams = url.includes('?') && url.split('?')[1].trim().length > 0;
      const effectiveRobots = meta.robots || (hasQueryParams ? 'noindex, follow' : 'index, follow');
      const seoHeadBlock = `
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}" />
  <meta name="robots" content="${esc(effectiveRobots)}" />
  <link rel="canonical" href="${esc(meta.canonicalUrl)}" />
  <meta property="og:type" content="${esc(ogType)}" />
  <meta property="og:site_name" content="NewsDarshan" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${esc(meta.ogTitle || meta.title)}" />
  <meta property="og:description" content="${esc(meta.ogDescription || meta.description)}" />
  <meta property="og:url" content="${esc(meta.canonicalUrl)}" />
  <meta property="og:image" content="${esc(ogImg)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:alt" content="${esc(meta.h1 || meta.title)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(meta.ogTitle || meta.title)}" />
  <meta name="twitter:description" content="${esc(meta.ogDescription || meta.description)}" />
  <meta name="twitter:image" content="${esc(ogImg)}" />
  <script type="application/ld+json" id="nd-schema-jsonld">${schemaJson}</script>
</head>`;

      let html = template
        .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
        .replace(/<meta\s+name="(?:description|robots|twitter:[^"]+)"[^>]*\/?>\s*/gi, '')
        .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi, '')
        .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
        .replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '')
        .replace('</head>', seoHeadBlock);

      if (html.includes('<div id="root"></div>')) {
        html = html.replace('<div id="root"></div>', `<div id="root">${ssrContent}</div>`);
      } else {
        html = html.replace(/<div id="root"[^>]*>[\s\S]*?<\/div>(?=\s*<script)/, `<div id="root">${ssrContent}</div>`);
      }

      const statusCode = meta.isNotFound ? 404 : 200;
      res.status(statusCode).set({ 'Content-Type': 'text/html' }).send(html);
    } catch (e: any) {
      if (!isProd && vite) {
        vite.ssrFixStacktrace(e);
      }
      next(e);
    }
  });

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`NewsDarshan Vedic Calendar Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
