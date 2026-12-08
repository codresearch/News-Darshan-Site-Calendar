import React, { useState, useEffect } from 'react';
import { getSiteSettings, SiteSettings } from '../utils/siteSettingsService';
import { Bell, Sparkles, ChevronRight, X } from 'lucide-react';

interface GlobalAnnouncementBarProps {
  onNavigate: (path: string) => void;
}

export default function GlobalAnnouncementBar({ onNavigate }: GlobalAnnouncementBarProps) {
  const [settings, setSettings] = useState<SiteSettings>(getSiteSettings);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      const fresh = getSiteSettings();
      setSettings(fresh);
      setDismissed(false); // Re-show on fresh updates from admin
    };

    window.addEventListener('nd_settings_updated', handleUpdate);
    window.addEventListener('nd_banner_updated', handleUpdate);
    window.addEventListener('nd_admin_dispatched', handleUpdate);

    return () => {
      window.removeEventListener('nd_settings_updated', handleUpdate);
      window.removeEventListener('nd_banner_updated', handleUpdate);
      window.removeEventListener('nd_admin_dispatched', handleUpdate);
    };
  }, []);

  if (!settings.bannerActive || dismissed || !settings.bannerText.trim()) {
    return null;
  }

  const themeStyles: Record<string, { bg: string; border: string; text: string; badge: string; btn: string }> = {
    saffron: {
      bg: 'bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#9A3412]',
      border: 'border-b border-amber-600/50',
      text: 'text-white',
      badge: 'bg-amber-400/20 text-amber-200 border border-amber-400/30',
      btn: 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
    },
    gold: {
      bg: 'bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600',
      border: 'border-b border-yellow-400/60',
      text: 'text-stone-950 font-semibold',
      badge: 'bg-stone-950/20 text-stone-950 border border-stone-950/30',
      btn: 'bg-stone-950/15 hover:bg-stone-950/25 text-stone-950 border border-stone-950/20'
    },
    crimson: {
      bg: 'bg-gradient-to-r from-rose-900 via-red-800 to-rose-950',
      border: 'border-b border-rose-500/50',
      text: 'text-white',
      badge: 'bg-rose-400/20 text-rose-200 border border-rose-400/30',
      btn: 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
    },
    emerald: {
      bg: 'bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950',
      border: 'border-b border-emerald-500/50',
      text: 'text-white',
      badge: 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30',
      btn: 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
    },
    midnight: {
      bg: 'bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950',
      border: 'border-b border-amber-500/40',
      text: 'text-amber-100',
      badge: 'bg-amber-500/20 text-amber-300 border border-amber-400/30',
      btn: 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30'
    }
  };

  const currentTheme = themeStyles[settings.bannerTheme] || themeStyles.saffron;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (settings.bannerLink) {
      onNavigate(settings.bannerLink);
    }
  };

  return (
    <div
      role="banner"
      aria-label="Announcement"
      className={`relative z-40 w-full py-2.5 px-4 shadow-sm transition-all duration-300 ${currentTheme.bg} ${currentTheme.border} ${currentTheme.text}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex-1 flex items-center justify-center sm:justify-start gap-2 sm:gap-3 flex-wrap text-center sm:text-left">
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider ${currentTheme.badge}`}>
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            <span>Sacred Notice</span>
          </span>

          <span className="font-serif tracking-wide drop-shadow-2xs">
            {settings.bannerText}
          </span>

          {settings.bannerLink && (
            <a
              href={settings.bannerLink}
              onClick={handleClick}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all shadow-2xs hover:scale-105 active:scale-95 ${currentTheme.btn}`}
            >
              <span>Explore</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss banner"
          className="p-1 rounded-md hover:bg-black/20 text-white/80 hover:text-white transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
