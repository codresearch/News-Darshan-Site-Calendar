import React, { useState } from 'react';
import { Sun, Moon, Compass, Save, Check, Layers, Eye, ShieldCheck } from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';

interface AstronomySunMoonControlProps {
  onShowNotification: (msg: string) => void;
}

export default function AstronomySunMoonControl({ onShowNotification }: AstronomySunMoonControlProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAdminMasterConfig(config);
    setConfig(updated);
    setIsSaved(true);
    onShowNotification('✅ Celestial Sun & Moon Horizon parameters saved and dispatched!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Topocentric Ephemeris Engine</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Sun &amp; Moon Celestial Horizon Settings</h2>
          <p className="text-xs text-stone-600 mt-1">
            Tune real-time topocentric solar trajectory, lunar phase rendering, twilight angles, and default view modes.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved!' : 'Save Astronomy Settings'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Default View & Graphics */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
            Default Frontend Display Configuration
          </h3>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Default Celestial View Mode</label>
            <select
              value={config.astronomySettings.defaultView}
              onChange={(e) =>
                setConfig({
                  ...config,
                  astronomySettings: {
                    ...config.astronomySettings,
                    defaultView: e.target.value as any
                  }
                })
              }
              className="w-full text-xs p-3 rounded-xl border border-stone-300 bg-white"
            >
              <option value="both">Both Sun &amp; Moon (दोन्ही एकाच आकाशात)</option>
              <option value="sun">Sun Arc Only (केवळ सूर्य स्थिती)</option>
              <option value="moon">Moon Phase &amp; Tithi Only (केवळ चंद्र कला)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="showSkyGraphicByDefault"
              checked={config.astronomySettings.showSkyGraphicByDefault}
              onChange={(e) =>
                setConfig({
                  ...config,
                  astronomySettings: {
                    ...config.astronomySettings,
                    showSkyGraphicByDefault: e.target.checked
                  }
                })
              }
              className="rounded border-stone-300"
            />
            <label htmlFor="showSkyGraphicByDefault" className="text-xs font-bold text-stone-700 cursor-pointer">
              Show Full Photorealistic Sky Canvas by Default (User can toggle off anytime)
            </label>
          </div>
        </div>

        {/* Astronomical Constants */}
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
            Astronomical Elevation &amp; Twilight Offsets
          </h3>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Civil Twilight Sun Angle Below Horizon (°)</label>
            <input
              type="number"
              step="0.1"
              value={config.astronomySettings.twilightAngle}
              onChange={(e) =>
                setConfig({
                  ...config,
                  astronomySettings: {
                    ...config.astronomySettings,
                    twilightAngle: parseFloat(e.target.value) || 6.0
                  }
                })
              }
              className="w-full text-xs p-3 rounded-xl border border-stone-300 font-mono"
            />
            <span className="block text-[11px] text-stone-500 mt-1">Standard astronomical civil twilight = 6.0°</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Refraction &amp; Altitude Offset (°)</label>
            <input
              type="number"
              step="0.05"
              value={config.astronomySettings.elevationOffset}
              onChange={(e) =>
                setConfig({
                  ...config,
                  astronomySettings: {
                    ...config.astronomySettings,
                    elevationOffset: parseFloat(e.target.value) || 0.0
                  }
                })
              }
              className="w-full text-xs p-3 rounded-xl border border-stone-300 font-mono"
            />
            <span className="block text-[11px] text-stone-500 mt-1">Atmospheric optical correction (default 0.0°)</span>
          </div>
        </div>
      </div>
    </form>
  );
}
