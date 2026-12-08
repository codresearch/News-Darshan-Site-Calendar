import React, { useState } from 'react';
import { Sparkles, Save, Check, Calendar, Sun, Moon, ShieldCheck, Heart, Briefcase } from 'lucide-react';
import { RASHIFAL_DATA } from '../../data/calendarData';

interface RashifalManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function RashifalManager({ onShowNotification }: RashifalManagerProps) {
  const [rashiList, setRashiList] = useState(RASHIFAL_DATA);
  const [selectedRashiId, setSelectedRashiId] = useState('mesha');
  const [horoscopeType, setHoroscopeType] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');
  const [isSaved, setIsSaved] = useState(false);

  const currentRashi = rashiList.find((r) => r.rashiId === selectedRashiId) || rashiList[0];

  const [editFormData, setEditFormData] = useState({
    general: currentRashi.dailyPrediction?.general || currentRashi.yearly2027Prediction,
    career: currentRashi.dailyPrediction?.career || 'Progressive professional opportunities with planetary strength.',
    love: currentRashi.dailyPrediction?.love || 'Harmony in family relationships and marital life.',
    luckyColor: currentRashi.dailyPrediction?.luckyColor || 'Red & Saffron',
    luckyNumber: currentRashi.dailyPrediction?.luckyNumber || '9',
    remedy: currentRashi.weeklyPrediction || 'Chant daily mantras and maintain ethical conduct.'
  });

  const handleSelectRashi = (id: string) => {
    setSelectedRashiId(id);
    const found = rashiList.find((r) => r.rashiId === id) || rashiList[0];
    setEditFormData({
      general: found.dailyPrediction?.general || found.yearly2027Prediction,
      career: found.dailyPrediction?.career || 'Progressive professional opportunities with planetary strength.',
      love: found.dailyPrediction?.love || 'Harmony in family relationships and marital life.',
      luckyColor: found.dailyPrediction?.luckyColor || 'Red & Saffron',
      luckyNumber: found.dailyPrediction?.luckyNumber || '9',
      remedy: found.weeklyPrediction || 'Chant daily mantras and maintain ethical conduct.'
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    onShowNotification(`✅ Updated ${horoscopeType.toUpperCase()} Horoscope predictions for ${currentRashi.name} (${currentRashi.nameHi})!`);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>12 Zodiac Signs &amp; Planetary Transits</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Rashifal (Horoscope) Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Publish daily, weekly, monthly, and 2027 yearly predictions for all 12 Rashi Moon Signs.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Saved!' : 'Save Rashifal Updates'}</span>
        </button>
      </div>

      {/* Scope Switcher: Daily | Weekly | Monthly | Yearly */}
      <div className="p-4 bg-white rounded-3xl border border-stone-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#9A3412]" />
          <span className="text-xs font-bold text-stone-700">Prediction Scope:</span>
          {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setHoroscopeType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                horoscopeType === type
                  ? 'bg-[#9A3412] text-white shadow-xs font-extrabold'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          ● Live 2027 Transit Engines Active
        </span>
      </div>

      {/* 12 Rashi Selector Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
        {rashiList.map((r) => (
          <button
            key={r.rashiId}
            type="button"
            onClick={() => handleSelectRashi(r.rashiId)}
            className={`p-3 rounded-2xl text-center border transition-all cursor-pointer flex flex-col items-center justify-center ${
              selectedRashiId === r.rashiId
                ? 'bg-amber-100 border-[#9A3412] text-[#9A3412] font-bold shadow-2xs'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <div className="text-lg">{r.symbol || '♈'}</div>
            <div className="text-xs font-bold font-serif mt-1">{r.nameHi}</div>
            <div className="text-[10px] text-stone-500 font-sans">{r.name}</div>
          </button>
        ))}
      </div>

      {/* Selected Rashi Editor Form */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">
              Editing {currentRashi.name} ({currentRashi.nameHi}) – {horoscopeType.toUpperCase()} Prediction
            </h3>
            <p className="text-xs text-stone-500">Ruling Planet: {currentRashi.ruler} · Element: {currentRashi.element}</p>
          </div>
          <span className="text-xs font-mono font-bold text-[#9A3412] bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
            /{currentRashi.rashiId}
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">General Prediction Overview</label>
          <textarea
            rows={3}
            value={editFormData.general}
            onChange={(e) => setEditFormData({ ...editFormData, general: e.target.value })}
            className="w-full text-xs p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-amber-600" />
              <span>Career &amp; Finance (करिअर व धन)</span>
            </label>
            <textarea
              rows={2}
              value={editFormData.career}
              onChange={(e) => setEditFormData({ ...editFormData, career: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              <span>Love &amp; Relationships (प्रेम व वैवाहिक)</span>
            </label>
            <textarea
              rows={2}
              value={editFormData.love}
              onChange={(e) => setEditFormData({ ...editFormData, love: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Lucky Color (शुभ रंग)</label>
            <input
              type="text"
              value={editFormData.luckyColor}
              onChange={(e) => setEditFormData({ ...editFormData, luckyColor: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Lucky Number (शुभ अंक)</label>
            <input
              type="text"
              value={editFormData.luckyNumber}
              onChange={(e) => setEditFormData({ ...editFormData, luckyNumber: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Vedic Remedy (उपासना व उपाय)</label>
            <input
              type="text"
              value={editFormData.remedy}
              onChange={(e) => setEditFormData({ ...editFormData, remedy: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
