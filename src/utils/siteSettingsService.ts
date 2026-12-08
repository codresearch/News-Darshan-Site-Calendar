export interface SiteSettings {
  // AdSense
  adsenseClientId: string;
  adsenseSlotId: string;
  enableTopAd: boolean;
  enableInContentAd: boolean;
  enableFooterAd: boolean;
  enableStickyAnchor: boolean;

  // Announcement Banner
  bannerActive: boolean;
  bannerText: string;
  bannerLink: string;
  bannerTheme: 'saffron' | 'gold' | 'crimson' | 'emerald' | 'midnight';

  // System & Custom Scripts
  headerNotice?: string;
  customHeadScript?: string;
  lastUpdated: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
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
};

const SETTINGS_STORAGE_KEY = 'nd_site_settings_v2';

export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SITE_SETTINGS;

  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(raw) };
    }

    // Backwards compatibility with previous keys
    const legacyClient = localStorage.getItem('nd_adsense_client');
    const legacySlot = localStorage.getItem('nd_adsense_slot');
    const legacyTopAd = localStorage.getItem('nd_ad_top');
    const legacyInContent = localStorage.getItem('nd_ad_incontent');
    const legacyFooter = localStorage.getItem('nd_ad_footer');
    const legacySticky = localStorage.getItem('nd_ad_sticky');
    const legacyBannerActive = localStorage.getItem('nd_banner_active');
    const legacyBannerText = localStorage.getItem('nd_banner_text');
    const legacyBannerLink = localStorage.getItem('nd_banner_link');

    const migrated: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      ...(legacyClient ? { adsenseClientId: legacyClient } : {}),
      ...(legacySlot ? { adsenseSlotId: legacySlot } : {}),
      ...(legacyTopAd !== null ? { enableTopAd: legacyTopAd !== 'false' } : {}),
      ...(legacyInContent !== null ? { enableInContentAd: legacyInContent !== 'false' } : {}),
      ...(legacyFooter !== null ? { enableFooterAd: legacyFooter !== 'false' } : {}),
      ...(legacySticky !== null ? { enableStickyAnchor: legacySticky === 'true' } : {}),
      ...(legacyBannerActive !== null ? { bannerActive: legacyBannerActive === 'true' } : {}),
      ...(legacyBannerText ? { bannerText: legacyBannerText } : {}),
      ...(legacyBannerLink ? { bannerLink: legacyBannerLink } : {})
    };

    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function saveSiteSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = getSiteSettings();
  const merged: SiteSettings = {
    ...current,
    ...updates,
    lastUpdated: new Date().toISOString()
  };

  if (typeof window !== 'undefined') {
    // 1. Save to local storage
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));

    // Keep legacy keys in sync for backwards compatibility
    localStorage.setItem('nd_adsense_client', merged.adsenseClientId);
    localStorage.setItem('nd_adsense_slot', merged.adsenseSlotId);
    localStorage.setItem('nd_ad_top', merged.enableTopAd ? 'true' : 'false');
    localStorage.setItem('nd_ad_incontent', merged.enableInContentAd ? 'true' : 'false');
    localStorage.setItem('nd_ad_footer', merged.enableFooterAd ? 'true' : 'false');
    localStorage.setItem('nd_ad_sticky', merged.enableStickyAnchor ? 'true' : 'false');
    localStorage.setItem('nd_banner_active', merged.bannerActive ? 'true' : 'false');
    localStorage.setItem('nd_banner_text', merged.bannerText);
    localStorage.setItem('nd_banner_link', merged.bannerLink);

    // 2. Dispatch events for real-time reactivity
    window.dispatchEvent(new CustomEvent('nd_settings_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_banner_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_adsense_updated', { detail: merged }));
    window.dispatchEvent(new CustomEvent('nd_admin_dispatched', { detail: merged }));
  }

  // 3. Persist to Express backend
  try {
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: merged })
    });
  } catch (err) {
    console.debug('Server sync fallback to local cache:', err);
  }

  return merged;
}

// Initial sync on app load from server
export async function syncSettingsFromServer(): Promise<SiteSettings> {
  try {
    const local = getSiteSettings();
    const res = await fetch('/api/site/settings');
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && data.data) {
        const serverData = data.data;
        const serverTime = new Date(serverData.lastUpdated || 0).getTime();
        const localTime = new Date(local.lastUpdated || 0).getTime();

        if (serverTime > localTime && serverData.bannerText !== undefined) {
          const merged = { ...local, ...serverData };
          if (typeof window !== 'undefined') {
            localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
            window.dispatchEvent(new CustomEvent('nd_settings_updated', { detail: merged }));
            window.dispatchEvent(new CustomEvent('nd_banner_updated', { detail: merged }));
            window.dispatchEvent(new CustomEvent('nd_adsense_updated', { detail: merged }));
          }
          return merged;
        } else if (localTime > serverTime && localTime > 0) {
          fetch('/api/admin/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ settings: local })
          }).catch(() => {});
        }
      }
    }
  } catch {
    // Offline or server not responding
  }
  return getSiteSettings();
}
