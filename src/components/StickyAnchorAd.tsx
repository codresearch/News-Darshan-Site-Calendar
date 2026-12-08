import React, { useState, useEffect } from 'react';
import { getSiteSettings, SiteSettings } from '../utils/siteSettingsService';
import AdSlot from './AdSlot';
import { X } from 'lucide-react';

export default function StickyAnchorAd() {
  const [settings, setSettings] = useState<SiteSettings>(getSiteSettings);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getSiteSettings());
    };
    window.addEventListener('nd_adsense_updated', handleUpdate);
    window.addEventListener('nd_settings_updated', handleUpdate);
    window.addEventListener('nd_admin_dispatched', handleUpdate);
    return () => {
      window.removeEventListener('nd_adsense_updated', handleUpdate);
      window.removeEventListener('nd_settings_updated', handleUpdate);
      window.removeEventListener('nd_admin_dispatched', handleUpdate);
    };
  }, []);

  const isAdmin = typeof window !== 'undefined' && (window.location.pathname.startsWith('/admin') || window.location.pathname === '/admin');
  if (!settings.enableStickyAnchor || closed || isAdmin) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-300 shadow-2xl p-2 flex flex-col items-center no-print">
      <div className="w-full max-w-4xl flex items-center justify-between px-2 mb-1">
        <span className="text-[9px] uppercase tracking-wider font-mono text-stone-400">
          Sponsored Link · NewsDarshan
        </span>
        <button
          type="button"
          onClick={() => setClosed(true)}
          className="text-stone-400 hover:text-stone-700 p-0.5 rounded text-xs font-mono flex items-center gap-1"
          aria-label="Close advertisement"
        >
          <X className="w-3.5 h-3.5" />
          <span className="text-[10px]">Close</span>
        </button>
      </div>

      <div className="w-full max-w-2xl min-h-[50px] max-h-[90px] flex items-center justify-center overflow-hidden">
        <AdSlot
          type="top"
          adClient={settings.adsenseClientId}
          adSlot={settings.adsenseSlotId}
          className="my-0"
        />
      </div>
    </div>
  );
}
