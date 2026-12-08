import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE_PATH = path.resolve(__dirname, '../../database/site_data.json');

export interface AppDatabaseSchema {
  settings: {
    adsenseClientId: string;
    adsenseSlotId: string;
    enableTopAd: boolean;
    enableInContentAd: boolean;
    enableFooterAd: boolean;
    enableStickyAnchor: boolean;
    bannerActive: boolean;
    bannerText: string;
    bannerLink: string;
    bannerTheme: string;
    lastUpdated: string;
  };
  branding: {
    logoType: string;
    customLogoUrl: string;
    brandName: string;
    tagline: string;
    iconSymbol: string;
    iconBgGradient: string;
    faviconUrl: string;
    faviconEmoji: string;
    lastUpdated: string;
  };
  masterConfig?: any;
  customFestivals: any[];
  deletedFestivalIds: string[];
  trendingArticles: any[];
  seoRules: any[];
  redirectRules: any[];
  adminAuth: {
    passcode: string;
    updatedAt: string;
  };
  analytics: {
    pageviewsCount: number;
    recentVisits: Array<{
      path: string;
      timestamp: string;
      userAgent?: string;
      ip?: string;
    }>;
  };
}

const DEFAULT_DB: AppDatabaseSchema = {
  settings: {
    adsenseClientId: 'ca-pub-5817841895051108',
    adsenseSlotId: '8029503602',
    enableTopAd: true,
    enableInContentAd: true,
    enableFooterAd: true,
    enableStickyAnchor: false,
    bannerActive: true,
    bannerText: '✨ Chaitra Navratri & Gudi Padwa 2027 Shubh Muhurat & Puja Vidhi updates are now live!',
    bannerLink: '/festivals/2027',
    bannerTheme: 'saffron',
    lastUpdated: new Date().toISOString()
  },
  branding: {
    logoType: 'default',
    customLogoUrl: '',
    brandName: 'NewsDarshan',
    tagline: 'Vedic Calendar & Panchang',
    iconSymbol: 'ॐ',
    iconBgGradient: 'from-[#9A3412] to-[#E8602E]',
    faviconUrl: '',
    faviconEmoji: '🕉️',
    lastUpdated: new Date().toISOString()
  },
  customFestivals: [],
  deletedFestivalIds: [],
  trendingArticles: [],
  seoRules: [],
  redirectRules: [],
  adminAuth: {
    passcode: 'newsdarshan2027',
    updatedAt: new Date().toISOString()
  },
  analytics: {
    pageviewsCount: 1420,
    recentVisits: []
  }
};

let cachedDb: AppDatabaseSchema | null = null;

export function loadDatabase(): AppDatabaseSchema {
  if (cachedDb) return cachedDb;

  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(DB_FILE_PATH)) {
      const content = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(content);
      cachedDb = {
        ...DEFAULT_DB,
        ...parsed,
        settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) },
        branding: { ...DEFAULT_DB.branding, ...(parsed.branding || {}) },
        adminAuth: { ...DEFAULT_DB.adminAuth, ...(parsed.adminAuth || {}) },
        analytics: { ...DEFAULT_DB.analytics, ...(parsed.analytics || {}) }
      };
      return cachedDb!;
    }
  } catch (err) {
    console.error('Failed reading site_data.json, creating initial default:', err);
  }

  cachedDb = JSON.parse(JSON.stringify(DEFAULT_DB));
  saveDatabase(cachedDb!);
  return cachedDb!;
}

export function saveDatabase(data: AppDatabaseSchema): void {
  try {
    cachedDb = data;
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed writing site_data.json:', err);
  }
}
