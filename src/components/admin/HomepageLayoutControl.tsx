import React, { useState } from 'react';
import {
  Sliders,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Check,
  Save,
  RotateCcw,
  Sparkles,
  LayoutTemplate
} from 'lucide-react';
import {
  getAdminMasterConfig,
  saveAdminMasterConfig,
  AdminMasterConfig,
  HomepageSectionConfig
} from '../../utils/adminMasterStore';

interface HomepageLayoutControlProps {
  onShowNotification: (msg: string) => void;
}

export default function HomepageLayoutControl({ onShowNotification }: HomepageLayoutControlProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [isSaved, setIsSaved] = useState(false);

  const handleToggleSection = (id: string) => {
    const updated = config.homepageSections.map((sec) =>
      sec.id === id ? { ...sec, enabled: !sec.enabled } : sec
    );
    setConfig({ ...config, homepageSections: updated });
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const items = [...config.homepageSections];
    const temp = items[index - 1];
    items[index - 1] = items[index];
    items[index] = temp;
    // Re-assign order numbers
    const updated = items.map((item, idx) => ({ ...item, order: idx + 1 }));
    setConfig({ ...config, homepageSections: updated });
  };

  const handleMoveDown = (index: number) => {
    if (index === config.homepageSections.length - 1) return;
    const items = [...config.homepageSections];
    const temp = items[index + 1];
    items[index + 1] = items[index];
    items[index] = temp;
    const updated = items.map((item, idx) => ({ ...item, order: idx + 1 }));
    setConfig({ ...config, homepageSections: updated });
  };

  const handleResetDefaultOrder = () => {
    const defaultSections: HomepageSectionConfig[] = [
      { id: 'hero', name: '1. H1 Hero & Authority', enabled: true, order: 1 },
      { id: 'today', name: "2. Today's Live Panchang Snapshot", enabled: true, order: 2 },
      { id: 'quicklinks', name: '3. Quick Links Row', enabled: true, order: 3 },
      { id: 'milestones', name: '4. Upcoming Festivals & Purnima Widget', enabled: true, order: 4 },
      { id: 'monthly_links', name: '5. Hindu Calendar 2027 Monthly Cards', enabled: true, order: 5 },
      { id: 'celestial', name: '6. Live Astronomical Sun & Moon Horizon', enabled: true, order: 6 },
      { id: 'rashifal', name: "7. Today's Rashifal & Horoscope", enabled: true, order: 7 },
      { id: 'vrats', name: '8. Vrat & Fasting Directory', enabled: true, order: 8 },
      { id: 'tools', name: '9. Vedic Astrology & Panchang Tools', enabled: true, order: 9 },
      { id: 'temples', name: '10. Famous Hindu Temples & Timings', enabled: true, order: 10 },
      { id: 'guides', name: '11. Vedic Guides & Articles', enabled: true, order: 11 },
      { id: 'regional', name: '12. Cultural & Regional Heritage (11 Traditions)', enabled: true, order: 12 },
      { id: 'nri_cities', name: '13. Global Hindu Diaspora & NRI City Panchang', enabled: true, order: 13 },
      { id: 'about_faq', name: '14. Educational E-E-A-T & FAQ Schema', enabled: true, order: 14 }
    ];
    setConfig({ ...config, homepageSections: defaultSections });
    onShowNotification('↺ Reset homepage sections to canonical 14-section order');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAdminMasterConfig(config);
    setConfig(updated);
    setIsSaved(true);
    onShowNotification('✅ Homepage structure & sections layout saved successfully!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <LayoutTemplate className="w-4 h-4" />
            <span>Visual Hierarchy &amp; Component Arrangement</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Homepage Control &amp; Ordering</h2>
          <p className="text-xs text-stone-600 mt-1">
            Toggle section visibility, re-order components with Move Up/Down, and customize Hero copy.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleResetDefaultOrder}
            className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Reset Default Order
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Saved & Dispatched!' : 'Save Homepage Layout'}</span>
          </button>
        </div>
      </div>

      {/* Hero Copy Customizer */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
          Hero Header &amp; SEO H1 Copy
        </h3>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Authority Trust Badge Text</label>
          <input
            type="text"
            value={config.authorityBadgeText}
            onChange={(e) => setConfig({ ...config, authorityBadgeText: e.target.value })}
            className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="Vedic Ephemeris · Drigganita Surya Siddhanta Certified"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Homepage Primary H1 Heading</label>
          <input
            type="text"
            value={config.heroTitle}
            onChange={(e) => setConfig({ ...config, heroTitle: e.target.value })}
            className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="Hindu Calendar 2027 & Daily Panchang"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Homepage Hero Lead Description</label>
          <textarea
            rows={2}
            value={config.heroDescription}
            onChange={(e) => setConfig({ ...config, heroDescription: e.target.value })}
            className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="Complete 12-month Hindu Calendar 2027..."
          />
        </div>
      </div>

      {/* 14 Sections Re-ordering Matrix */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">14 Homepage Sections Order &amp; Visibility</h3>
            <p className="text-xs text-stone-500">Use Move Up / Move Down buttons to rearrange sections. Switch toggle to enable/disable.</p>
          </div>
          <span className="text-xs font-bold text-[#9A3412] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {config.homepageSections.filter((s) => s.enabled).length} of {config.homepageSections.length} Enabled
          </span>
        </div>

        <div className="space-y-2.5">
          {config.homepageSections.map((section, index) => (
            <div
              key={section.id}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                section.enabled
                  ? 'bg-stone-50 border-stone-200/90 shadow-2xs'
                  : 'bg-stone-100/60 border-stone-200 text-stone-400 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-white border border-stone-300 flex items-center justify-center text-xs font-bold text-stone-700 shadow-2xs font-mono">
                  {index + 1}
                </span>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 font-serif">{section.name}</div>
                  <div className="text-[10px] text-stone-500 font-mono">Section ID: {section.id}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* Move Up */}
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => handleMoveUp(index)}
                  className="p-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title="Move Section Up"
                >
                  <ArrowUp className="w-4 h-4 text-stone-700" />
                </button>

                {/* Move Down */}
                <button
                  type="button"
                  disabled={index === config.homepageSections.length - 1}
                  onClick={() => handleMoveDown(index)}
                  className="p-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title="Move Section Down"
                >
                  <ArrowDown className="w-4 h-4 text-stone-700" />
                </button>

                {/* Toggle Visibility */}
                <button
                  type="button"
                  onClick={() => handleToggleSection(section.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    section.enabled
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {section.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{section.enabled ? 'Enabled' : 'Disabled'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
