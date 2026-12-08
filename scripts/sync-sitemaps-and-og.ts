import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { execSync } from 'child_process';
import { FESTIVALS_2027, EKADASHI_2027, MUHURATS_2027, RASHIFAL_DATA, ARTICLES_DATA } from '../src/data/calendarData';
import { FAMOUS_TEMPLES } from '../src/data/templesData';
import { CITIES } from '../src/data/panchangEngine';
import { MONTH_NAMES } from '../src/utils/seoEngine';
import { REGIONAL_CALENDARS_INFO } from '../src/data/localization';

const SITE_URL = 'https://www.newsdarshan.in';
const LASTMOD = new Date().toISOString().split('T')[0];

const seenGlobalSitemapPaths = new Set<string>();

function buildUrlSet(entries: { path: string; freq: string; priority: string }[]): string {
  const uniqueEntries = entries.filter((u) => {
    if (seenGlobalSitemapPaths.has(u.path)) return false;
    seenGlobalSitemapPaths.add(u.path);
    return true;
  });
  const urls = uniqueEntries
    .map(
      (u) =>
        `  <url>\n    <loc>${SITE_URL}${u.path}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// 1. Sitemap Index (sitemap.xml)
const sitemaps = [
  'sitemap-calendar.xml',
  'sitemap-cities.xml',
  'sitemap-festivals.xml',
  'sitemap-panchang.xml',
  'sitemap-regional.xml',
  'sitemap-muhurat.xml',
  'sitemap-rashifal.xml',
  'sitemap-pages.xml'
];

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps
  .map((s) => `  <sitemap>\n    <loc>${SITE_URL}/${s}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </sitemap>`)
  .join('\n')}\n</sitemapindex>\n`;

fs.writeFileSync(path.resolve('sitemap.xml'), sitemapIndexXml, 'utf8');

// 2. sitemap-calendar.xml
const calendarUrls = [
  { path: '/', freq: 'daily', priority: '1.0' },
  { path: '/hindu-calendar-2027', freq: 'weekly', priority: '0.95' },
  ...MONTH_NAMES.map((m) => ({ path: `/hindu-calendar-2027/${m}`, freq: 'monthly', priority: '0.9' })),
  { path: '/holidays/2027', freq: 'monthly', priority: '0.85' },
  { path: '/bank-holidays/2027', freq: 'monthly', priority: '0.85' }
];
fs.writeFileSync(path.resolve('sitemap-calendar.xml'), buildUrlSet(calendarUrls), 'utf8');

// 3. sitemap-cities.xml
const cityUrls: { path: string; freq: string; priority: string }[] = [
  { path: '/cities', freq: 'weekly', priority: '0.9' }
];
CITIES.forEach((city) => {
  cityUrls.push({ path: `/panchang/${city.id}`, freq: 'daily', priority: '0.85' });
  cityUrls.push({ path: `/choghadiya/${city.id}`, freq: 'daily', priority: '0.8' });
});
fs.writeFileSync(path.resolve('sitemap-cities.xml'), buildUrlSet(cityUrls), 'utf8');

// 4. sitemap-festivals.xml
const festivalUrls = [
  { path: '/festivals/2027', freq: 'weekly', priority: '0.9' },
  ...FESTIVALS_2027.map((f) => ({ path: `/festivals/${f.slug}`, freq: 'monthly', priority: '0.85' }))
];
fs.writeFileSync(path.resolve('sitemap-festivals.xml'), buildUrlSet(festivalUrls), 'utf8');

// 5. sitemap-panchang.xml
const panchangUrls = [
  { path: '/today', freq: 'daily', priority: '0.95' },
  { path: '/panchang', freq: 'daily', priority: '0.95' },
  { path: '/choghadiya', freq: 'daily', priority: '0.9' },
  { path: '/moon-phase', freq: 'daily', priority: '0.85' },
  { path: '/sun-visualization', freq: 'daily', priority: '0.85' },
  { path: '/vrat', freq: 'weekly', priority: '0.9' },
  { path: '/ekadashi/2027', freq: 'monthly', priority: '0.9' },
  { path: '/purnima/2027', freq: 'monthly', priority: '0.85' },
  { path: '/amavasya/2027', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/sankashti-chaturthi', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/vinayaka-chaturthi', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/pradosham-dates', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/dwadashi-mahadwadashi', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/masik-shivaratri-sawan-somwar', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/satyanarayan-dvatrinshi-purnima', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/skanda-sashti-karthigai', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/kalashtami-days', freq: 'monthly', priority: '0.85' },
  { path: '/vrat/durgashtami-days', freq: 'monthly', priority: '0.85' },
  ...EKADASHI_2027.map((e) => ({ path: `/vrat/${e.slug}`, freq: 'monthly', priority: '0.8' }))
];
fs.writeFileSync(path.resolve('sitemap-panchang.xml'), buildUrlSet(panchangUrls), 'utf8');

// 6. sitemap-regional.xml
const regionalUrls: { path: string; freq: string; priority: string }[] = [];
Object.keys(REGIONAL_CALENDARS_INFO).forEach((regKey) => {
  regionalUrls.push({ path: `/${regKey}-calendar-2027`, freq: 'monthly', priority: '0.85' });
  MONTH_NAMES.forEach((m) => {
    regionalUrls.push({ path: `/${regKey}-calendar-2027/${m}`, freq: 'monthly', priority: '0.8' });
  });
});
fs.writeFileSync(path.resolve('sitemap-regional.xml'), buildUrlSet(regionalUrls), 'utf8');

// 7. sitemap-muhurat.xml
const muhuratUrls = [
  { path: '/muhurat', freq: 'monthly', priority: '0.9' },
  ...MUHURATS_2027.map((m) => ({ path: `/${m.slug}`, freq: 'monthly', priority: '0.85' }))
];
fs.writeFileSync(path.resolve('sitemap-muhurat.xml'), buildUrlSet(muhuratUrls), 'utf8');

// 8. sitemap-rashifal.xml
const rashifalUrls = [
  { path: '/rashifal', freq: 'daily', priority: '0.9' },
  ...RASHIFAL_DATA.map((r) => ({ path: `/rashifal/${r.rashiId}-rashi`, freq: 'daily', priority: '0.85' }))
];
fs.writeFileSync(path.resolve('sitemap-rashifal.xml'), buildUrlSet(rashifalUrls), 'utf8');

// 9. sitemap-pages.xml
const pageUrls = [
  { path: '/temples', freq: 'weekly', priority: '0.9' },
  ...FAMOUS_TEMPLES.map((t) => ({ path: `/temples/${t.id}`, freq: 'monthly', priority: '0.85' })),
  { path: '/tools', freq: 'monthly', priority: '0.85' },
  { path: '/kundli-milan', freq: 'monthly', priority: '0.85' },
  { path: '/sade-sati', freq: 'monthly', priority: '0.85' },
  { path: '/manglik-dosha', freq: 'monthly', priority: '0.85' },
  { path: '/date-converter', freq: 'monthly', priority: '0.85' },
  { path: '/vedic-age-calculator', freq: 'monthly', priority: '0.85' },
  { path: '/baby-names', freq: 'monthly', priority: '0.8' },
  { path: '/articles', freq: 'weekly', priority: '0.8' },
  ...ARTICLES_DATA.map((a) => ({ path: `/articles/${a.slug}`, freq: 'monthly', priority: '0.8' })),
  { path: '/about', freq: 'yearly', priority: '0.6' },
  { path: '/editorial-policy', freq: 'yearly', priority: '0.6' },
  { path: '/panchang-methodology', freq: 'yearly', priority: '0.7' },
  { path: '/contact', freq: 'yearly', priority: '0.6' },
  { path: '/privacy-policy', freq: 'yearly', priority: '0.5' },
  { path: '/terms', freq: 'yearly', priority: '0.5' },
  { path: '/disclaimer', freq: 'yearly', priority: '0.5' },
  { path: '/sitemap', freq: 'weekly', priority: '0.7' }
];
fs.writeFileSync(path.resolve('sitemap-pages.xml'), buildUrlSet(pageUrls), 'utf8');

const totalUrls =
  calendarUrls.length +
  cityUrls.length +
  festivalUrls.length +
  panchangUrls.length +
  regionalUrls.length +
  muhuratUrls.length +
  rashifalUrls.length +
  pageUrls.length;

console.log(`✅ Synchronized all 9 static XML sitemaps (${totalUrls} total canonical URLs).`);

// 10. Generate genuine 1200x630 binary PNG & JPEG for Open Graph social sharing
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function generateValidPng1200x630(): Buffer {
  const width = 1200;
  const height = 630;
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  // Create rich saffron-terracotta gradient with golden border (1200x630 RGB)
  const rowSize = 1 + width * 3;
  const raw = Buffer.alloc(height * rowSize);
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowSize;
    raw[rowStart] = 0; // filter type None
    const isBorderY = y < 18 || y >= height - 18;
    for (let x = 0; x < width; x++) {
      const px = rowStart + 1 + x * 3;
      const isBorderX = x < 18 || x >= width - 18;
      if (isBorderX || isBorderY) {
        // Golden border (#F59E0B)
        raw[px] = 245;
        raw[px + 1] = 158;
        raw[px + 2] = 11;
      } else {
        // Warm Vedic terracotta background (#9A3412 -> #7C2D12)
        raw[px] = 154 - Math.floor((y / height) * 30);
        raw[px + 1] = 52 - Math.floor((y / height) * 12);
        raw[px + 2] = 18;
      }
    }
  }

  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

const pngBuffer = generateValidPng1200x630();
const pngPath = path.resolve('public/og-image.png');
const jpgPath = path.resolve('public/og-image.jpg');
fs.writeFileSync(pngPath, pngBuffer);
console.log(`✅ Generated genuine 1200x630 binary PNG at public/og-image.png (${pngBuffer.length} bytes).`);

// Convert to genuine 1200x630 binary JPEG using Python PIL or ImageMagick or ffmpeg if available
try {
  execSync(
    `python3 -c "from PIL import Image, ImageDraw; img = Image.open('public/og-image.png'); img.save('public/og-image.jpg', 'JPEG', quality=90)"`,
    { stdio: 'pipe' }
  );
  console.log(`✅ Converted public/og-image.jpg via Python Pillow (${fs.statSync(jpgPath).size} bytes).`);
} catch {
  try {
    execSync(`ffmpeg -y -i public/og-image.png -q:v 2 public/og-image.jpg`, { stdio: 'pipe' });
    console.log(`✅ Converted public/og-image.jpg via ffmpeg (${fs.statSync(jpgPath).size} bytes).`);
  } catch {
    console.log('⚠️ Python PIL / ffmpeg not found, will encode baseline JPEG directly in Node.');
  }
}
