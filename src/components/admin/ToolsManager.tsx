import React, { useState } from 'react';
import { Calculator, Check, Save, ToggleLeft, ToggleRight, Sparkles, Heart, Compass, ShieldCheck, Sun, Moon, Clock } from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';

interface ToolsManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function ToolsManager({ onShowNotification }: ToolsManagerProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [isSaved, setIsSaved] = useState(false);

  const toolsList = [
    { id: 'panchang', name: 'Real-Time Panchang Engine', desc: 'Computes Tithi, Nakshatra, Yoga, Karana, and Choghadiya', icon: Clock },
    { id: 'choghadiya', name: '16 Choghadiya Muhurat Calculator', desc: 'Day & night auspicious time slots with real-time countdown', icon: Compass },
    { id: 'kundliMilan', name: '36 Gun Milan (Ashta Koota)', desc: 'Marital astrological compatibility computation engine', icon: Heart },
    { id: 'sadeSati', name: 'Shani Sade Sati & Dhaiya Analyzer', desc: 'Saturn transit phase calculation and Vedic remedies', icon: ShieldCheck },
    { id: 'tithiFinder', name: 'Exact Tithi & Moon Phase Finder', desc: 'Find exact tithi beginning and ending time for any date', icon: Moon },
    { id: 'nakshatraFinder', name: 'Janma Nakshatra & Pada Finder', desc: 'Birth star and astrological pada calculator', icon: Sparkles },
    { id: 'babyNames', name: 'Vedic Baby Names by Rashi & Star', desc: 'Sacred syllables and auspicious baby name finder', icon: Calculator },
    { id: 'sunVisualization', name: 'Sun & Moon Celestial Horizon', desc: 'Live topocentric astronomical rise and set trajectory', icon: Sun },
    { id: 'ageCalculator', name: 'Vedic Age & Tithi Converter', desc: 'Solar to lunar age and birthday converter', icon: Calculator }
  ];

  const handleToggleTool = (toolId: string) => {
    const current = (config.toolsStatus as any)[toolId] ?? true;
    const updated = {
      ...config.toolsStatus,
      [toolId]: !current
    };
    setConfig({ ...config, toolsStatus: updated });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAdminMasterConfig(config);
    setConfig(updated);
    setIsSaved(true);
    onShowNotification('✅ Astrology & Panchang Tools status updated across website!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Calculator className="w-4 h-4" />
            <span>Vedic Utilities &amp; Calculators</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Astrology &amp; Panchang Tools Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Enable or disable individual calculators and tools on the frontend without code changes.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved!' : 'Save Tools Status'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {toolsList.map((tool) => {
          const isEnabled = (config.toolsStatus as any)[tool.id] ?? true;
          const Icon = tool.icon;
          return (
            <div
              key={tool.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                isEnabled ? 'bg-white border-stone-200 shadow-xs' : 'bg-stone-50 border-stone-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-[#9A3412] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {isEnabled ? 'ACTIVE' : 'DISABLED'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-900 font-serif leading-snug">{tool.name}</h3>
                <p className="text-xs text-stone-600 mt-1">{tool.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs font-mono text-stone-400">/{tool.id}</span>
                <button
                  type="button"
                  onClick={() => handleToggleTool(tool.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isEnabled
                      ? 'bg-[#9A3412] text-white shadow-xs'
                      : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                  }`}
                >
                  {isEnabled ? 'Turn OFF' : 'Turn ON'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </form>
  );
}
