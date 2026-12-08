import React, { useState, useEffect } from 'react';
import {
  Users,
  Eye,
  TrendingUp,
  DollarSign,
  FileText,
  Calendar,
  Sparkles,
  Zap,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Globe,
  Radio,
  ExternalLink
} from 'lucide-react';
import { getAdminMasterConfig } from '../../utils/adminMasterStore';

interface AdminDashboardOverviewProps {
  onNavigateTab: (tab: string) => void;
  onNavigateSite: (path: string) => void;
}

export default function AdminDashboardOverview({ onNavigateTab, onNavigateSite }: AdminDashboardOverviewProps) {
  const config = getAdminMasterConfig();

  // Simulated Real-Time Active Users Live Counter with Subtle Random Fluctuations
  const [realtimeUsers, setRealtimeUsers] = useState(148);

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeUsers((prev) => Math.max(110, Math.min(260, prev + Math.floor(Math.random() * 7) - 3)));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: 'Real-Time Active Visitors',
      value: realtimeUsers,
      subtext: 'Browsing live panchang & calendars right now',
      change: '+18.4% vs yesterday',
      icon: Radio,
      color: 'from-emerald-500 to-teal-600',
      isLive: true
    },
    {
      title: "Today's Pageviews",
      value: '48,920',
      subtext: 'Across 100+ cities & 11 languages',
      change: '+24.1% MoM',
      icon: Eye,
      color: 'from-amber-500 to-orange-600'
    },
    {
      title: 'Total Monthly Users',
      value: '1.24M',
      subtext: 'High engagement across Indian diaspora',
      change: '+32.8% YoY',
      icon: Users,
      color: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Est. AdSense Revenue (MTD)',
      value: '₹84,350',
      subtext: 'RPM: ₹162 · 100% compliant fill rate',
      change: '+15.2% vs last month',
      icon: DollarSign,
      color: 'from-emerald-600 to-green-700'
    }
  ];

  const topPages = [
    { path: '/', title: 'Hindu Calendar 2027 & Daily Panchang', views: '18,420', percent: '37.6%' },
    { path: '/today', title: "Today's Full Live Panchang & Choghadiya", views: '9,110', percent: '18.6%' },
    { path: '/choghadiya', title: '16 Day & Night Choghadiya Muhurats', views: '6,450', percent: '13.1%' },
    { path: '/marathi-calendar-2027', title: 'Marathi Calendar 2027 (मराठी दिनदर्शिका)', views: '4,830', percent: '9.8%' },
    { path: '/gujarati-calendar-2027', title: 'Gujarati Calendar 2027 (ગુજરાતી પંચાંગ)', views: '3,910', percent: '7.9%' },
    { path: '/ekadashi/2027', title: 'Ekadashi 2027 List & Parana Timings', views: '3,210', percent: '6.5%' },
    { path: '/temples', title: 'Famous Hindu Temples & Aarti Schedules', views: '2,990', percent: '6.5%' }
  ];

  const topKeywords = [
    { keyword: 'hindu calendar 2027', volume: '145K/mo', pos: '#1', ctr: '38.4%' },
    { keyword: 'today panchang', volume: '310K/mo', pos: '#2', ctr: '24.1%' },
    { keyword: 'choghadiya today', volume: '95K/mo', pos: '#1', ctr: '41.2%' },
    { keyword: 'marathi calendar 2027', volume: '62K/mo', pos: '#2', ctr: '29.5%' },
    { keyword: 'ekadashi 2027 list', volume: '48K/mo', pos: '#1', ctr: '36.8%' },
    { keyword: 'kashi vishwanath aarti timings', volume: '22K/mo', pos: '#3', ctr: '19.4%' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner with Quick Dispatch & Status */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-950 to-slate-900 text-white border border-amber-500/30 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">NewsDarshan Executive Center</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-white">System &amp; Traffic Overview</h2>
          <p className="text-xs text-stone-300 mt-1 max-w-2xl">
            Real-time multi-regional traffic, indexing telemetry, and content synchronization running across {config.siteName}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab('sitemap-indexing')}
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-stone-950" />
            <span>Instant Indexing (Bing/Google)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateSite('/')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
          </button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:border-[#9A3412] transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wide">{stat.title}</span>
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-xs shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="my-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-stone-900 font-serif tabular-nums">{stat.value}</span>
                  {stat.isLive && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      LIVE
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-500 mt-1">{stat.subtext}</p>
              </div>

              <div className="pt-2.5 border-t border-stone-100 flex items-center text-xs font-bold text-emerald-700">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                <span>{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Pages & Top Search Queries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#9A3412]" />
              <h3 className="text-base font-bold text-stone-900 font-serif">Top Performing URLs (24h)</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('analytics')}
              className="text-xs font-bold text-[#9A3412] hover:underline cursor-pointer"
            >
              Full Analytics →
            </button>
          </div>

          <div className="space-y-2.5">
            {topPages.map((page, idx) => (
              <div
                key={idx}
                onClick={() => onNavigateSite(page.path)}
                className="p-3 rounded-xl bg-stone-50 hover:bg-amber-50/60 border border-stone-200/80 transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="truncate">
                  <div className="text-xs font-bold text-stone-900 group-hover:text-[#9A3412] truncate font-serif">{page.title}</div>
                  <div className="text-[11px] font-mono text-stone-500">{page.path}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-bold font-mono text-stone-900 tabular-nums">{page.views}</div>
                  <div className="text-[10px] text-stone-400 font-semibold">{page.percent}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Organic Search Queries */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-700" />
              <h3 className="text-base font-bold text-stone-900 font-serif">Top Google &amp; Bing Keywords</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('seo')}
              className="text-xs font-bold text-[#9A3412] hover:underline cursor-pointer"
            >
              SEO Control →
            </button>
          </div>

          <div className="space-y-2.5">
            {topKeywords.map((kw, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-stone-900 font-mono">"{kw.keyword}"</div>
                  <div className="text-[11px] text-stone-500">Search Vol: {kw.volume} · CTR: {kw.ctr}</div>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold font-mono">
                  Rank {kw.pos}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Status & Quick Management Matrix */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
        <h3 className="text-base font-bold text-stone-900 font-serif mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-600" />
          <span>Quick Admin Navigation Matrix</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {[
            { id: 'site-branding', name: 'Site & Branding', icon: '🎨', count: 'Logo & Colors' },
            { id: 'homepage-control', name: 'Homepage Layout', icon: '🏠', count: '14 Sections' },
            { id: 'calendar-mgmt', name: 'Calendar Data', icon: '📅', count: '2027 / 2028' },
            { id: 'festivals', name: 'Festivals & Vrat', icon: '🪔', count: '45+ Events' },
            { id: 'panchang-mgmt', name: 'Panchang Cities', icon: '📍', count: '100+ Cities' },
            { id: 'articles', name: 'Articles CMS', icon: '✍️', count: 'Published' },
            { id: 'seo', name: 'SEO Control Center', icon: '🚀', count: '100% Custom' },
            { id: 'sitemap-indexing', name: 'Sitemap & Indexing', icon: '⚡', count: 'Instant Ping' },
            { id: 'adsense', name: 'AdSense Slots', icon: '💰', count: '4 Active Slots' },
            { id: 'regional-languages', name: 'Regional Languages', icon: '🌐', count: '11 Traditions' },
            { id: 'tools-mgmt', name: 'Astrology Tools', icon: '🧮', count: '10 Utilities' },
            { id: 'rashifal-mgmt', name: 'Rashifal 2027', icon: '♈', count: '12 Rashis' },
            { id: 'astronomy-sun', name: 'Sun/Moon Horizon', icon: '☀️', count: 'Real-Time' },
            { id: 'users-security', name: 'Security & 2FA', icon: '🔐', count: '3 Admins' },
            { id: 'system-health', name: 'System Health', icon: '🩺', count: '100% Operational' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateTab(item.id)}
              className="p-3.5 rounded-2xl bg-stone-50 hover:bg-amber-50/70 border border-stone-200 hover:border-[#9A3412] text-left transition-all group shadow-2xs cursor-pointer"
            >
              <div className="text-xl mb-1.5">{item.icon}</div>
              <div className="text-xs font-bold text-stone-900 group-hover:text-[#9A3412] truncate font-serif">{item.name}</div>
              <div className="text-[10px] text-stone-500 mt-0.5">{item.count}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
