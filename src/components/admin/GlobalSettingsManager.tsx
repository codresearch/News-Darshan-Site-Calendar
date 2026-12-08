import React, { useState } from 'react';
import { Settings, Save, Check, ShieldAlert, Globe, Clock, DollarSign, FileText } from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';

interface GlobalSettingsManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function GlobalSettingsManager({ onShowNotification }: GlobalSettingsManagerProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAdminMasterConfig(config);
    setConfig(updated);
    setIsSaved(true);
    onShowNotification('✅ Global website settings updated and synchronized!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Settings className="w-4 h-4" />
            <span>Core Environment &amp; Locale Variables</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Global Website Settings</h2>
          <p className="text-xs text-stone-600 mt-1">
            Timezone, default date formats, maintenance mode, and legal policy routing.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved!' : 'Save Global Settings'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Localization & Formats */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
            Timezone &amp; Date Display Formats
          </h3>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Server Astronomical Timezone</label>
            <select
              value={config.timezone}
              onChange={(e) => setConfig({ ...config, timezone: e.target.value })}
              className="w-full text-xs p-3 rounded-xl border border-stone-300 bg-white"
            >
              <option value="Asia/Kolkata (IST +5:30)">Asia/Kolkata (IST +5:30 - Standard Indian Time)</option>
              <option value="America/New_York (EST)">America/New_York (EST)</option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
              <option value="Asia/Dubai (GST)">Asia/Dubai (GST)</option>
              <option value="Australia/Sydney (AEST)">Australia/Sydney (AEST)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Date Display Format</label>
            <select
              value={config.dateFormat}
              onChange={(e) => setConfig({ ...config, dateFormat: e.target.value })}
              className="w-full text-xs p-3 rounded-xl border border-stone-300 bg-white font-mono"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY (14/01/2027)</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY (01/14/2027)</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD (2027-01-14)</option>
              <option value="D MMMM YYYY">D MMMM YYYY (14 January 2027)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Currency Symbol</label>
            <input
              type="text"
              value={config.currency}
              onChange={(e) => setConfig({ ...config, currency: e.target.value })}
              className="w-full text-xs p-3 rounded-xl border border-stone-300 font-mono"
              placeholder="INR (₹)"
            />
          </div>
        </div>

        {/* Maintenance Mode & Emergency Switches */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
            Maintenance Mode &amp; Safety Controls
          </h3>

          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Site Maintenance Mode</span>
              </div>
              <div className="text-[11px] text-rose-700 mt-0.5">
                Temporarily show maintenance page to general visitors
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfig({ ...config, maintenanceMode: !config.maintenanceMode })}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                config.maintenanceMode ? 'bg-rose-700 text-white' : 'bg-stone-200 text-stone-700'
              }`}
            >
              {config.maintenanceMode ? 'ACTIVE (ON)' : 'OFF (Normal)'}
            </button>
          </div>

          <div className="space-y-2 text-xs pt-2">
            <div className="flex items-center justify-between text-stone-600 py-1 border-b border-stone-100">
              <span>Privacy Policy URL:</span>
              <span className="font-mono text-stone-800">/privacy</span>
            </div>
            <div className="flex items-center justify-between text-stone-600 py-1 border-b border-stone-100">
              <span>Terms of Service URL:</span>
              <span className="font-mono text-stone-800">/terms</span>
            </div>
            <div className="flex items-center justify-between text-stone-600 py-1">
              <span>About Us / Editorial Methodology:</span>
              <span className="font-mono text-stone-800">/about</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
