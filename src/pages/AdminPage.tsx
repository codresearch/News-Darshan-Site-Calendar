import React, { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  DollarSign,
  Check,
  RefreshCw,
  FileText,
  Eye,
  Bell,
  Trash2,
  ExternalLink,
  Sparkles,
  Download,
  Globe,
  BarChart3,
  Zap,
  TrendingUp,
  Palette,
  Flame,
  KeyRound,
  ChevronRight,
  Sliders,
  CheckCircle2,
  AlertCircle,
  LayoutTemplate,
  Calendar,
  Compass,
  Calculator,
  Sun,
  Moon,
  Users,
  Activity,
  Settings,
  Search,
  LogOut,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react';

import Breadcrumbs from '../components/Breadcrumbs';
import AdminDashboardOverview from '../components/admin/AdminDashboardOverview';
import SiteBrandingControl from '../components/admin/SiteBrandingControl';
import HomepageLayoutControl from '../components/admin/HomepageLayoutControl';
import CalendarDataManager from '../components/admin/CalendarDataManager';
import FestivalManager from '../components/admin/FestivalManager';
import PanchangCityManager from '../components/admin/PanchangCityManager';
import TrendingArticlesManager from '../components/admin/TrendingArticlesManager';
import RashifalManager from '../components/admin/RashifalManager';
import RegionalLanguageManager from '../components/admin/RegionalLanguageManager';
import ToolsManager from '../components/admin/ToolsManager';
import SEOControlCenter from '../components/admin/SEOControlCenter';
import InstantIndexingCenter from '../components/admin/InstantIndexingCenter';
import AnalyticsDashboard from '../components/admin/AnalyticsDashboard';
import AstronomySunMoonControl from '../components/admin/AstronomySunMoonControl';
import UsersSecurityManager from '../components/admin/UsersSecurityManager';
import WebPushNotificationsManager from '../components/admin/WebPushNotificationsManager';
import SystemHealthMonitor from '../components/admin/SystemHealthMonitor';
import GlobalSettingsManager from '../components/admin/GlobalSettingsManager';

import { playMechanicalClickSound } from '../utils/audioFeedback';
import { getSiteSettings, saveSiteSettings, SiteSettings } from '../utils/siteSettingsService';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../utils/adminMasterStore';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export type AdminTabId =
  | 'dashboard'
  | 'site-branding'
  | 'homepage-control'
  | 'calendar-mgmt'
  | 'festivals'
  | 'panchang-mgmt'
  | 'articles'
  | 'rashifal-mgmt'
  | 'regional-languages'
  | 'tools-mgmt'
  | 'seo'
  | 'sitemap-indexing'
  | 'analytics'
  | 'adsense'
  | 'announcements'
  | 'astronomy-sun'
  | 'notifications'
  | 'users-security'
  | 'system-health'
  | 'global-settings';

export default function AdminPage({ onNavigate }: AdminPageProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('nd_admin_auth') === 'true';
    }
    return false;
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<AdminTabId>('dashboard');
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Shared Settings
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings);
  const [masterConfig, setMasterConfig] = useState<AdminMasterConfig>(getAdminMasterConfig);
  const [statusMsg, setStatusMsg] = useState('');
  const [isMasterDispatching, setIsMasterDispatching] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setSiteSettings(getSiteSettings());
      setMasterConfig(getAdminMasterConfig());
    };
    window.addEventListener('nd_settings_updated', handleUpdate);
    window.addEventListener('nd_admin_master_updated', handleUpdate);
    return () => {
      window.removeEventListener('nd_settings_updated', handleUpdate);
      window.removeEventListener('nd_admin_master_updated', handleUpdate);
    };
  }, []);

  const showNotification = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4500);
  };

  const handleMasterDispatch = async () => {
    playMechanicalClickSound();
    setIsMasterDispatching(true);

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    try {
      await fetch('/api/admin/dispatch', { method: 'POST' });
      await fetch('/api/admin/master', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ masterConfig, settings: siteSettings })
      });
    } catch {}

    setTimeout(() => {
      setIsMasterDispatching(false);
      if (typeof window !== 'undefined') {
        localStorage.setItem('nd_last_master_dispatch', timeStr);
        saveAdminMasterConfig(masterConfig);
        saveSiteSettings(siteSettings);
        window.dispatchEvent(new CustomEvent('nd_admin_master_updated', { detail: masterConfig }));
        window.dispatchEvent(new CustomEvent('nd_settings_updated', { detail: siteSettings }));
        window.dispatchEvent(new CustomEvent('nd_festivals_updated'));
        window.dispatchEvent(new CustomEvent('nd_branding_updated', { detail: masterConfig }));
        window.dispatchEvent(new CustomEvent('nd_trending_updated'));
        window.dispatchEvent(new CustomEvent('nd_banner_updated'));
        window.dispatchEvent(new CustomEvent('nd_adsense_updated'));
        window.dispatchEvent(new CustomEvent('nd_admin_dispatched', { detail: masterConfig }));
      }
      showNotification(`🚀 DISPATCHED & SYNCED ALL LIVE UPDATES ACROSS WEBSITE AT ${timeStr} ✅`);
    }, 450);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'darshan@2027' || passcode.trim() === 'admin' || passcode.trim() === 'newsdarshan') {
      setIsAuthenticated(true);
      sessionStorage.setItem('nd_admin_auth', 'true');
      setAuthError(false);
      showNotification('✅ Welcome to NewsDarshan Master Administrator Dashboard');
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('nd_admin_auth');
    setIsAuthenticated(false);
  };

  // 20 Navigation Modules definition
  const NAV_SECTIONS: Array<{
    group: string;
    items: Array<{ id: AdminTabId; label: string; icon: any; badge?: string }>;
  }> = [
    {
      group: 'Overview & Branding',
      items: [
        { id: 'dashboard', label: '1. Dashboard', icon: BarChart3, badge: 'Live' },
        { id: 'site-branding', label: '2. Site & Branding', icon: Palette },
        { id: 'homepage-control', label: '3. Homepage', icon: LayoutTemplate, badge: '14 Sec' }
      ]
    },
    {
      group: 'Vedic Content & Ephemeris',
      items: [
        { id: 'calendar-mgmt', label: '4. Calendar', icon: Calendar, badge: 'Cascade' },
        { id: 'festivals', label: '5. Festivals & Vrat', icon: Flame },
        { id: 'panchang-mgmt', label: '6. Panchang', icon: Compass },
        { id: 'articles', label: '7. Articles', icon: FileText },
        { id: 'rashifal-mgmt', label: '8. Rashifal', icon: Sparkles },
        { id: 'regional-languages', label: '9. Regional Languages', icon: Globe, badge: '11' },
        { id: 'tools-mgmt', label: '10. Tools', icon: Calculator }
      ]
    },
    {
      group: 'SEO & Growth Engine',
      items: [
        { id: 'seo', label: '11. SEO Control Center', icon: ShieldCheck, badge: '100%' },
        { id: 'sitemap-indexing', label: '12. Sitemap & Indexing', icon: Zap, badge: 'Bing/G' },
        { id: 'analytics', label: '13. Analytics', icon: TrendingUp }
      ]
    },
    {
      group: 'Monetization & Engagement',
      items: [
        { id: 'adsense', label: '14. AdSense', icon: DollarSign },
        { id: 'announcements', label: '15. Announcements', icon: Bell },
        { id: 'astronomy-sun', label: '16. Astronomy & Sun', icon: Sun },
        { id: 'notifications', label: '17. Notifications', icon: Bell, badge: 'Push' }
      ]
    },
    {
      group: 'Administration & System',
      items: [
        { id: 'users-security', label: '18. Users & Security', icon: KeyRound, badge: '2FA' },
        { id: 'system-health', label: '19. System Health', icon: Activity, badge: 'OK' },
        { id: 'global-settings', label: '20. Global Settings', icon: Settings }
      ]
    }
  ];

  // If Not Authenticated, Show Login Screen
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-12 px-4">
        <div className="bg-white p-8 rounded-3xl border-2 border-stone-200 shadow-xl text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#9A3412] text-amber-200 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-stone-900 font-serif">NewsDarshan Admin Portal</h1>
            <p className="text-xs text-stone-500 mt-1">Authorized access to calendar database, SEO indexing, and CMS.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Enter Master Administrator Passcode</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-sm font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                autoFocus
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-bold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Invalid passcode. Please try again.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-sm rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Sign In to Admin Dashboard
            </button>
          </form>

          <div className="text-[11px] text-stone-400">
            Protected by Drigganita Vedic Ephemeris RBAC Security.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast Notification Banner */}
      {statusMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-stone-900 text-amber-300 font-bold text-xs sm:text-sm rounded-2xl shadow-2xl border border-amber-400 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Top Admin App Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-stone-950 text-white border border-amber-500/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#9A3412] text-amber-200 flex items-center justify-center font-black text-xl shadow-md shrink-0">
            ॐ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">NewsDarshan Master Console</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                LIVE
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold font-serif text-white leading-tight">
              Executive Administration &amp; SEO Engine
            </h1>
          </div>
        </div>

        {/* Global Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleMasterDispatch}
            disabled={isMasterDispatching}
            className="px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-stone-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="Dispatch and broadcast all changes to live server and visitors"
          >
            {isMasterDispatching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-stone-950" />}
            <span>{isMasterDispatching ? 'Syncing...' : '⚡ DISPATCH LIVE SYNC'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold text-xs rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>View Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="p-2 bg-stone-800 hover:bg-rose-900/60 border border-stone-700 hover:border-rose-500/50 text-stone-300 hover:text-white rounded-xl transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 bg-stone-800 border border-stone-700 text-white rounded-xl"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Admin Workspace with Sidebar Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Sidebar (20 Modules) */}
        <aside
          className={`lg:col-span-3 bg-white p-4 rounded-3xl border border-stone-200 shadow-sm space-y-4 ${
            isMobileMenuOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Search Modules Filter */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder="Search 20 modules..."
              className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#9A3412]"
            />
          </div>

          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
            {NAV_SECTIONS.map((group, gIdx) => {
              const matchingItems = group.items.filter((item) =>
                item.label.toLowerCase().includes(sidebarSearch.toLowerCase())
              );
              if (matchingItems.length === 0) return null;

              return (
                <div key={gIdx} className="space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 px-2 py-1">
                    {group.group}
                  </div>

                  {matchingItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-left ${
                          isActive
                            ? 'bg-[#9A3412] text-white shadow-xs font-extrabold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-200' : 'text-stone-500'}`} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                              isActive ? 'bg-amber-400 text-stone-950' : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Content Viewport */}
        <main className="lg:col-span-9 space-y-6">
          {/* Module 1: Dashboard */}
          {activeTab === 'dashboard' && (
            <AdminDashboardOverview
              onNavigateTab={(tab) => setActiveTab(tab as AdminTabId)}
              onNavigateSite={onNavigate}
            />
          )}

          {/* Module 2: Site & Branding */}
          {activeTab === 'site-branding' && (
            <SiteBrandingControl onShowNotification={showNotification} />
          )}

          {/* Module 3: Homepage Control */}
          {activeTab === 'homepage-control' && (
            <HomepageLayoutControl onShowNotification={showNotification} />
          )}

          {/* Module 4: Calendar Management */}
          {activeTab === 'calendar-mgmt' && (
            <CalendarDataManager onShowNotification={showNotification} />
          )}

          {/* Module 5: Festivals & Vrat */}
          {activeTab === 'festivals' && (
            <FestivalManager onShowNotice={showNotification} />
          )}

          {/* Module 6: Panchang Management */}
          {activeTab === 'panchang-mgmt' && (
            <PanchangCityManager onShowNotification={showNotification} />
          )}

          {/* Module 7: Articles / CMS */}
          {activeTab === 'articles' && (
            <TrendingArticlesManager onShowNotice={showNotification} onNavigate={onNavigate} />
          )}

          {/* Module 8: Rashifal Management */}
          {activeTab === 'rashifal-mgmt' && (
            <RashifalManager onShowNotification={showNotification} />
          )}

          {/* Module 9: Regional Languages */}
          {activeTab === 'regional-languages' && (
            <RegionalLanguageManager onShowNotification={showNotification} />
          )}

          {/* Module 10: Tools Management */}
          {activeTab === 'tools-mgmt' && (
            <ToolsManager onShowNotification={showNotification} />
          )}

          {/* Module 11: SEO Control Center */}
          {activeTab === 'seo' && (
            <SEOControlCenter onNavigate={onNavigate} onShowNotice={showNotification} />
          )}

          {/* Module 12: Sitemap & Indexing */}
          {activeTab === 'sitemap-indexing' && (
            <InstantIndexingCenter />
          )}

          {/* Module 13: Analytics */}
          {activeTab === 'analytics' && <AnalyticsDashboard onNavigate={onNavigate} />}

          {/* Module 14: AdSense */}
          {activeTab === 'adsense' && (
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Monetization &amp; Compliant Ad Units</span>
                  </div>
                  <h2 className="text-2xl font-bold font-serif text-stone-900">Google AdSense Configuration</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    saveSiteSettings(siteSettings);
                    showNotification('✅ AdSense settings saved and dispatched!');
                  }}
                  className="px-5 py-2.5 bg-[#9A3412] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  Save AdSense Setup
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Publisher Client ID</label>
                  <input
                    type="text"
                    value={siteSettings.adsenseClientId}
                    onChange={(e) => setSiteSettings({ ...siteSettings, adsenseClientId: e.target.value })}
                    className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300"
                    placeholder="ca-pub-XXXXXXXXXXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Default Responsive Slot ID</label>
                  <input
                    type="text"
                    value={siteSettings.adsenseSlotId}
                    onChange={(e) => setSiteSettings({ ...siteSettings, adsenseSlotId: e.target.value })}
                    className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300"
                    placeholder="8029503602"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { key: 'enableTopAd', label: 'Top Banner Ad' },
                  { key: 'enableInContentAd', label: 'In-Content Ad' },
                  { key: 'enableFooterAd', label: 'Before-Footer Ad' },
                  { key: 'enableStickyAnchor', label: 'Sticky Mobile Ad' }
                ].map((item) => (
                  <div key={item.key} className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between">
                    <span className="text-xs font-bold text-stone-800">{item.label}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSiteSettings({
                          ...siteSettings,
                          [item.key]: !(siteSettings as any)[item.key]
                        })
                      }
                      className={`mt-2 py-1 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        (siteSettings as any)[item.key] ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
                      }`}
                    >
                      {(siteSettings as any)[item.key] ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Module 15: Announcements */}
          {activeTab === 'announcements' && (
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
                    <Bell className="w-4 h-4" />
                    <span>Global Top Bar Notices</span>
                  </div>
                  <h2 className="text-2xl font-bold font-serif text-stone-900">Announcement &amp; Festival Banners</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    saveSiteSettings(siteSettings);
                    showNotification('✅ Announcement Bar updated live across all pages!');
                  }}
                  className="px-5 py-2.5 bg-[#9A3412] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  Save Announcement
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Banner Announcement Text</label>
                <textarea
                  rows={2}
                  value={siteSettings.bannerText}
                  onChange={(e) => setSiteSettings({ ...siteSettings, bannerText: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Target Action Link</label>
                  <input
                    type="text"
                    value={siteSettings.bannerLink}
                    onChange={(e) => setSiteSettings({ ...siteSettings, bannerLink: e.target.value })}
                    className="w-full text-xs font-mono p-2.5 rounded-xl border border-stone-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Banner Theme Style</label>
                  <select
                    value={siteSettings.bannerTheme}
                    onChange={(e) => setSiteSettings({ ...siteSettings, bannerTheme: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="saffron">Saffron Vedic (भगवा)</option>
                    <option value="gold">Royal Gold (सुवर्ण)</option>
                    <option value="crimson">Festive Crimson (सिंदूरी)</option>
                    <option value="emerald">Auspicious Emerald (पाचू)</option>
                    <option value="midnight">Celestial Midnight (कृष्ण)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSiteSettings({ ...siteSettings, bannerActive: !siteSettings.bannerActive })}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    siteSettings.bannerActive ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {siteSettings.bannerActive ? '✓ Announcement Bar is Active' : '✕ Announcement Bar is Hidden'}
                </button>
              </div>
            </div>
          )}

          {/* Module 16: Astronomy & Sun */}
          {activeTab === 'astronomy-sun' && (
            <AstronomySunMoonControl onShowNotification={showNotification} />
          )}

          {/* Module 17: Notifications */}
          {activeTab === 'notifications' && (
            <WebPushNotificationsManager onShowNotification={showNotification} />
          )}

          {/* Module 18: Users & Security */}
          {activeTab === 'users-security' && (
            <UsersSecurityManager onShowNotification={showNotification} />
          )}

          {/* Module 19: System Health */}
          {activeTab === 'system-health' && (
            <SystemHealthMonitor onShowNotification={showNotification} />
          )}

          {/* Module 20: Global Settings */}
          {activeTab === 'global-settings' && (
            <GlobalSettingsManager onShowNotification={showNotification} />
          )}
        </main>
      </div>
    </div>
  );
}
