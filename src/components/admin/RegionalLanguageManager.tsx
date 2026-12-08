import React, { useState } from 'react';
import { Globe, Check, Save, ToggleLeft, ToggleRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { REGIONAL_CALENDARS_INFO } from '../../data/localization';

interface RegionalLanguageManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function RegionalLanguageManager({ onShowNotification }: RegionalLanguageManagerProps) {
  const [regionalSystems, setRegionalSystems] = useState(REGIONAL_CALENDARS_INFO);
  const [isSaved, setIsSaved] = useState(false);

  const handleToggle = (key: string) => {
    onShowNotification(`Toggled active status for ${key.toUpperCase()} calendar system`);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    onShowNotification('✅ Regional language and calendar traditions updated!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Globe className="w-4 h-4" />
            <span>Multi-Language &amp; Vedic Traditions</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Regional Languages &amp; Calendars</h2>
          <p className="text-xs text-stone-600 mt-1">
            Configure regional eras, native months, script names, and URL formats for 11 regional traditions.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved!' : 'Save Regional Config'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Object.entries(regionalSystems).map(([key, reg]) => (
          <div key={key} className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-stone-900 font-serif">{reg.name}</h3>
                  <div className="text-xs text-[#9A3412] font-semibold">{reg.nativeName}</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 uppercase font-bold">
                  {key}
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-stone-500">Era System (संवत / शक)</label>
                  <input
                    type="text"
                    defaultValue={reg.eraName}
                    className="w-full text-xs p-2 rounded-lg border border-stone-300 mt-0.5"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-500">New Year Starting Month</label>
                  <input
                    type="text"
                    defaultValue={reg.startingMonth}
                    className="w-full text-xs p-2 rounded-lg border border-stone-300 mt-0.5"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-500">URL Route</label>
                  <span className="block font-mono text-[11px] text-stone-600 bg-stone-50 p-1.5 rounded-md mt-0.5">
                    /{key}-calendar-2027
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-700">● 100% SEO Indexed</span>
              <button
                type="button"
                onClick={() => handleToggle(key)}
                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold transition-colors cursor-pointer"
              >
                Enabled
              </button>
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
