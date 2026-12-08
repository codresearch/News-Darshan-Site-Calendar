import React, { useState, useRef, useEffect } from 'react';
import {
  Palette,
  Globe,
  Image as ImageIcon,
  Mail,
  Sparkles,
  Check,
  Save,
  RefreshCw,
  Upload,
  Trash2,
  ShieldCheck,
  Smile,
  ExternalLink,
  Eye,
  Sliders,
  Share2,
  CheckCircle2
} from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';
import { saveSiteBranding, getSiteBranding } from '../../utils/brandingService';
import { CITIES } from '../../data/panchangEngine';
import { SUPPORTED_LANGUAGES } from '../../data/localization';

interface SiteBrandingControlProps {
  onShowNotification: (msg: string) => void;
}

const PRESET_ICONS = ['ॐ', '🕉️', '🚩', '🪔', '☸️', '🌸', '🔱', '☀️', '🌕', '🛕'];

export default function SiteBrandingControl({ onShowNotification }: SiteBrandingControlProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [isSaved, setIsSaved] = useState(false);
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);
  const [isDraggingFavicon, setIsDraggingFavicon] = useState(false);
  const [isDraggingOg, setIsDraggingOg] = useState(false);

  const logoFileInputRef = useRef<HTMLInputElement | null>(null);
  const faviconFileInputRef = useRef<HTMLInputElement | null>(null);
  const ogFileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync state on load
  useEffect(() => {
    setConfig(getAdminMasterConfig());
  }, []);

  // Handle Logo File Upload (File -> Base64 Data URL)
  const handleLogoFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, SVG, WebP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Logo image should be under 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setConfig((prev) => ({ ...prev, logoUrl: dataUrl }));
        onShowNotification('🖼️ Logo image loaded into preview! Click "Save Branding Changes" to apply.');
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Favicon File Upload
  const handleFaviconFileUpload = (file: File) => {
    if (file.size > 1 * 1024 * 1024) {
      alert('Favicon image should be under 1MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setConfig((prev) => ({ ...prev, faviconUrl: dataUrl, faviconEmoji: '' }));
        onShowNotification('✨ Favicon loaded into preview! Click "Save Branding Changes" to apply.');
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle OG Image File Upload
  const handleOgFileUpload = (file: File) => {
    if (file.size > 3 * 1024 * 1024) {
      alert('OG Share image should be under 3MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setConfig((prev) => ({ ...prev, defaultOgImage: dataUrl }));
        onShowNotification('🌐 Social Share (OG) image loaded into preview!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearLogo = () => {
    setConfig((prev) => ({ ...prev, logoUrl: '' }));
    if (logoFileInputRef.current) logoFileInputRef.current.value = '';
  };

  const handleClearFavicon = () => {
    setConfig((prev) => ({ ...prev, faviconUrl: '/favicon.ico', faviconEmoji: '🕉️' }));
    if (faviconFileInputRef.current) faviconFileInputRef.current.value = '';
  };

  const handleClearOg = () => {
    setConfig((prev) => ({
      ...prev,
      defaultOgImage: 'https://images.unsplash.com/photo-1609358905581-e5381612486e?w=1200&auto=format&fit=crop&q=80'
    }));
    if (ogFileInputRef.current) ogFileInputRef.current.value = '';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Save and broadcast master store
    const updatedMaster = saveAdminMasterConfig(config);
    setConfig(updatedMaster);

    // 2. Also ensure branding service is updated
    saveSiteBranding({
      brandName: config.siteName,
      tagline: config.siteTagline,
      customLogoUrl: config.logoUrl,
      logoType: config.logoUrl ? 'image' : 'default',
      faviconUrl: config.faviconUrl,
      faviconEmoji: config.faviconEmoji || '🕉️'
    });

    setIsSaved(true);
    onShowNotification('✅ Site & Branding Settings saved and applied across the entire website!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Action Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Palette className="w-4 h-4" />
            <span>Identity, Theme &amp; Visual Branding</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Site &amp; Branding Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Upload custom logo, favicon icon, configure site title, tagline, header ticker, colors, and social channels.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved & Dispatched Live!' : 'Save Branding Changes'}</span>
        </button>
      </div>

      {/* Live Preview Card */}
      <div className="p-6 bg-gradient-to-br from-amber-50/70 via-stone-50 to-orange-50/40 rounded-3xl border border-amber-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#9A3412] uppercase tracking-wider flex items-center gap-2">
            <Eye className="w-4 h-4" />
            <span>Live Header &amp; Browser Tab Preview</span>
          </h3>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
            Real-Time Sync Active
          </span>
        </div>

        {/* Mock Browser Header */}
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
          {/* Mock Tab */}
          <div className="flex items-center gap-2 bg-stone-100 px-3 py-1.5 rounded-lg max-w-xs border border-stone-200 text-xs">
            <div className="w-4 h-4 rounded flex items-center justify-center text-xs overflow-hidden">
              {config.faviconUrl && config.faviconUrl !== '/favicon.ico' ? (
                <img src={config.faviconUrl} alt="Favicon" className="w-4 h-4 object-contain" />
              ) : (
                <span>{config.faviconEmoji || '🕉️'}</span>
              )}
            </div>
            <span className="font-semibold text-stone-800 truncate">{config.siteName || 'NewsDarshan'}</span>
          </div>

          {/* Mock Top Notice Ticker */}
          {config.headerNotice && (
            <div className="bg-gradient-to-r from-[#991B1B] to-[#9A3412] text-amber-200 px-3 py-1.5 rounded-lg text-xs font-serif text-center font-medium">
              {config.headerNotice}
            </div>
          )}

          {/* Mock Header Brand Block */}
          <div className="flex items-center gap-3 p-2 bg-[#FAF7F2] rounded-xl border border-stone-200">
            {config.logoUrl ? (
              <img src={config.logoUrl} alt="Logo" className="h-9 w-auto object-contain rounded-lg" />
            ) : (
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#9A3412] to-[#E8602E] flex items-center justify-center text-white font-serif font-bold text-lg shadow-xs">
                {config.faviconEmoji || 'ॐ'}
              </div>
            )}
            <div>
              <div className="font-serif font-bold text-stone-900 text-base leading-tight">
                {config.siteName || 'NewsDarshan'}
              </div>
              <div className="text-[11px] text-stone-500 font-sans uppercase tracking-wider font-semibold">
                {config.siteTagline || 'Vedic Calendar & Panchang'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Core Identity & Text */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9A3412]" />
            <span>Site Identity &amp; Titles</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Site Title / Brand Name</label>
            <input
              type="text"
              value={config.siteName}
              onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
              className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="e.g. NewsDarshan (न्यूज दर्शन)"
              required
            />
            <p className="text-[10px] text-stone-500 mt-1">Appears in header, footer, page titles, and schema metadata.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Brand Tagline / Slogan</label>
            <input
              type="text"
              value={config.siteTagline}
              onChange={(e) => setConfig({ ...config, siteTagline: e.target.value })}
              className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="e.g. Authentic Hindu Calendar, Real-Time Panchang & Vedic Astronomy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Header Ticker Notice (Top Bar)</label>
            <input
              type="text"
              value={config.headerNotice}
              onChange={(e) => setConfig({ ...config, headerNotice: e.target.value })}
              className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="e.g. 🕉️ विक्रम संवत २०८३-२०८४ · दृक गणित सूर्य सिद्धांत प्रमाणित पंचांग"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Footer Copyright Notice</label>
            <input
              type="text"
              value={config.footerCopyright}
              onChange={(e) => setConfig({ ...config, footerCopyright: e.target.value })}
              className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="e.g. © 2027 NewsDarshan. All rights reserved."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Default City</label>
              <select
                value={config.defaultCityId}
                onChange={(e) => setConfig({ ...config, defaultCityId: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.state})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Default Language</label>
              <select
                value={config.defaultLanguage}
                onChange={(e) => setConfig({ ...config, defaultLanguage: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 2. Logo & Favicon Image Uploads */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#9A3412]" />
            <span>Logo, Favicon &amp; Image Assets</span>
          </h3>

          {/* Logo Upload Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-700">Brand Logo Image</label>
              {config.logoUrl && (
                <button
                  type="button"
                  onClick={handleClearLogo}
                  className="text-red-600 hover:text-red-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove Logo</span>
                </button>
              )}
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingLogo(true);
              }}
              onDragLeave={() => setIsDraggingLogo(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingLogo(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleLogoFileUpload(file);
              }}
              onClick={() => logoFileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
                isDraggingLogo
                  ? 'border-[#9A3412] bg-amber-50'
                  : 'border-stone-300 hover:border-amber-400 bg-stone-50/50'
              }`}
            >
              <input
                ref={logoFileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleLogoFileUpload(file);
                }}
              />

              {config.logoUrl ? (
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={config.logoUrl}
                    alt="Logo Preview"
                    className="max-h-16 w-auto object-contain rounded-lg border border-stone-200 p-1 bg-white"
                  />
                  <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Logo Loaded (Click to replace)
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1 text-stone-500 py-2">
                  <Upload className="w-6 h-6 text-[#9A3412]" />
                  <span className="text-xs font-bold text-stone-700">
                    Click to Upload Logo or Drag &amp; Drop
                  </span>
                  <span className="text-[10px] text-stone-400">
                    Supports PNG, SVG, JPG, WebP (Max 2MB)
                  </span>
                </div>
              )}
            </div>

            {/* Direct URL input option */}
            <div className="mt-2">
              <input
                type="text"
                value={config.logoUrl}
                onChange={(e) => setConfig({ ...config, logoUrl: e.target.value })}
                className="w-full text-xs font-mono p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                placeholder="Or paste direct image URL (https://...)"
              />
            </div>
          </div>

          {/* Favicon & Icon Box */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-700">Favicon &amp; App Icon</label>
              {config.faviconUrl && config.faviconUrl !== '/favicon.ico' && (
                <button
                  type="button"
                  onClick={handleClearFavicon}
                  className="text-red-600 hover:text-red-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Reset Default</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* File Upload Box */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFavicon(true);
                }}
                onDragLeave={() => setIsDraggingFavicon(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFavicon(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFaviconFileUpload(file);
                }}
                onClick={() => faviconFileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-3 text-center cursor-pointer transition-all ${
                  isDraggingFavicon
                    ? 'border-[#9A3412] bg-amber-50'
                    : 'border-stone-300 hover:border-amber-400 bg-stone-50/50'
                }`}
              >
                <input
                  ref={faviconFileInputRef}
                  type="file"
                  accept="image/x-icon,image/png,image/svg+xml"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFaviconFileUpload(file);
                  }}
                />
                <div className="flex flex-col items-center gap-1 text-stone-500 py-1">
                  <Upload className="w-4 h-4 text-[#9A3412]" />
                  <span className="text-xs font-bold text-stone-700">Upload .ico / .png</span>
                  <span className="text-[10px] text-stone-400">Favicon file</span>
                </div>
              </div>

              {/* Emoji Icon Preset Picker */}
              <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200">
                <span className="block text-[11px] font-bold text-stone-700 mb-1.5">Preset Vedic Icons</span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_ICONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setConfig({ ...config, faviconEmoji: emoji, faviconUrl: '' })}
                      className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center cursor-pointer transition-all ${
                        config.faviconEmoji === emoji && !config.faviconUrl
                          ? 'bg-[#9A3412] text-white scale-110 shadow-xs'
                          : 'bg-white hover:bg-amber-100 border border-stone-200 text-stone-800'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Favicon URL */}
            <input
              type="text"
              value={config.faviconUrl}
              onChange={(e) => setConfig({ ...config, faviconUrl: e.target.value })}
              className="w-full text-xs font-mono p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="Favicon URL (e.g. /favicon.ico or https://...)"
            />
          </div>

          {/* OG Social Share Image */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-700">Default Social Share Card (OG Image)</label>
              {config.defaultOgImage && (
                <button
                  type="button"
                  onClick={handleClearOg}
                  className="text-stone-500 hover:text-stone-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset OG</span>
                </button>
              )}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingOg(true);
              }}
              onDragLeave={() => setIsDraggingOg(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOg(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleOgFileUpload(file);
              }}
              onClick={() => ogFileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-3 text-center cursor-pointer transition-all ${
                isDraggingOg
                  ? 'border-[#9A3412] bg-amber-50'
                  : 'border-stone-300 hover:border-amber-400 bg-stone-50/50'
              }`}
            >
              <input
                ref={ogFileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleOgFileUpload(file);
                }}
              />
              <div className="flex items-center justify-center gap-2 text-stone-600">
                <Upload className="w-4 h-4 text-[#9A3412]" />
                <span className="text-xs font-bold">Upload 1200x630 Social Banner (WhatsApp / Twitter / Facebook)</span>
              </div>
            </div>

            <input
              type="text"
              value={config.defaultOgImage}
              onChange={(e) => setConfig({ ...config, defaultOgImage: e.target.value })}
              className="w-full text-xs font-mono p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              placeholder="OG Share Image URL (https://...)"
            />
          </div>
        </div>

        {/* 3. Theme Colors & Contact */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#9A3412]" />
            <span>Theme Colors &amp; Contact Info</span>
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Primary Color (Saffron/Rust)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.primaryColor || '#9A3412'}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="w-9 h-9 rounded-lg border border-stone-300 cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="w-full text-xs font-mono p-2 rounded-lg border border-stone-300"
                  placeholder="#9A3412"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Accent Color (Gold/Amber)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.accentColor || '#F59E0B'}
                  onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                  className="w-9 h-9 rounded-lg border border-stone-300 cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={config.accentColor}
                  onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                  className="w-full text-xs font-mono p-2 rounded-lg border border-stone-300"
                  placeholder="#F59E0B"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Public Contact Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="email"
                value={config.contactEmail}
                onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                className="w-full text-xs font-medium p-3 pl-9 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                placeholder="newsdarshan.in@gmail.com"
              />
            </div>
          </div>
        </div>

        {/* 4. Social Links */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#9A3412]" />
            <span>Social Media Channels</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">YouTube</label>
              <input
                type="text"
                value={config.socialLinks.youtube}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    socialLinks: { ...config.socialLinks, youtube: e.target.value }
                  })
                }
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-stone-300"
                placeholder="https://youtube.com/@newsdarshan"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Telegram Channel</label>
              <input
                type="text"
                value={config.socialLinks.telegram}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    socialLinks: { ...config.socialLinks, telegram: e.target.value }
                  })
                }
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-stone-300"
                placeholder="https://t.me/newsdarshan"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">WhatsApp Channel</label>
              <input
                type="text"
                value={config.socialLinks.whatsapp}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    socialLinks: { ...config.socialLinks, whatsapp: e.target.value }
                  })
                }
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-stone-300"
                placeholder="https://whatsapp.com/channel/newsdarshan"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">X / Twitter</label>
              <input
                type="text"
                value={config.socialLinks.twitter}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    socialLinks: { ...config.socialLinks, twitter: e.target.value }
                  })
                }
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-stone-300"
                placeholder="https://x.com/newsdarshan"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Save Bar */}
      <div className="p-4 bg-stone-100 rounded-2xl border border-stone-200 flex items-center justify-between">
        <span className="text-xs text-stone-600 font-medium">
          All changes propagate instantly across Header, Footer, and SEO Meta tags.
        </span>
        <button
          type="submit"
          className="px-6 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved & Dispatched Live!' : 'Save Branding Changes'}</span>
        </button>
      </div>
    </form>
  );
}
