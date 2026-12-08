/**
 * NewsDarshan Master Admin Store & Data Synchronization Service
 * Handles persistence, live broadcasting, and default state for all 20 Admin Modules.
 */

import { saveSiteBranding } from './brandingService';
import { saveSiteSettings } from './siteSettingsService';
import { saveGoogleIndexingConfig, saveBingIndexNowConfig } from './instantIndexingService';

export interface HomepageSectionConfig {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
}

export interface AdminMasterConfig {
  // 1. Site & Branding
  siteName: string;
  siteTagline: string;
  logoUrl: string;
  faviconUrl: string;
  faviconEmoji: string;
  headerNotice: string;
  footerCopyright: string;
  primaryColor: string;
  accentColor: string;
  contactEmail: string;
  defaultLanguage: string;
  defaultCityId: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    youtube: string;
    telegram: string;
    whatsapp: string;
  };

  // 2. Homepage Control
  heroTitle: string;
  heroDescription: string;
  authorityBadgeText: string;
  homepageSections: HomepageSectionConfig[];

  // 3. AdSense Configuration
  adsenseClientId: string;
  adsenseSlotId: string;
  enableTopAd: boolean;
  enableInContentAd: boolean;
  enableFooterAd: boolean;
  enableStickyAnchor: boolean;
  disabledPages: string[];

  // 4. Announcements & Banners
  bannerActive: boolean;
  bannerText: string;
  bannerLink: string;
  bannerTheme: 'saffron' | 'gold' | 'crimson' | 'emerald' | 'midnight';
  bannerShowOnMobile: boolean;
  bannerShowOnDesktop: boolean;
  bannerStartDate: string;
  bannerEndDate: string;

  // 5. SEO & Indexing (Dedicated Google vs Bing IndexNow keys)
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  canonicalBaseUrl: string;
  googleSearchConsoleVerification: string;
  googleIndexingServiceAccountJson: string;
  bingWebmasterKey: string;
  bingIndexNowApiKey: string;
  bingIndexNowKeyLocation: string;
  bingIndexNowHost: string;
  googleAnalyticsId: string;
  enableAutoIndexNow: boolean;
  robotsTxtContent: string;
  defaultOgImage: string;
  twitterHandle: string;

  // 6. Tools Management
  toolsStatus: {
    panchang: boolean;
    choghadiya: boolean;
    kundliMilan: boolean;
    sadeSati: boolean;
    tithiFinder: boolean;
    nakshatraFinder: boolean;
    babyNames: boolean;
    sunVisualization: boolean;
    moonPhase: boolean;
    ageCalculator: boolean;
  };

  // 7. Security & Users
  maintenanceMode: boolean;
  require2FA: boolean;
  sessionTimeoutMinutes: number;
  adminUsers: Array<{
    id: string;
    name: string;
    email: string;
    role: 'Super Admin' | 'Editor' | 'SEO Manager' | 'Content Manager';
    lastLogin: string;
    status: 'Active' | 'Suspended';
  }>;

  // 8. Notifications
  pushEnabled: boolean;
  pushSubscriberCount: number;
  autoFestivalAlerts: boolean;
  dailyPanchangPush: boolean;

  // 9. Astronomy & Sun Settings
  astronomySettings: {
    defaultView: 'both' | 'sun' | 'moon';
    showSkyGraphicByDefault: boolean;
    twilightAngle: number;
    elevationOffset: number;
  };

  // 10. Global Settings
  timezone: string;
  dateFormat: string;
  currency: string;
  lastUpdated: string;
}

export const DEFAULT_ADMIN_MASTER_CONFIG: AdminMasterConfig = {
  siteName: 'NewsDarshan (न्यूज दर्शन)',
  siteTagline: 'Authentic Hindu Calendar, Real-Time Panchang & Vedic Astronomy',
  logoUrl: '',
  faviconUrl: '/favicon.ico',
  faviconEmoji: '🕉️',
  headerNotice: '🕉️ विक्रम संवत २०८३-२०८४ · दृक गणित सूर्य सिद्धांत प्रमाणित पंचांग',
  footerCopyright: '© 2027 NewsDarshan. All rights reserved. Drigganita Certified Vedic Ephemeris.',
  primaryColor: '#9A3412',
  accentColor: '#F59E0B',
  contactEmail: 'newsdarshan.in@gmail.com',
  defaultLanguage: 'en',
  defaultCityId: 'delhi',
  socialLinks: {
    facebook: 'https://facebook.com/newsdarshan',
    twitter: 'https://x.com/newsdarshan',
    instagram: 'https://instagram.com/newsdarshan',
    youtube: 'https://youtube.com/@newsdarshan',
    telegram: 'https://t.me/newsdarshan',
    whatsapp: 'https://whatsapp.com/channel/newsdarshan'
  },

  heroTitle: 'Hindu Calendar 2027 & Daily Panchang',
  heroDescription: 'Complete 12-month Hindu Calendar 2027, Real-Time Panchang, Choghadiya, Regional Traditions, Festivals, Vrat, Shubh Muhurat, Famous Temples Opening Timings & Aarti, and Vedic Kundli Tools.',
  authorityBadgeText: 'Vedic Ephemeris · Drigganita Surya Siddhanta Certified',
  homepageSections: [
    { id: 'hero', name: '1. H1 Hero & Authority', enabled: true, order: 1 },
    { id: 'today', name: "2. Today's Live Panchang Snapshot", enabled: true, order: 2 },
    { id: 'quicklinks', name: '3. Quick Links Row', enabled: true, order: 3 },
    { id: 'milestones', name: '4. Upcoming Festivals & Purnima Widget', enabled: true, order: 4 },
    { id: 'monthly_links', name: '5. Hindu Calendar 2027 Monthly Cards', enabled: true, order: 5 },
    { id: 'celestial', name: '6. Live Astronomical Sun & Moon Horizon', enabled: true, order: 6 },
    { id: 'rashifal', name: "7. Today's Rashifal & Horoscope", enabled: true, order: 7 },
    { id: 'vrats', name: '8. Vrat & Fasting Directory', enabled: true, order: 8 },
    { id: 'tools', name: '9. Vedic Astrology & Panchang Tools', enabled: true, order: 9 },
    { id: 'temples', name: '10. Famous Hindu Temples & Timings', enabled: true, order: 10 },
    { id: 'guides', name: '11. Vedic Guides & Articles', enabled: true, order: 11 },
    { id: 'regional', name: '12. Cultural & Regional Heritage (11 Traditions)', enabled: true, order: 12 },
    { id: 'nri_cities', name: '13. Global Hindu Diaspora & NRI City Panchang', enabled: true, order: 13 },
    { id: 'about_faq', name: '14. Educational E-E-A-T & FAQ Schema', enabled: true, order: 14 }
  ],

  adsenseClientId: 'ca-pub-5817841895051108',
  adsenseSlotId: '8029503602',
  enableTopAd: true,
  enableInContentAd: true,
  enableFooterAd: true,
  enableStickyAnchor: false,
  disabledPages: ['/admin', '/privacy', '/terms'],

  bannerActive: true,
  bannerText: '✨ Chaitra Navratri & Gudi Padwa 2027 Shubh Muhurat & Puja Vidhi updates are now live!',
  bannerLink: '/festivals/2027',
  bannerTheme: 'saffron',
  bannerShowOnMobile: true,
  bannerShowOnDesktop: true,
  bannerStartDate: '2027-01-01',
  bannerEndDate: '2027-12-31',

  defaultMetaTitle: 'Hindu Calendar 2027, Daily Panchang & Shubh Muhurat – NewsDarshan',
  defaultMetaDescription: 'Complete Hindu Calendar 2027 with accurate daily Panchang, Tithi, Nakshatra, Choghadiya, Vrats, Ekadashi, Purnima, Amavasya dates and Shubh Muhurat.',
  canonicalBaseUrl: 'https://www.newsdarshan.in',
  googleSearchConsoleVerification: 'google-site-verification=nd_verify_prod_2027',
  googleIndexingServiceAccountJson: '',
  bingWebmasterKey: 'MS_VERIFY_NEWSDARSHAN_2027',
  bingIndexNowApiKey: '3a9f8b72c4e14d69a2d83f71c459810b',
  bingIndexNowKeyLocation: 'https://www.newsdarshan.in/3a9f8b72c4e14d69a2d83f71c459810b.txt',
  bingIndexNowHost: 'api.indexnow.org',
  googleAnalyticsId: 'G-NEWSDARSHAN2027',
  enableAutoIndexNow: true,
  robotsTxtContent: "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://www.newsdarshan.in/sitemap.xml",
  defaultOgImage: 'https://images.unsplash.com/photo-1609358905581-e5381612486e?w=1200&auto=format&fit=crop&q=80',
  twitterHandle: '@NewsDarshan',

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
      id: 'usr_1',
      name: 'Super Administrator',
      email: 'newsdarshan.in@gmail.com',
      role: 'Super Admin',
      lastLogin: 'Just now',
      status: 'Active'
    },
    {
      id: 'usr_2',
      name: 'Vedic Content Lead',
      email: 'editor@newsdarshan.in',
      role: 'Editor',
      lastLogin: 'Today, 04:15 AM',
      status: 'Active'
    },
    {
      id: 'usr_3',
      name: 'SEO & Growth Manager',
      email: 'seo@newsdarshan.in',
      role: 'SEO Manager',
      lastLogin: 'Yesterday',
      status: 'Active'
    }
  ],

  pushEnabled: true,
  pushSubscriberCount: 48920,
  autoFestivalAlerts: true,
  dailyPanchangPush: true,

  astronomySettings: {
    defaultView: 'both',
    showSkyGraphicByDefault: true,
    twilightAngle: 6.0,
    elevationOffset: 0.0
  },

  timezone: 'Asia/Kolkata (IST +5:30)',
  dateFormat: 'DD/MM/YYYY',
  currency: 'INR (₹)',
  lastUpdated: new Date().toISOString()
};

const MASTER_STORE_KEY = 'nd_admin_master_v3';

export function getAdminMasterConfig(): AdminMasterConfig {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_MASTER_CONFIG;

  try {
    const raw = localStorage.getItem(MASTER_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_ADMIN_MASTER_CONFIG, ...parsed };
    }
    return DEFAULT_ADMIN_MASTER_CONFIG;
  } catch {
    return DEFAULT_ADMIN_MASTER_CONFIG;
  }
}

export function saveAdminMasterConfig(updates: Partial<AdminMasterConfig>): AdminMasterConfig {
  const current = getAdminMasterConfig();
  const merged: AdminMasterConfig = {
    ...current,
    ...updates,
    lastUpdated: new Date().toISOString()
  };

  if (typeof window !== 'undefined') {
    // 1. Save master store
    localStorage.setItem(MASTER_STORE_KEY, JSON.stringify(merged));

    // 2. Synchronize Site Branding service
    try {
      saveSiteBranding({
        brandName: merged.siteName,
        tagline: merged.siteTagline,
        customLogoUrl: merged.logoUrl,
        logoType: merged.logoUrl ? 'image' : 'default',
        faviconUrl: merged.faviconUrl,
        faviconEmoji: merged.faviconEmoji || '🕉️'
      });
    } catch {}

    // 3. Synchronize Site Settings service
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

    // 4. Synchronize Google & Bing IndexNow configs
    try {
      if (merged.googleIndexingServiceAccountJson !== undefined) {
        saveGoogleIndexingConfig(merged.googleIndexingServiceAccountJson);
      }
      if (merged.bingIndexNowApiKey || merged.bingIndexNowKeyLocation || merged.bingWebmasterKey) {
        saveBingIndexNowConfig({
          apiKey: merged.bingIndexNowApiKey,
          keyLocation: merged.bingIndexNowKeyLocation,
          host: merged.bingIndexNowHost || 'api.indexnow.org',
          bingWebmasterKey: merged.bingWebmasterKey,
          autoIndexEnabled: merged.enableAutoIndexNow
        });
      }
    } catch {}

    // 5. Update Favicon in document head
    try {
      let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      if (merged.faviconUrl && merged.faviconUrl.trim()) {
        link.href = merged.faviconUrl.trim();
      } else if (merged.faviconEmoji) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${merged.faviconEmoji}</text></svg>`;
        link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
      }
    } catch {}

    // 6. Broadcast window events across all components
    window.dispatchEvent(new CustomEvent('nd_admin_master_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_branding_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_settings_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_admin_dispatched', { detail: merged }));
  }

  // 7. Persist to Express / PHP backend
  try {
    fetch('/api/admin/master', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ masterConfig: merged })
    }).catch(() => {});

    fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
          logoType: merged.logoUrl ? 'image' : 'default',
          customLogoUrl: merged.logoUrl,
          brandName: merged.siteName,
          tagline: merged.siteTagline,
          faviconUrl: merged.faviconUrl,
          faviconEmoji: merged.faviconEmoji || '🕉️'
        }
      })
    }).catch(() => {});
  } catch (err) {
    console.debug('Backend sync fallback:', err);
  }

  return merged;
}

// Initial sync on app load from server database
export async function syncMasterConfigFromServer(): Promise<AdminMasterConfig> {
  try {
    const local = getAdminMasterConfig();
    const res = await fetch('/api/site/master');
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && data.data) {
        const serverData = data.data;
        const serverTime = new Date(serverData.lastUpdated || 0).getTime();
        const localTime = new Date(local.lastUpdated || 0).getTime();

        // Only adopt server data if server has explicitly newer timestamp
        if (serverTime > localTime && serverData.siteName) {
          const merged: AdminMasterConfig = { ...local, ...serverData };
          if (typeof window !== 'undefined') {
            localStorage.setItem(MASTER_STORE_KEY, JSON.stringify(merged));
            window.dispatchEvent(new CustomEvent('nd_admin_master_updated', { detail: merged }));
            window.dispatchEvent(new CustomEvent('nd_branding_updated', { detail: merged }));
            window.dispatchEvent(new CustomEvent('nd_settings_updated', { detail: merged }));
          }
          return merged;
        } else if (localTime > serverTime && localTime > 0) {
          // If local store is newer, sync to server in background without blocking UI
          fetch('/api/admin/master', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ masterConfig: local })
          }).catch(() => {});
        }
      }
    }
  } catch {
    // Offline or server not responding
  }
  return getAdminMasterConfig();
}
