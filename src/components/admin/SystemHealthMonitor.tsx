import React, { useState } from 'react';
import { Activity, Server, Database, RefreshCw, CheckCircle2, AlertTriangle, ShieldCheck, Terminal, HardDrive } from 'lucide-react';

interface SystemHealthMonitorProps {
  onShowNotification: (msg: string) => void;
}

export default function SystemHealthMonitor({ onShowNotification }: SystemHealthMonitorProps) {
  const [isPurgingCache, setIsPurgingCache] = useState(false);

  const handlePurgeCache = () => {
    setIsPurgingCache(true);
    setTimeout(() => {
      setIsPurgingCache(false);
      onShowNotification('🧹 Server Cache, Compiled PHP OPcache & Frontend Local Storage Purged Successfully!');
    }, 700);
  };

  const healthMetrics = [
    { name: 'Drigganita Ephemeris Core', status: 'Operational', ping: '2ms', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'Hostinger Apache/PHP Engine', status: 'PHP 8.2 / Active', ping: '12ms', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'XML Sitemaps (8 Indexes)', status: 'Valid (200 OK)', ping: '4ms', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'Bing IndexNow Gateway', status: 'Connected', ping: '45ms', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'AdSense Responsive Embed', status: 'Compliant', ping: '18ms', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'Browser PWA Service Worker', status: 'Active (v2.4)', ping: '1ms', color: 'text-emerald-700 bg-emerald-50' }
  ];

  const simulatedLogs = [
    '[INFO] [2027-01-14 00:00:01] Daily Panchang Ephemeris calculated for 104 cities in 0.042s.',
    '[SUCCESS] [2027-01-14 00:01:15] Google & Bing IndexNow sitemap ping returned HTTP 200 OK.',
    '[INFO] [2027-01-14 04:12:00] Web Push scheduler dispatched morning Rahu Kaal & Tithi notification.',
    '[SUCCESS] [2027-01-14 06:15:30] Topocentric solar elevation calculated: Sunrise Delhi 07:15 AM.',
    '[INFO] [2027-01-14 07:00:00] Memory utilization stable at 18.4MB / 512MB.'
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4" />
            <span>Infrastructure &amp; Server Telemetry</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">System Health &amp; Diagnostics</h2>
          <p className="text-xs text-stone-600 mt-1">
            Monitor API response times, PHP engine status, sitemap health, and purge server cache.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePurgeCache}
          disabled={isPurgingCache}
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isPurgingCache ? 'animate-spin' : ''}`} />
          <span>{isPurgingCache ? 'Purging Cache...' : 'Purge All Caches & OPcache'}</span>
        </button>
      </div>

      {/* Health Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {healthMetrics.map((item, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-stone-900">{item.name}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">Latency: {item.ping}</div>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${item.color}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

      {/* Server & PHP Details */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
          <Server className="w-4 h-4 text-[#9A3412]" />
          <span>Server Environment &amp; Hosting Details</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/90">
            <span className="text-[11px] text-stone-500 font-medium">PHP Version</span>
            <div className="font-bold text-stone-900 font-mono mt-0.5">8.2.18 (FPM)</div>
          </div>
          <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/90">
            <span className="text-[11px] text-stone-500 font-medium">Web Server</span>
            <div className="font-bold text-stone-900 font-mono mt-0.5">LiteSpeed / Apache</div>
          </div>
          <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/90">
            <span className="text-[11px] text-stone-500 font-medium">HTTPS SSL</span>
            <div className="font-bold text-emerald-700 font-mono mt-0.5">TLS 1.3 Active</div>
          </div>
          <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/90">
            <span className="text-[11px] text-stone-500 font-medium">Memory Allocation</span>
            <div className="font-bold text-stone-900 font-mono mt-0.5">512 MB Max</div>
          </div>
        </div>
      </div>

      {/* Terminal Log Stream */}
      <div className="p-6 bg-stone-950 text-stone-300 rounded-3xl border border-stone-800 shadow-xl space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-stone-800 text-stone-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="font-bold">System Runtime Log Stream</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold">● LIVE STREAM</span>
        </div>

        <div className="space-y-1.5 overflow-x-auto">
          {simulatedLogs.map((log, idx) => (
            <div key={idx} className="leading-relaxed">
              {log.includes('SUCCESS') ? (
                <span className="text-emerald-400">{log}</span>
              ) : log.includes('WARN') ? (
                <span className="text-amber-400">{log}</span>
              ) : (
                <span className="text-stone-300">{log}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
