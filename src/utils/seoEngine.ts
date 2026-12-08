import { SEOMetadata, CityInfo } from '../types';
import {
  FESTIVALS_2027,
  EKADASHI_2027,
  MUHURATS_2027,
  RASHIFAL_DATA,
  ARTICLES_DATA
} from '../data/calendarData';
import { REGIONAL_CALENDARS_INFO } from '../data/localization';
import { FAMOUS_TEMPLES } from '../data/templesData';
import { CITIES } from '../data/panchangEngine';
import { getSEORuleForPath } from './seoControlStore';

export const SITE_URL = 'https://www.newsdarshan.in';
export const SITE_NAME = 'NewsDarshan';

export const MONTH_NAMES = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december'
];

export const MONTH_DISPLAY_NAMES: Record<string, string> = {
  january: 'January',
  february: 'February',
  march: 'March',
  april: 'April',
  may: 'May',
  june: 'June',
  july: 'July',
  august: 'August',
  september: 'September',
  october: 'October',
  november: 'November',
  december: 'December'
};

export function normalizeCanonicalUrl(rawUrl: string): string {
  if (!rawUrl) return `${SITE_URL}/`;
  let url = rawUrl.trim();
  if (!url.startsWith('http')) {
    url = `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
  }
  url = url.replace(/^http:\/\//i, 'https://');
  url = url.replace(/^https:\/\/newsdarshan\.in/i, SITE_URL);
  if (url === SITE_URL || url === `${SITE_URL}/`) {
    return `${SITE_URL}/`;
  }
  return url.replace(/\/+$/, '');
}

export function normalizeBreadcrumbPath(path: string): string {
  if (!path || path === '/') return '/';
  if (path.startsWith('http')) return normalizeCanonicalUrl(path);
  return path.replace(/\/+$/, '') || '/';
}

export function sanitizeSEOTitle(title: string): string {
  if (!title) return 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan';
  title = title.trim();
  if (title.length <= 58) return title;

  // Strip trailing brand suffix first if it fits cleanly
  const pipeParts = title.split('|');
  if (pipeParts.length > 1) {
    const candidate = pipeParts[0].trim();
    if (candidate.length <= 58 && candidate.length >= 22) return candidate;
  }

  // Trim at word boundary cleanly without trailing punctuation artifacts
  const cut = title.slice(0, 56);
  const spaceIdx = cut.lastIndexOf(' ');
  const trimmed = (spaceIdx > 28 ? cut.slice(0, spaceIdx) : cut).replace(/[\s–—\-:,|]+$/, '').trim();
  return trimmed;
}

export function sanitizeSEODescription(desc: string): string {
  if (!desc) {
    return 'Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, and Shubh Muhurat.';
  }
  desc = desc.replace(/\s+/g, ' ').trim();
  if (desc.length <= 156 && desc.length >= 70) return desc;
  if (desc.length > 156) {
    const cut = desc.slice(0, 154);
    const spaceIdx = cut.lastIndexOf(' ');
    const base = (spaceIdx > 110 ? cut.slice(0, spaceIdx) : cut).replace(/[\s,;:–—\-]+$/, '').trim();
    return base.endsWith('.') ? base : `${base}.`;
  }
  return desc;
}

export function finalizeSEOMeta(meta: SEOMetadata): SEOMetadata {
  const canonical = normalizeCanonicalUrl(meta.canonicalUrl || `${SITE_URL}/`);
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
    ogType: meta.ogType || (meta.schemaType === 'Article' ? 'article' : 'website'),
    canonicalUrl: canonical,
    ogImage: meta.ogImage || `${SITE_URL}/og-image.jpg`,
    breadcrumbs: (meta.breadcrumbs || []).map((b) => ({
      name: b.name,
      url: normalizeBreadcrumbPath(b.url)
    }))
  };
}

export function getCitySEOMetadata(
  city: CityInfo,
  subType: 'panchang' | 'today' | 'choghadiya' | 'calendar' = 'panchang',
  month?: string,
  year: string = '2027'
): SEOMetadata {
  const cityName = city.name;
  const shortCity = cityName.split(',')[0].trim();
  const state = city.state;
  const country = city.country;
  const latStr = `${Math.abs(city.latitude).toFixed(2)}° ${city.latitude >= 0 ? 'N' : 'S'}`;
  const lngStr = `${Math.abs(city.longitude).toFixed(2)}° ${city.longitude >= 0 ? 'E' : 'W'}`;

  if (subType === 'choghadiya') {
    return {
      title: `${shortCity} Choghadiya Today – Day & Night Muhurat`,
      description: `Check Day and Night Choghadiya timings for ${cityName}, ${country} (${city.timezone}): Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg periods.`,
      h1: `${cityName} Choghadiya Today (चौघड़िया)`,
      canonicalUrl: `${SITE_URL}/choghadiya/${city.id}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Choghadiya', url: '/choghadiya' },
        { name: `${shortCity} Choghadiya`, url: `/choghadiya/${city.id}` }
      ],
      schemaType: 'Place',
      faq: [
        {
          question: `How are Choghadiya timings calculated for ${shortCity}?`,
          answer: `Choghadiya in ${shortCity} divides local daytime (sunrise to sunset) and nighttime into 8 equal periods based on ${shortCity}'s coordinates (${latStr}, ${lngStr}).`
        },
        {
          question: `Which Choghadiya periods are auspicious in ${shortCity}?`,
          answer: `Amrit, Shubh, and Labh are considered the most auspicious Choghadiya windows in ${shortCity} for starting ventures, travel, and ceremonies.`
        }
      ]
    };
  }

  if (subType === 'calendar' && month) {
    const mKey = month.toLowerCase();
    const mDisplay = MONTH_DISPLAY_NAMES[mKey] || month.charAt(0).toUpperCase() + month.slice(1);
    return {
      title: `${mDisplay} ${year} Hindu Calendar – ${shortCity}`,
      description: `Hindu Calendar for ${mDisplay} ${year} in ${cityName}, ${country}. Daily Tithi, Nakshatra, Ekadashi, festivals, and Rahu Kaal in ${city.timezone}.`,
      h1: `Hindu Calendar ${mDisplay} ${year} – ${cityName}`,
      canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${city.id}/${mKey}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: `Hindu Calendar ${year}`, url: `/hindu-calendar-${year}` },
        { name: shortCity, url: `/hindu-calendar-${year}/${city.id}` },
        { name: `${mDisplay} ${year}`, url: `/hindu-calendar-${year}/${city.id}/${mKey}` }
      ],
      schemaType: 'Place',
      faq: [
        {
          question: `How are ${mDisplay} ${year} dates calculated for ${shortCity}?`,
          answer: `Daily Tithi, Ekadashi, Purnima, and sunrise timings for ${shortCity} use local coordinates (${latStr}, ${lngStr}) in ${city.timezone}.`
        }
      ]
    };
  }

  if (subType === 'calendar') {
    return {
      title: `Hindu Calendar ${year} ${shortCity} – Festivals & Tithi`,
      description: `Complete 12-month Hindu Calendar ${year} for ${cityName}, ${country}. View Tithi, Ekadashi, Purnima, Diwali, Holi, and Muhurats in ${city.timezone}.`,
      h1: `Hindu Calendar ${year} – ${cityName}`,
      canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${city.id}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: `Hindu Calendar ${year}`, url: `/hindu-calendar-${year}` },
        { name: shortCity, url: `/hindu-calendar-${year}/${city.id}` }
      ],
      schemaType: 'Place',
      faq: [
        {
          question: `How does the ${year} Hindu Calendar adjust for ${shortCity}?`,
          answer: `The ${year} Hindu Calendar for ${shortCity} computes Vikram Samvat 2083-2084 tithis and sunrise timings specifically in ${city.timezone}.`
        }
      ]
    };
  }

  return {
    title: `${shortCity} Panchang Today & Calendar 2027`,
    description: `Daily Vedic Panchang and Hindu Calendar 2027 for ${cityName}, ${state}, ${country}. Tithi, Nakshatra, Rahu Kaal, and sunrise in ${city.timezone}.`,
    h1: `${cityName} Panchang & Hindu Calendar 2027`,
    canonicalUrl: `${SITE_URL}/panchang/${city.id}`,
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Panchang', url: '/panchang' },
      { name: `${shortCity} Panchang`, url: `/panchang/${city.id}` }
    ],
    schemaType: 'Place',
    faq: [
      {
        question: `What is today's Sunrise and Tithi in ${shortCity}?`,
        answer: `Today's Tithi, Nakshatra, Sunrise, Sunset, and Moonrise for ${cityName} (${country}) are calculated for coordinates (${latStr}, ${lngStr}) in ${city.timezone}.`
      },
      {
        question: `When is Rahu Kaal in ${shortCity} today?`,
        answer: `Rahu Kaal and Abhijit Muhurat in ${shortCity} are computed daily from exact local sunrise and sunset durations.`
      }
    ]
  };
}

export function getSEOMetadataForPath(pathname: string, activeCity?: CityInfo): SEOMetadata {
  const baseMeta = computeDefaultSEOMetadataForPath(pathname, activeCity);
  const cleanPath = pathname.split('?')[0].replace(/\/+$/, '') || '/';
  const customOverride = getSEORuleForPath(cleanPath);

  const rawMeta = !customOverride
    ? baseMeta
    : {
        ...baseMeta,
        title: customOverride.title || baseMeta.title,
        description: customOverride.description || baseMeta.description,
        canonicalUrl: customOverride.canonicalUrl || baseMeta.canonicalUrl,
        h1: customOverride.h1 || baseMeta.h1,
        ogTitle: customOverride.ogTitle || customOverride.title || baseMeta.ogTitle,
        ogDescription: customOverride.ogDescription || customOverride.description || baseMeta.ogDescription,
        robots: customOverride.robots || baseMeta.robots || 'index, follow'
      };

  return finalizeSEOMeta(rawMeta);
}

function computeDefaultSEOMetadataForPath(pathname: string, activeCity?: CityInfo): SEOMetadata {
  const cleanPath = pathname.split('?')[0].replace(/\/+$/, '') || '/';

  // 0. City Directory Page
  if (cleanPath === '/cities' || cleanPath === '/city-directory') {
    return {
      title: 'Global Hindu Panchang Cities Directory 2027',
      description: 'Browse Hindu Calendar 2027, Daily Panchang, Choghadiya, and local sunrise timings for 100+ cities across India, USA, UK, Canada, UAE, and Australia.',
      h1: 'Global Hindu Diaspora & City Panchang Directory',
      canonicalUrl: `${SITE_URL}/cities`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Cities Directory', url: '/cities' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 0b. HTML Sitemap Page
  if (cleanPath === '/sitemap') {
    return {
      title: 'Complete HTML Sitemap – NewsDarshan Directory',
      description: 'Explore every section of NewsDarshan: 2027 monthly calendars, 11 regional calendars, festivals, vrats, muhurats, temples, tools, and 100+ cities.',
      h1: 'NewsDarshan Complete HTML Sitemap',
      canonicalUrl: `${SITE_URL}/sitemap`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'HTML Sitemap', url: '/sitemap' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 0c. Date-Specific Panchang Routes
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
        { name: 'Home', url: '/' },
        { name: `Hindu Calendar ${year}`, url: `/hindu-calendar-${year}` },
        { name: `${monthDisplay} ${year}`, url: `/hindu-calendar-${year}/${monthKey}` },
        { name: `${monthDisplay} ${day}`, url: `/panchang/${year}/${monthKey}/${day}` }
      ],
      schemaType: 'ItemPage'
    };
  }

  const isoDatePanchangMatch = cleanPath.match(/^\/panchang\/(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoDatePanchangMatch) {
    const year = isoDatePanchangMatch[1];
    const mNum = parseInt(isoDatePanchangMatch[2], 10);
    const day = isoDatePanchangMatch[3];
    const monthKey = MONTH_NAMES[mNum - 1] || 'january';
    const monthDisplay = MONTH_DISPLAY_NAMES[monthKey] || `Month ${mNum}`;

    return {
      title: `${monthDisplay} ${day}, ${year} Panchang – Tithi & Timings`,
      description: `Vedic Panchang for ${monthDisplay} ${day}, ${year} with Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, and Choghadiya timings.`,
      h1: `Panchang for ${monthDisplay} ${day}, ${year}`,
      canonicalUrl: `${SITE_URL}/panchang/${year}/${monthKey}/${parseInt(day, 10)}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Panchang', url: '/panchang' },
        { name: `${monthDisplay} ${day}, ${year}`, url: `/panchang/${year}/${monthKey}/${parseInt(day, 10)}` }
      ],
      schemaType: 'ItemPage'
    };
  }

  // City-specific Panchang / Choghadiya / Today routes
  const cityPathMatch = cleanPath.match(/^\/(?:city|panchang|today|today-panchang|choghadiya)\/([a-z0-9-]+)$/);
  if (cityPathMatch) {
    const citySlug = cityPathMatch[1].toLowerCase();
    if (!citySlug.endsWith('-date') && !['daily', '2027', ...MONTH_NAMES].includes(citySlug)) {
      const foundCity = CITIES.find(
        (c) => c.id.toLowerCase() === citySlug || c.id.toLowerCase().replace(/[^a-z0-9]/g, '') === citySlug.replace(/[^a-z0-9]/g, '')
      );
      if (foundCity) {
        const isChoghadiya = cleanPath.startsWith('/choghadiya');
        return getCitySEOMetadata(foundCity, isChoghadiya ? 'choghadiya' : 'panchang');
      }
    }
  }

  // 1. Homepage
  if (cleanPath === '/') {
    return {
      title: 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan',
      description: 'Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, Shubh Muhurat, and Rashifal.',
      h1: 'Hindu Calendar 2027 & Daily Panchang',
      canonicalUrl: `${SITE_URL}/`,
      breadcrumbs: [{ name: 'Home', url: '/' }],
      schemaType: 'WebSite',
      faq: [
        { question: 'What is the Hindu year in 2027?', answer: 'In 2027, the Hindu calendar observes Vikram Samvat 2083-2084 and Shalivahana Shaka 1948-1949.' },
        { question: 'When is Gudi Padwa and Ugadi in 2027?', answer: 'Gudi Padwa and Ugadi fall on Wednesday, April 7, 2027, inaugurating Vikram Samvat 2084 and Chaitra Navratri.' },
        { question: 'When is Diwali celebrated in 2027?', answer: 'Diwali (Deepavali and Lakshmi Puja) is celebrated on Monday, November 8, 2027.' },
        { question: 'How is Daily Panchang calculated on NewsDarshan?', answer: 'NewsDarshan computes daily Panchang using Surya Siddhanta and topocentric astronomical algorithms for 100+ cities across India and worldwide.' }
      ]
    };
  }

  // 2. Today Page
  if (cleanPath === '/today' || cleanPath === '/today-panchang') {
    const cityLabel = activeCity ? ` (${activeCity.name})` : '';
    return {
      title: 'Today Panchang – Tithi, Nakshatra & Rahu Kaal',
      description: `Check today's Hindu date, Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, Abhijit Muhurat, and Day-Night Choghadiya${activeCity ? ` for ${activeCity.name}` : ' for your city'}.`,
      h1: `Today's Panchang & Hindu Calendar${cityLabel}`,
      canonicalUrl: `${SITE_URL}/today`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Today Panchang', url: '/today' }
      ],
      schemaType: 'WebPage',
      faq: [
        { question: "What is today's Tithi and Paksha?", answer: "Today's Tithi is calculated from the exact 12-degree longitudinal separation between the Moon and the Sun at local sunrise." },
        { question: "What is today's Rahu Kaal timing?", answer: 'Rahu Kaal is an inauspicious daytime interval equal to one-eighth of the daylight duration, shifting daily with sunrise and weekday.' }
      ]
    };
  }

  // 2b. Today Regional Date Pages
  if (cleanPath.startsWith('/today/')) {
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
          { name: 'Home', url: '/' },
          { name: 'Today Panchang', url: '/today' },
          { name: `${capReg} Date`, url: `/today/${reg}-date` }
        ],
        schemaType: 'WebPage'
      };
    }
  }

  // 3. Hindu Calendar 2027 Full Year
  if (cleanPath === '/hindu-calendar-2027' || cleanPath === '/hindu-calendar' || cleanPath === '/calendar') {
    return {
      title: 'Hindu Calendar 2027 – 12 Months, Festivals & Tithi',
      description: 'Complete 2027 Hindu Calendar for all 12 months with festivals, Ekadashi, Purnima, Amavasya, Sankranti, Vikram Samvat 2083-2084, and Shubh Muhurat.',
      h1: 'Hindu Calendar 2027 (हिन्दू पंचांग २०२७)',
      canonicalUrl: `${SITE_URL}/hindu-calendar-2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Hindu Calendar 2027', url: '/hindu-calendar-2027' }
      ],
      schemaType: 'CollectionPage',
      faq: [
        { question: 'Which major festivals fall in Hindu Calendar 2027?', answer: 'Major festivals in 2027 include Makar Sankranti (Jan 14), Maha Shivratri (Feb 25), Holi (Mar 22), Gudi Padwa/Ugadi (Apr 7), Ram Navami (Apr 16), Raksha Bandhan (Aug 17), Janmashtami (Aug 25), Ganesh Chaturthi (Sep 5), Navratri (Oct 1), Dussehra (Oct 10), and Diwali (Nov 8).' },
        { question: 'Which Samvat years correspond to 2027?', answer: 'Vikram Samvat 2083 transitions to Vikram Samvat 2084 in April 2027, and Shalivahana Shaka 1948 transitions to Shaka 1949.' }
      ]
    };
  }

  // 4. Monthly & City Calendar Pages
  const cityMonthMatch = cleanPath.match(/^\/hindu-calendar-(\d{4})\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  if (cityMonthMatch) {
    const year = cityMonthMatch[1];
    const param1 = cityMonthMatch[2].toLowerCase();
    const param2 = cityMonthMatch[3]?.toLowerCase();

    if (MONTH_NAMES.includes(param1) && !param2) {
      const m = param1;
      const mDisplay = MONTH_DISPLAY_NAMES[m];
      const monthIdx = MONTH_NAMES.indexOf(m) + 1;
      const monthFests = FESTIVALS_2027.filter((f) => parseInt(f.date2027.split('-')[1], 10) === monthIdx).slice(0, 3);
      const festText = monthFests.length > 0 ? monthFests.map((f) => f.name).join(', ') : 'Ekadashi, Purnima, and Amavasya';

      return {
        title: `${mDisplay} ${year} Hindu Calendar – Tithi & Festivals`,
        description: `${mDisplay} ${year} Hindu Calendar with daily Tithi, Nakshatra, Ekadashi, Purnima, Amavasya, and festivals including ${festText}.`,
        h1: `${mDisplay} ${year} Hindu Calendar`,
        canonicalUrl: `${SITE_URL}/hindu-calendar-${year}/${m}`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: `Hindu Calendar ${year}`, url: `/hindu-calendar-${year}` },
          { name: `${mDisplay} ${year}`, url: `/hindu-calendar-${year}/${m}` }
        ],
        schemaType: 'WebPage',
        faq: [
          {
            question: `What are the major festivals and fasts in ${mDisplay} ${year}?`,
            answer: `Key observances in ${mDisplay} ${year} include ${festText}, along with monthly Ekadashi, Purnima, and Amavasya fasting days.`
          },
          {
            question: `How are daily Tithi and Panchang computed for ${mDisplay} ${year}?`,
            answer: `Daily Tithi, Nakshatra, Yoga, and Karana are computed from solar and lunar longitudes aligned with local sunrise (Udaya Tithi).`
          }
        ]
      };
    }

    const foundCity1 = CITIES.find(
      (c) => c.id.toLowerCase() === param1 || c.id.toLowerCase().replace(/[^a-z0-9]/g, '') === param1.replace(/[^a-z0-9]/g, '')
    );
    if (foundCity1) {
      if (param2 && MONTH_NAMES.includes(param2)) {
        return getCitySEOMetadata(foundCity1, 'calendar', param2, year);
      }
      if (!param2) {
        return getCitySEOMetadata(foundCity1, 'calendar', undefined, year);
      }
    }

    if (MONTH_NAMES.includes(param1) && param2) {
      const foundCity2 = CITIES.find(
        (c) => c.id.toLowerCase() === param2 || c.id.toLowerCase().replace(/[^a-z0-9]/g, '') === param2.replace(/[^a-z0-9]/g, '')
      );
      if (foundCity2) {
        return getCitySEOMetadata(foundCity2, 'calendar', param1, year);
      }
    }
  }

  // 5. Regional Calendars
  const regionalMonthMatch = cleanPath.match(/^\/([a-z]+)-calendar(?:-(\d{4}))?(?:\/(?:(\d{4})\/)?([a-z0-9-]+))?(?:\/([a-z0-9-]+))?$/);
  if (regionalMonthMatch) {
    const regKey = regionalMonthMatch[1] as import('../types').RegionalCalendarKey;
    const yr = regionalMonthMatch[2] || '2027';
    let seg1: string | undefined = regionalMonthMatch[4]?.toLowerCase();
    let seg2: string | undefined = regionalMonthMatch[5]?.toLowerCase();

    if (seg1 === '2027' && seg2) {
      seg1 = seg2;
      seg2 = undefined;
    }

    const regInfo = (REGIONAL_CALENDARS_INFO as Record<string, any>)[regKey];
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
            { name: 'Home', url: '/' },
            { name: `${regInfo.name} ${yr}`, url: `/${regKey}-calendar-${yr}` },
            { name: `${mDisplay} ${yr}`, url: `/${regKey}-calendar-${yr}/${m}` }
          ],
          schemaType: 'WebPage'
        };
      }

      if (seg1) {
        const foundCity = CITIES.find(
          (c) => c.id.toLowerCase() === seg1 || c.id.toLowerCase().replace(/[^a-z0-9]/g, '') === seg1?.replace(/[^a-z0-9]/g, '')
        );
        if (foundCity) {
          const m = seg2 && MONTH_NAMES.includes(seg2) ? seg2 : undefined;
          const mDisplay = m ? MONTH_DISPLAY_NAMES[m] : '';
          return {
            title: `${regInfo.name} ${yr}${mDisplay ? ` ${mDisplay}` : ''} – ${foundCity.name}`,
            description: `${regInfo.name} ${yr}${mDisplay ? ` for ${mDisplay}` : ''} in ${foundCity.name}, ${foundCity.country}. Daily Tithi, regional festivals, and Muhurats in ${foundCity.timezone}.`,
            h1: `${regInfo.name} ${yr}${mDisplay ? ` ${mDisplay}` : ''} – ${foundCity.name}`,
            canonicalUrl: `${SITE_URL}/${regKey}-calendar-${yr}/${foundCity.id}${m ? `/${m}` : ''}`,
            breadcrumbs: [
              { name: 'Home', url: '/' },
              { name: `${regInfo.name} ${yr}`, url: `/${regKey}-calendar-${yr}` },
              { name: foundCity.name, url: `/${regKey}-calendar-${yr}/${foundCity.id}` },
              ...(mDisplay ? [{ name: mDisplay, url: `/${regKey}-calendar-${yr}/${foundCity.id}/${m}` }] : [])
            ],
            schemaType: 'Place'
          };
        }
      }

      return {
        title: `${regInfo.name} ${yr} – Months, Tithi & Festivals`,
        description: `Complete ${regInfo.name} ${yr} (${regInfo.eraName}) with 12 monthly calendars, regional month names, festivals, Ekadashi, Purnima, and daily Panchang.`,
        h1: `${regInfo.name} ${yr} (${regInfo.nativeName})`,
        canonicalUrl: `${SITE_URL}/${regKey}-calendar-${yr}`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: `${regInfo.name} ${yr}`, url: `/${regKey}-calendar-${yr}` }
        ],
        schemaType: 'CollectionPage'
      };
    }
  }

  // 6. Panchang Hub
  if (cleanPath === '/panchang') {
    return {
      title: 'Vedic Panchang 2027 – Tithi, Nakshatra & Muhurat',
      description: 'Daily Vedic Panchang with Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Yamaganda, Gulika Kaal, Abhijit Muhurat, and local sunrise timings.',
      h1: 'Vedic Panchang & Astronomical Calendar 2027',
      canonicalUrl: `${SITE_URL}/panchang`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Panchang', url: '/panchang' }
      ],
      schemaType: 'WebPage'
    };
  }

  // 7. Choghadiya
  if (cleanPath === '/choghadiya') {
    return {
      title: "Today's Choghadiya – Day & Night Muhurat Timings",
      description: 'Check Day and Night Choghadiya timings for today and tomorrow: Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg periods adjusted for local sunrise.',
      h1: "Today's Choghadiya Muhurat (चौघड़िया)",
      canonicalUrl: `${SITE_URL}/choghadiya`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Choghadiya', url: '/choghadiya' }
      ],
      schemaType: 'WebPage'
    };
  }

  // 8. Festivals Hub
  if (cleanPath === '/festivals' || cleanPath === '/festivals/2027') {
    return {
      title: 'Hindu Festivals 2027 – Dates, Tithi & Puja Timings',
      description: 'Complete list of Hindu Festivals 2027 with exact dates, tithis, puja vidhi, shubh muhurat, and regional celebrations across India.',
      h1: 'Hindu Festivals 2027 (त्यौहार एवं पर्व)',
      canonicalUrl: `${SITE_URL}/festivals/2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Festivals 2027', url: '/festivals/2027' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 9. Festival Detail
  const festMatch = cleanPath.match(/^\/festivals\/([a-z0-9-]+)$/);
  if (festMatch) {
    const slug = festMatch[1];
    const fest = FESTIVALS_2027.find((f) => f.slug === slug);
    if (fest) {
      return {
        title: `${fest.name} 2027 – Date, Tithi & Puja Muhurat`,
        description: `${fest.name} 2027 falls on ${fest.date2027} (${fest.dayOfWeek2027}). Check ${fest.tithiText} timing, Shubh Puja Muhurat, rituals, and cultural significance.`,
        h1: `${fest.name} 2027 (${fest.nameHi || fest.name})`,
        canonicalUrl: `${SITE_URL}/festivals/${fest.slug}`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Festivals 2027', url: '/festivals/2027' },
          { name: fest.name, url: `/festivals/${fest.slug}` }
        ],
        schemaType: 'Event',
        eventDate: fest.date2027
      };
    }
  }

  // 10. Vrat Hub
  if (cleanPath === '/vrat' || cleanPath === '/vrat/2027') {
    return {
      title: 'Hindu Vrat & Upvas 2027 – Fasting Dates & Rules',
      description: 'Directory of Hindu Vrats in 2027: Sankashti Chaturthi, Pradosh, Vinayaka Chaturthi, Mahadwadashi, Masik Shivratri, Sawan Somwar, and Satyanarayan.',
      h1: 'Hindu Vrat, Deities & Upvas Calendar 2027 (व्रत एवं उपवास)',
      canonicalUrl: `${SITE_URL}/vrat`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Vrat & Deities', url: '/vrat' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 10b. Specific Deity Observances
  const deitySeoMap: Record<string, { title: string; desc: string; h1: string; canonicalSlug: string }> = {
    'sankashti-chaturthi': {
      title: 'Sankashti Chaturthi 2027 – Dates & Moonrise Time',
      desc: 'All 12 Sankashti Chaturthi dates for 2027 with city-wise Chandrodaya (moonrise) timings, Angarki Chaturthi dates, and Lord Ganesha puja vidhi.',
      h1: 'Sankashti Chaturthi 2027 Dates & Moonrise Time',
      canonicalSlug: 'sankashti-chaturthi'
    },
    'vinayaka-chaturthi': {
      title: 'Vinayaka Chaturthi 2027 – Dates & Puja Muhurat',
      desc: 'Shukla Paksha Vinayaka Chaturthi 2027 dates with Madhyahna puja muhurat windows, Ganesha Atharvashirsha vidhi, and monthly fasting guidelines.',
      h1: 'Vinayaka Chaturthi 2027 Dates & Madhyahna Puja',
      canonicalSlug: 'vinayaka-chaturthi'
    },
    'pradosham-dates': {
      title: 'Pradosham Dates 2027 – Trayodashi Vrat & Muhurat',
      desc: 'Complete 2027 Pradosham dates for Lord Shiva: Shani Pradosh, Soma Pradosh, Bhauma Pradosh, Pradosh Kaal timings, and evening Abhishek vidhi.',
      h1: 'Pradosham Dates 2027 (प्रदोष व्रत तिथियाँ)',
      canonicalSlug: 'pradosham-dates'
    },
    'pradosh-vrat': {
      title: 'Pradosham Dates 2027 – Trayodashi Vrat & Muhurat',
      desc: 'Complete 2027 Pradosham dates for Lord Shiva: Shani Pradosh, Soma Pradosh, Bhauma Pradosh, Pradosh Kaal timings, and evening Abhishek vidhi.',
      h1: 'Pradosham Dates 2027 (प्रदोष व्रत तिथियाँ)',
      canonicalSlug: 'pradosham-dates'
    },
    'dwadashi-mahadwadashi': {
      title: 'Dwadashi & Mahadwadashi 2027 – Parana Dates',
      desc: 'All Dwadashi dates in 2027 with Ekadashi Parana timings and the 8 Shastric Mahadwadashis including Trisprisha, Unmilani, Jaya, and Vijaya.',
      h1: 'Dwadashi Dates & Mahadwadashi 2027',
      canonicalSlug: 'dwadashi-mahadwadashi'
    },
    'masik-shivaratri-sawan-somwar': {
      title: 'Masik Shivaratri & Sawan Somwar 2027 Dates',
      desc: 'Monthly Masik Shivaratri 2027 dates with Nishita Kaal midnight puja muhurat, plus Sawan Somwar fasting dates and Rudrabhishek guidelines.',
      h1: 'Masik Shivaratri & Sawan Somwar 2027',
      canonicalSlug: 'masik-shivaratri-sawan-somwar'
    },
    'masik-shivaratri': {
      title: 'Masik Shivaratri & Sawan Somwar 2027 Dates',
      desc: 'Monthly Masik Shivaratri 2027 dates with Nishita Kaal midnight puja muhurat, plus Sawan Somwar fasting dates and Rudrabhishek guidelines.',
      h1: 'Masik Shivaratri & Sawan Somwar 2027',
      canonicalSlug: 'masik-shivaratri-sawan-somwar'
    },
    'satyanarayan-dvatrinshi-purnima': {
      title: 'Satyanarayan Vrat 2027 – Purnima Dates & Katha',
      desc: 'Monthly Satyanarayan Vrat dates for 2027 with Purnima moonrise timings, Dvatrinshi Purnima Katha observance notes, and puja vidhi.',
      h1: 'Satyanarayana Vrat & Dvatrinshi Purnima 2027',
      canonicalSlug: 'satyanarayan-dvatrinshi-purnima'
    },
    'skanda-sashti-karthigai': {
      title: 'Skanda Sashti & Karthigai 2027 – Murugan Vrat',
      desc: 'Monthly Skanda Sashti and Krittika Nakshatra Karthigai 2027 dates dedicated to Lord Kartikeya (Murugan) with Soorasamharam fasting rules.',
      h1: 'Skanda Sashti & Karthigai Dates 2027 (स्कन्द षष्ठी व्रत)',
      canonicalSlug: 'skanda-sashti-karthigai'
    },
    'skanda-shashthi': {
      title: 'Skanda Sashti & Karthigai 2027 – Murugan Vrat',
      desc: 'Monthly Skanda Sashti and Krittika Nakshatra Karthigai 2027 dates dedicated to Lord Kartikeya (Murugan) with Soorasamharam fasting rules.',
      h1: 'Skanda Sashti & Karthigai Dates 2027 (स्कन्द षष्ठी व्रत)',
      canonicalSlug: 'skanda-sashti-karthigai'
    },
    'kalashtami-days': {
      title: 'Kalashtami 2027 Dates – Monthly Kaal Bhairav Vrat',
      desc: 'All 12 monthly Kalashtami 2027 dates on Krishna Paksha Ashtami, including Bhairava Ashtami puja timings, mantras, and evening rituals.',
      h1: 'Kalashtami Dates 2027 (कालाष्टमी एवं काल भैरव व्रत)',
      canonicalSlug: 'kalashtami-days'
    },
    'kalashtami': {
      title: 'Kalashtami 2027 Dates – Monthly Kaal Bhairav Vrat',
      desc: 'All 12 monthly Kalashtami 2027 dates on Krishna Paksha Ashtami, including Bhairava Ashtami puja timings, mantras, and evening rituals.',
      h1: 'Kalashtami Dates 2027 (कालाष्टमी एवं काल भैरव व्रत)',
      canonicalSlug: 'kalashtami-days'
    },
    'durgashtami-days': {
      title: 'Masik Durgashtami 2027 – Monthly Shukla Ashtami',
      desc: 'Complete 2027 Masik Durgashtami schedule on Shukla Paksha Ashtami with Goddess Durga puja vidhi, Devi Mahatmyam path, and fasting rules.',
      h1: 'Masik Durgashtami Dates 2027 (मासिक दुर्गाष्टमी व्रत)',
      canonicalSlug: 'durgashtami-days'
    },
    'masik-durgashtami': {
      title: 'Masik Durgashtami 2027 – Monthly Shukla Ashtami',
      desc: 'Complete 2027 Masik Durgashtami schedule on Shukla Paksha Ashtami with Goddess Durga puja vidhi, Devi Mahatmyam path, and fasting rules.',
      h1: 'Masik Durgashtami Dates 2027 (मासिक दुर्गाष्टमी व्रत)',
      canonicalSlug: 'durgashtami-days'
    }
  };

  const matchedDeitySeo = Object.keys(deitySeoMap).find(
    (k) => cleanPath === `/${k}` || cleanPath === `/vrat/${k}` || cleanPath === `/${k}/2027`
  );
  if (matchedDeitySeo) {
    const info = deitySeoMap[matchedDeitySeo];
    return {
      title: info.title,
      description: info.desc,
      h1: info.h1,
      canonicalUrl: `${SITE_URL}/vrat/${info.canonicalSlug}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Vrat', url: '/vrat' },
        { name: info.h1, url: `/vrat/${info.canonicalSlug}` }
      ],
      schemaType: 'WebPage'
    };
  }

  // 10c. Individual Ekadashi / Vrat Detail Page
  const vratDetailMatch = cleanPath.match(/^\/(?:vrat|ekadashi)\/([a-z0-9-]+)$/);
  if (vratDetailMatch && vratDetailMatch[1] !== '2027') {
    const slug = vratDetailMatch[1];
    const eka = EKADASHI_2027.find((e) => e.slug === slug);
    if (eka) {
      return {
        title: `${eka.name} 2027 – Date, Parana Time & Katha`,
        description: `${eka.name} 2027 falls on ${eka.date2027} (${eka.dayOfWeek2027}). Check ${eka.paksha} Paksha tithi, Parana window (${eka.paranaTime}), and fasting rules.`,
        h1: `${eka.name} 2027`,
        canonicalUrl: `${SITE_URL}/vrat/${eka.slug}`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Ekadashi 2027', url: '/ekadashi/2027' },
          { name: eka.name, url: `/vrat/${eka.slug}` }
        ],
        schemaType: 'Event',
        eventDate: eka.date2027
      };
    }
  }

  // 11. Ekadashi
  if (cleanPath === '/ekadashi' || cleanPath === '/ekadashi/2027') {
    return {
      title: 'Ekadashi 2027 – All 24 Dates & Parana Timings',
      description: 'Complete list of all 24 Ekadashi dates in 2027 with Parana time, Shukla and Krishna Paksha tithi, Nirjala Ekadashi, Devshayani, and vrat rules.',
      h1: 'Ekadashi 2027 (एकादशी व्रत सूची एवं पारणा मुहूर्त)',
      canonicalUrl: `${SITE_URL}/ekadashi/2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Ekadashi 2027', url: '/ekadashi/2027' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 12. Purnima
  if (cleanPath === '/purnima' || cleanPath === '/purnima/2027') {
    return {
      title: 'Purnima 2027 Dates – Full Moon & Moonrise Time',
      description: 'Complete schedule of all Purnima dates in 2027 with tithi start and end timings, moonrise times, Satyanarayan Vrat, and spiritual significance.',
      h1: 'Purnima 2027 (पूर्णिमा व्रत एवं तिथियाँ)',
      canonicalUrl: `${SITE_URL}/purnima/2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Purnima 2027', url: '/purnima/2027' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 13. Amavasya
  if (cleanPath === '/amavasya' || cleanPath === '/amavasya/2027') {
    return {
      title: 'Amavasya 2027 Dates – New Moon & Tarpan Guide',
      description: 'All Amavasya dates in 2027 with tithi timings, Mauni Amavasya, Somvati Amavasya, Sarva Pitru Amavasya, and traditional Pitru Tarpan rules.',
      h1: 'Amavasya 2027 (अमावस्या तिथियाँ एवं पितृ तर्पण)',
      canonicalUrl: `${SITE_URL}/amavasya/2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Amavasya 2027', url: '/amavasya/2027' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 14. Muhurat Hub & Categories
  if (cleanPath === '/muhurat') {
    return {
      title: 'Shubh Muhurat 2027 – Marriage, Griha Pravesh',
      description: 'Find auspicious 2027 Shubh Muhurat dates for Marriage (Vivah), Griha Pravesh, Vehicle Purchase, Property Registration, Namkaran, and Business.',
      h1: 'Shubh Muhurat 2027 (शुभ मुहूर्त)',
      canonicalUrl: `${SITE_URL}/muhurat`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Muhurat', url: '/muhurat' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  const muhuratCategory = MUHURATS_2027.find((m) => `/${m.slug}` === cleanPath);
  if (muhuratCategory) {
    return {
      title: `${muhuratCategory.title} – Auspicious Dates`,
      description: `Verified ${muhuratCategory.title} dates with exact Nakshatra, Tithi, auspicious time windows, and classical Vedic Muhurat guidelines.`,
      h1: muhuratCategory.title,
      canonicalUrl: `${SITE_URL}/${muhuratCategory.slug}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Muhurat', url: '/muhurat' },
        { name: muhuratCategory.title, url: `/${muhuratCategory.slug}` }
      ],
      schemaType: 'WebPage'
    };
  }

  // 15. Government Holidays
  if (cleanPath === '/holidays/2027' || cleanPath.startsWith('/holidays/2027/')) {
    const stateMatch = cleanPath.match(/^\/holidays\/2027\/([a-z-]+)$/);
    const stateName = stateMatch ? stateMatch[1].replace(/-/g, ' ').toUpperCase() : 'India';
    return {
      title: `Government Holidays 2027 (${stateName}) – List`,
      description: `Central and State Government Holidays 2027 for ${stateName}, including gazetted national holidays, regional observances, and restricted holidays.`,
      h1: `Government Holidays 2027 (${stateName})`,
      canonicalUrl: `${SITE_URL}${cleanPath}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Holidays 2027', url: '/holidays/2027' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 16. Bank Holidays
  if (cleanPath === '/bank-holidays/2027' || cleanPath.startsWith('/bank-holidays/2027/')) {
    const stateMatch = cleanPath.match(/^\/bank-holidays\/2027\/([a-z-]+)$/);
    const stateName = stateMatch ? stateMatch[1].replace(/-/g, ' ').toUpperCase() : 'India';
    return {
      title: `Bank Holidays 2027 (${stateName}) – RBI Schedule`,
      description: `Reserve Bank of India (RBI) Bank Holidays 2027 schedule for ${stateName}, listing Negotiable Instruments Act and regional banking closures.`,
      h1: `Bank Holidays 2027 (${stateName})`,
      canonicalUrl: `${SITE_URL}/bank-holidays/2027`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Bank Holidays 2027', url: '/bank-holidays/2027' }
      ],
      schemaType: 'CollectionPage',
      faq: [
        {
          question: 'How are Bank Holidays 2027 in India classified by the RBI?',
          answer: 'The Reserve Bank of India (RBI) classifies bank holidays under three categories: Holidays under the Negotiable Instruments Act, Holidays under the Negotiable Instruments Act and Real-Time Gross Settlement (RTGS), and Banks Closing of Accounts (April 1, 2027).'
        },
        {
          question: 'Are Indian banks closed on Saturdays in 2027?',
          answer: 'All scheduled commercial, public, private, and cooperative banks across India remain closed on the 2nd and 4th Saturdays of every month in 2027, as well as all Sundays.'
        }
      ]
    };
  }

  // 17. Rashifal Hub & Rashi Pages
  if (cleanPath === '/rashifal' || cleanPath === '/rashifal/daily') {
    return {
      title: "Today's Rashifal – Daily Horoscope (12 Signs)",
      description: 'Read daily, weekly, monthly, and 2027 yearly Vedic Rashifal for all 12 zodiac signs from Mesha (Aries) to Meena (Pisces) with lucky colors.',
      h1: 'Daily Rashifal & Vedic Horoscope (दैनिक राशिफल)',
      canonicalUrl: `${SITE_URL}/rashifal`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Rashifal', url: '/rashifal' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  const rashiMatch = cleanPath.match(/^\/rashifal\/([a-z]+)(?:-rashi)?$/);
  if (rashiMatch) {
    const rashiId = rashiMatch[1];
    const rashi = RASHIFAL_DATA.find((r) => r.rashiId === rashiId);
    if (rashi) {
      return {
        title: `${rashi.name} Rashifal Today & 2027 Horoscope`,
        description: `Read ${rashi.name} (${rashi.nameHi}) daily, weekly, monthly, and 2027 yearly Vedic horoscope for career, health, relationships, and lucky colors.`,
        h1: `${rashi.name} Rashifal (${rashi.nameHi} दैनिक राशिफल)`,
        canonicalUrl: `${SITE_URL}/rashifal/${rashi.rashiId}-rashi`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Rashifal', url: '/rashifal' },
          { name: rashi.name, url: `/rashifal/${rashi.rashiId}-rashi` }
        ],
        schemaType: 'WebPage'
      };
    }
  }

  // 18. Baby Names
  if (cleanPath === '/baby-names') {
    return {
      title: 'Hindu Baby Names 2027 – Rashi & Nakshatra Names',
      description: 'Explore Sanskrit and modern Hindu baby names for boys and girls filterable by Janma Rashi, Nakshatra starting syllables, meanings, and numerology.',
      h1: 'Hindu Baby Names Directory (बच्चों के शुभ नाम)',
      canonicalUrl: `${SITE_URL}/baby-names`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Baby Names', url: '/baby-names' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  // 19. Tools Hub & Calculators
  if (cleanPath === '/tools') {
    return {
      title: 'Vedic Astrology Tools & Calculators | NewsDarshan',
      description: 'Free Vedic calculators: 36 Guna Kundli Milan, Shani Sade Sati Checker, Manglik Dosha Detector, Hindu Date & Tithi Converter, and Vedic Age Calculator.',
      h1: 'Vedic Astrology Calculators & Hindu Tools',
      canonicalUrl: `${SITE_URL}/tools`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'What Vedic astrology tools are available on NewsDarshan?', answer: 'NewsDarshan provides Kundli Gun Milan (36 Gunas), Shani Sade Sati & Dhaiya Checker, Manglik Dosha Detector, Gregorian-to-Hindu Date Converter, and Vedic Solar/Lunar Age Calculator.' },
        { question: 'How are these Vedic calculators computed?', answer: 'Our calculators follow traditional Ashta Koota scoring from Brihat Parashara Hora Shastra, planetary transit tables, and solar-lunar elongation formulas.' }
      ]
    };
  }

  if (
    cleanPath === '/kundli-milan' ||
    cleanPath === '/tools/kundli-milan' ||
    cleanPath === '/kundali-milan' ||
    cleanPath === '/guna-milan'
  ) {
    return {
      title: 'Kundli Gun Milan Calculator – 36 Guna Match',
      description: 'Calculate 36 Guna Milan (Ashta Koota) compatibility for marriage with instant Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, and Nadi scores.',
      h1: 'Kundli Milan & 36 Guna Match Calculator (कुंडली गुण मिलान)',
      canonicalUrl: `${SITE_URL}/kundli-milan`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' },
        { name: 'Kundli Milan', url: '/kundli-milan' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'How many gunas are needed for a good marriage match?', answer: 'A score of 18 or above out of 36 is traditionally considered acceptable, 25–32 very good, and 33–36 excellent.' },
        { question: 'What are the 8 Kootas in Kundli Milan?', answer: 'The 8 Kootas are Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7), and Nadi (8).' }
      ]
    };
  }

  if (
    cleanPath === '/sade-sati' ||
    cleanPath === '/shani-sade-sati' ||
    cleanPath === '/tools/sade-sati' ||
    cleanPath === '/tools/shani-sade-sati'
  ) {
    return {
      title: 'Shani Sade Sati & Dhaiya Checker 2027',
      description: 'Check Saturn Sade Sati (7.5 years) or Dhaiya (2.5 years) for your Janma Rashi in 2027. View Rising, Peak, or Setting phases and Vedic remedies.',
      h1: 'Shani Sade Sati & Dhaiya Calculator (शनि साढ़े साती कैलकुलेटर)',
      canonicalUrl: `${SITE_URL}/sade-sati`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' },
        { name: 'Shani Sade Sati', url: '/sade-sati' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'Which rashis have Shani Sade Sati in 2027?', answer: 'In 2027, Saturn transits Meena (Pisces), so Kumbha (setting), Meena (peak), and Mesha (rising) experience Sade Sati.' },
        { question: 'What is Shani Dhaiya?', answer: 'Shani Dhaiya is a 2.5-year transit when Saturn passes through the 4th or 8th sign from your Moon sign (Janma Rashi).' }
      ]
    };
  }

  if (
    cleanPath === '/date-converter' ||
    cleanPath === '/tithi-converter' ||
    cleanPath === '/hindu-date-converter' ||
    cleanPath === '/tools/date-converter' ||
    cleanPath === '/tools/tithi-converter' ||
    cleanPath === '/tools/hindu-date-converter'
  ) {
    return {
      title: 'Hindu Date & Tithi Converter – Gregorian to Vedic',
      description: 'Convert any Gregorian calendar date into the Hindu lunar date, Tithi, Paksha (Shukla/Krishna), Hindu Month, Nakshatra, and Vikram/Shaka Samvat.',
      h1: 'Hindu Date & Tithi Converter (हिन्दू तिथि कनवर्टर)',
      canonicalUrl: `${SITE_URL}/date-converter`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' },
        { name: 'Hindu Date Converter', url: '/date-converter' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'How does the Gregorian to Hindu Tithi converter work?', answer: 'It computes Sun and Moon celestial longitudes for the selected date to derive the 12-degree lunar elongation, Tithi, Paksha, and Nakshatra.' },
        { question: 'Which Hindu lunar month systems are shown?', answer: 'Both Purnimanta (North Indian) and Amavasyanta (South and West Indian) lunar month names are displayed.' }
      ]
    };
  }

  if (
    cleanPath === '/vedic-age-calculator' ||
    cleanPath === '/vedic-age' ||
    cleanPath === '/tools/vedic-age-calculator' ||
    cleanPath === '/tools/vedic-age'
  ) {
    return {
      title: 'Vedic Solar & Lunar Age Calculator – Tithi Birthday',
      description: 'Calculate your Vedic age in solar years, completed synodic lunar months, total days lived, and find your traditional Hindu Tithi Janmadin.',
      h1: 'Vedic Solar & Lunar Age Calculator (वैदिक सौर-चंद्र आयु)',
      canonicalUrl: `${SITE_URL}/vedic-age-calculator`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' },
        { name: 'Vedic Age Calculator', url: '/vedic-age-calculator' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'What is a Vedic Lunar Birthday (Tithi Janmadin)?', answer: 'In Hindu tradition, your Janmadin is observed on the exact lunar month, Paksha, and Tithi of your birth.' }
      ]
    };
  }

  if (
    cleanPath === '/manglik-dosha' ||
    cleanPath === '/kuja-dosha' ||
    cleanPath === '/tools/manglik-dosha' ||
    cleanPath === '/tools/kuja-dosha'
  ) {
    return {
      title: 'Manglik Dosha (Kuja Dosha) Checker & Remedies',
      description: 'Check Manglik Dosha (Kuja Dosha) by Mars placement in the 1st, 4th, 7th, 8th, or 12th house, including Anshik Mangal rules and Vedic remedies.',
      h1: 'Manglik Dosha Calculator (मांगलिक दोष कैलकुलेटर)',
      canonicalUrl: `${SITE_URL}/manglik-dosha`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Tools', url: '/tools' },
        { name: 'Manglik Dosha', url: '/manglik-dosha' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'Which houses cause Manglik Dosha?', answer: 'Mars placed in the 1st, 4th, 7th, 8th, or 12th house from the Ascendant or Moon indicates Manglik Dosha in classical Vedic astrology.' }
      ]
    };
  }

  // 19c. Temples Directory & Individual Temples SEO
  if (cleanPath === '/temples') {
    return {
      title: 'Famous Hindu Temples – Darshan & Aarti Timings',
      description: 'Directory of famous Hindu pilgrimage temples: 12 Jyotirlingas, Char Dham, Shakti Peethas, daily Darshan hours, Aarti schedules, and dress codes.',
      h1: 'Famous Hindu Temples & Darshan Guide (पवित्र तीर्थ दर्शन)',
      canonicalUrl: `${SITE_URL}/temples`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Temples', url: '/temples' }
      ],
      schemaType: 'CollectionPage',
      faq: [
        { question: 'Which temples are included in the NewsDarshan directory?', answer: 'The directory covers the 12 Jyotirlingas, Char Dham, Tirupati Balaji, Vaishno Devi, Siddhivinayak, Ayodhya Ram Mandir, and major Shakti Peethas.' }
      ]
    };
  }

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
        schemaType: 'Place',
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Hindu Temples', url: '/temples' },
          { name: temple.name, url: `/temples/${temple.id}` }
        ],
        faq: [
          {
            question: `What are the daily Darshan timings of ${temple.name}?`,
            answer: `General Darshan at ${temple.name} (${temple.city}) is open Morning ${temple.morningOpen} to ${temple.morningClose} and Evening ${temple.eveningOpen} to ${temple.eveningClose}.`
          },
          {
            question: `What is the Aarti schedule at ${temple.name}?`,
            answer: `${temple.name} observes ${temple.aartis.length} primary daily Aartis: ${temple.aartis.map((a) => `${a.name} (${a.time})`).join(', ')}.`
          },
          {
            question: `What is the dress code for visiting ${temple.name}?`,
            answer: temple.dressCode
          }
        ]
      };
    }
  }

  // 19d. Moon Phase & Chandra Darshan SEO
  if (cleanPath === '/moon-phase' || cleanPath === '/chandra-darshan') {
    return {
      title: 'Live Moon Phase Tracker & Vedic Chandra Tithi',
      description: 'Real-time Moon Phase tracker showing lunar illumination percentage, current Tithi, Chandra Rashi, 16 Chandra Kalas, Moonrise, and Moonset.',
      h1: 'Live Moon Phase & Vedic Tithi Tracker (चन्द्र दर्शन एवं तिथि)',
      canonicalUrl: `${SITE_URL}/moon-phase`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Moon Phase Tracker', url: '/moon-phase' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'How is Moon Illumination calculated?', answer: 'Lunar illumination is computed from the Sun-Moon elongation angle, ranging from 0% on Amavasya to 100% on Purnima.' },
        { question: 'What are the 16 Chandra Kalas?', answer: 'Classical texts such as the Agni Purana describe 16 lunar phases (Kalas) from Amrita to Purnamrita across the waxing and waning cycle.' }
      ]
    };
  }

  // 19e. Sun Visualization & Solar Arc SEO
  if (cleanPath === '/sun-visualization' || cleanPath === '/solar-arc') {
    return {
      title: 'Live Sun Position & Solar Arc Simulator',
      description: 'Interactive Solar Arc simulator showing live solar elevation, azimuth angle, sunrise, sunset, solar noon (Madhyahna), and golden hour windows.',
      h1: 'Astronomical Sun Visualization & Solar Arc (सूर्य चाप एवं स्थिति)',
      canonicalUrl: `${SITE_URL}/sun-visualization`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Sun Visualization', url: '/sun-visualization' }
      ],
      schemaType: 'WebApplication',
      faq: [
        { question: 'How is the Sun position calculated?', answer: 'Solar altitude and azimuth are computed via spherical trigonometry from your selected city latitude, longitude, and solar declination.' },
        { question: 'What is Solar Noon (Madhyahna)?', answer: 'Solar Noon is the moment the Sun crosses the local celestial meridian at peak daily altitude, aligning with Abhijit Muhurat.' }
      ]
    };
  }

  // 20. Articles Hub & Individual Editorial Articles
  if (cleanPath === '/articles') {
    return {
      title: 'Vedic Calendar & Panchang Articles | NewsDarshan',
      description: 'Read in-depth editorial guides on Vedic Panchang, Hindu Tithi, Ekadashi fasting, Rahu Kaal, Choghadiya, and Hindu astronomical traditions.',
      h1: 'Vedic Panchang & Hindu Calendar Articles',
      canonicalUrl: `${SITE_URL}/articles`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Articles', url: '/articles' }
      ],
      schemaType: 'CollectionPage'
    };
  }

  const articleMatch = cleanPath.match(/^\/articles\/([a-z0-9-]+)$/);
  if (articleMatch) {
    const slug = articleMatch[1];
    const art = ARTICLES_DATA.find((a) => a.slug === slug);
    if (art) {
      return {
        title: art.title,
        description: art.excerpt,
        h1: art.title,
        canonicalUrl: `${SITE_URL}/articles/${art.slug}`,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Articles', url: '/articles' },
          { name: art.title, url: `/articles/${art.slug}` }
        ],
        schemaType: 'Article',
        ogType: 'article',
        publishedDate: art.publishedDate,
        modifiedDate: art.publishedDate,
        faq: art.faq
      };
    }
  }

  // 21. E-E-A-T Institutional Pages
  if (cleanPath === '/about') {
    return {
      title: 'About NewsDarshan – Vedic Timekeeping & Panchang',
      description: 'Learn about NewsDarshan, our editorial verification process, regional calendar support, and astronomical Panchang calculation standards.',
      h1: 'About NewsDarshan',
      canonicalUrl: `${SITE_URL}/about`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'About Us', url: '/about' }
      ],
      schemaType: 'AboutPage'
    };
  }

  if (cleanPath === '/editorial-policy') {
    return {
      title: 'Editorial Policy & Accuracy Standards | NewsDarshan',
      description: 'Our editorial verification standards for Hindu festival dates, regional calendar cross-checks, and astronomical Panchang accuracy.',
      h1: 'Editorial & Accuracy Policy',
      canonicalUrl: `${SITE_URL}/editorial-policy`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Editorial Policy', url: '/editorial-policy' }
      ],
      schemaType: 'WebPage',
      publishedDate: '2026-09-15',
      modifiedDate: '2026-11-25'
    };
  }

  if (cleanPath === '/panchang-methodology') {
    return {
      title: 'Panchang Calculation Methodology | NewsDarshan',
      description: 'How NewsDarshan computes Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, and Choghadiya using Surya Siddhanta and ephemeris formulas.',
      h1: 'Panchang Calculation Methodology',
      canonicalUrl: `${SITE_URL}/panchang-methodology`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Methodology', url: '/panchang-methodology' }
      ],
      schemaType: 'WebPage',
      publishedDate: '2026-09-15',
      modifiedDate: '2026-11-25'
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact NewsDarshan – Corrections & Feedback',
      description: 'Contact the NewsDarshan editorial desk to report date discrepancies, share regional calendar feedback, or request city additions.',
      h1: 'Contact Us & Corrections Desk',
      canonicalUrl: `${SITE_URL}/contact`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Contact Us', url: '/contact' }
      ],
      schemaType: 'ContactPage'
    };
  }

  if (cleanPath === '/privacy-policy') {
    return {
      title: 'Privacy Policy | NewsDarshan',
      description: 'NewsDarshan privacy policy explaining local browser storage for city, language, and notification preferences with full transparency.',
      h1: 'Privacy Policy',
      canonicalUrl: `${SITE_URL}/privacy-policy`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Privacy Policy', url: '/privacy-policy' }
      ],
      schemaType: 'WebPage'
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms and Conditions | NewsDarshan',
      description: 'Terms and conditions governing use of NewsDarshan Hindu Calendar 2027, Panchang calculations, Vedic calculators, and festival guides.',
      h1: 'Terms and Conditions',
      canonicalUrl: `${SITE_URL}/terms`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Terms of Use', url: '/terms' }
      ],
      schemaType: 'WebPage'
    };
  }

  if (cleanPath === '/disclaimer') {
    return {
      title: 'Astrological & Religious Disclaimer | NewsDarshan',
      description: 'Disclaimer regarding regional Panchang variations, Sampradaya traditions, and informational use of Vedic astrology calculators on NewsDarshan.',
      h1: 'Astrological & Religious Disclaimer',
      canonicalUrl: `${SITE_URL}/disclaimer`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Disclaimer', url: '/disclaimer' }
      ],
      schemaType: 'WebPage'
    };
  }

  return {
    title: 'Page Not Found (404) – Hindu Calendar 2027 | NewsDarshan',
    description: 'The requested page could not be found. Explore Hindu Calendar 2027, Daily Panchang, Choghadiya, Regional Calendars, and Festivals on NewsDarshan.',
    h1: 'Page Not Found (404) – Explore NewsDarshan Directory',
    canonicalUrl: `${SITE_URL}/`,
    robots: 'noindex, nofollow',
    isNotFound: true,
    breadcrumbs: [{ name: 'Home', url: '/' }],
    schemaType: 'WebPage'
  };
}

// Generate valid, page-type-accurate JSON-LD Structured Data (Zero duplicate/fabricated properties)
export function generateSchemaLD(meta: SEOMetadata): string {
  const canonical = normalizeCanonicalUrl(meta.canonicalUrl);
  const logoObj = {
    '@type': 'ImageObject',
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 630
  };

  const schemas: any[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: logoObj
    }
  ];

  // Emit WebSite schema on homepage
  if (canonical === `${SITE_URL}/` || meta.schemaType === 'WebSite') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` }
    });
  }

  // Emit appropriate WebPage / CollectionPage / ItemPage / AboutPage / ContactPage
  const pageTypes = ['WebPage', 'CollectionPage', 'ItemPage', 'AboutPage', 'ContactPage'];
  const effectivePageType = meta.schemaType && pageTypes.includes(meta.schemaType) ? meta.schemaType : 'WebPage';
  const webPageNode: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': effectivePageType,
    '@id': `${canonical}#webpage`,
    name: meta.h1 || meta.title,
    description: meta.description,
    url: canonical,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` }
  };
  if (meta.publishedDate) {
    webPageNode.datePublished = meta.publishedDate;
    webPageNode.dateModified = meta.modifiedDate || meta.publishedDate;
  }
  schemas.push(webPageNode);

  // BreadcrumbList (only when >1 level)
  if (meta.breadcrumbs && meta.breadcrumbs.length > 1) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: normalizeCanonicalUrl(b.url)
      }))
    });
  }

  // FAQPage (only when genuine FAQ items are present)
  if (meta.faq && meta.faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    });
  }

  // Event schema for Festival & Ekadashi detail pages using REAL date2027
  if (meta.schemaType === 'Event' && meta.eventDate) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: meta.h1,
      description: meta.description,
      startDate: meta.eventDate,
      endDate: meta.eventDate,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'India & Worldwide Hindu Community',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN'
        }
      },
      organizer: { '@id': `${SITE_URL}/#organization` }
    });
  }

  // Place schema for City & Temple pages
  if (meta.schemaType === 'Place') {
    const cityMatch = canonical.match(/\/(?:panchang|choghadiya|city|hindu-calendar-\d{4})\/([a-z0-9-]+)(?:\/[a-z]+)?$/);
    const matchedCity = cityMatch ? CITIES.find((c) => c.id === cityMatch[1]) : null;

    if (matchedCity) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'City',
        name: matchedCity.name,
        address: {
          '@type': 'PostalAddress',
          addressLocality: matchedCity.name,
          addressRegion: matchedCity.state,
          addressCountry: matchedCity.country
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: matchedCity.latitude,
          longitude: matchedCity.longitude
        },
        description: meta.description,
        url: canonical
      });
    } else {
      const templeMatch = canonical.match(/\/temples\/([a-z0-9-]+)$/);
      const matchedTemple = templeMatch ? FAMOUS_TEMPLES.find((t) => t.id === templeMatch[1]) : null;

      if (matchedTemple) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': ['HinduTemple', 'PlaceOfWorship'],
          name: matchedTemple.name,
          alternateName: [matchedTemple.nameHi, matchedTemple.deity].filter(Boolean),
          description: matchedTemple.significance,
          url: canonical,
          address: {
            '@type': 'PostalAddress',
            addressLocality: matchedTemple.city,
            addressRegion: matchedTemple.state,
            addressCountry: matchedTemple.country || 'India'
          },
          publicAccess: true,
          isAccessibleForFree: true
        });
      }
    }
  }

  // WebApplication schema for interactive Vedic calculator tools
  if (meta.schemaType === 'WebApplication' || meta.schemaType === 'SoftwareApplication') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: meta.h1 || meta.title,
      description: meta.description,
      url: canonical,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR'
      }
    });
  }

  // Article schema ONLY for genuine editorial articles (/articles/:slug) using real publishedDate and author
  if (meta.schemaType === 'Article') {
    const pubDate = meta.publishedDate || '2026-09-26';
    const modDate = meta.modifiedDate || pubDate;
    const articleSchema: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: meta.h1 || meta.title,
      description: meta.description,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`
      },
      image: [meta.ogImage || `${SITE_URL}/og-image.jpg`],
      inLanguage: 'en-IN',
      datePublished: pubDate,
      dateModified: modDate,
      author: {
        '@type': 'Organization',
        name: 'NewsDarshan Astronomical & Editorial Desk',
        url: `${SITE_URL}/editorial-policy`
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: logoObj
      }
    };
    schemas.push(articleSchema);
  }

  return JSON.stringify(schemas);
}
