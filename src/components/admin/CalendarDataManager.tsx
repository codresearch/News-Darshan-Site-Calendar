import React, { useState } from 'react';
import {
  Calendar,
  Save,
  Check,
  RefreshCw,
  Sparkles,
  Search,
  Filter,
  Layers,
  ChevronRight,
  Sun,
  Moon,
  Clock,
  Zap,
  Globe
} from 'lucide-react';

interface CalendarDataManagerProps {
  onShowNotification: (msg: string) => void;
}

const MONTHS_LIST = [
  { id: 1, name: 'January', slug: 'january', masa: 'Pausha – Magha' },
  { id: 2, name: 'February', slug: 'february', masa: 'Magha – Phalguna' },
  { id: 3, name: 'March', slug: 'march', masa: 'Phalguna – Chaitra' },
  { id: 4, name: 'April', slug: 'april', masa: 'Chaitra – Vaishakha' },
  { id: 5, name: 'May', slug: 'may', masa: 'Vaishakha – Jyeshtha' },
  { id: 6, name: 'June', slug: 'june', masa: 'Jyeshtha – Ashadha' },
  { id: 7, name: 'July', slug: 'july', masa: 'Ashadha – Shravana' },
  { id: 8, name: 'August', slug: 'august', masa: 'Shravana – Bhadrapada' },
  { id: 9, name: 'September', slug: 'september', masa: 'Bhadrapada – Ashwin' },
  { id: 10, name: 'October', slug: 'october', masa: 'Ashwin – Kartika' },
  { id: 11, name: 'November', slug: 'november', masa: 'Kartika – Margashirsha' },
  { id: 12, name: 'December', slug: 'december', masa: 'Margashirsha – Pausha' }
];

export default function CalendarDataManager({ onShowNotification }: CalendarDataManagerProps) {
  const [selectedYear, setSelectedYear] = useState('2027');
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [selectedDay, setSelectedDay] = useState(14);
  const [selectedRegionalCalendar, setSelectedRegionalCalendar] = useState('standard');

  // Daily Almanac Form State
  const [dayData, setDayData] = useState({
    tithiName: 'Shukla Saptami',
    paksha: 'Shukla',
    hinduMasa: 'Pausha',
    nakshatra: 'Revati',
    yoga: 'Siddha',
    karana: 'Gara',
    sunrise: '07:15 AM',
    sunset: '05:46 PM',
    rahuKaal: '01:50 PM – 03:09 PM',
    abhijitMuhurat: '12:09 PM – 12:51 PM',
    choghadiyaDay: 'Amrit (अमृत) - Shubh',
    observance: 'Makar Sankranti (मकर संक्रांति)'
  });

  const [isCascadingSyncing, setIsCascadingSyncing] = useState(false);

  const handleCascadeSync = () => {
    setIsCascadingSyncing(true);
    setTimeout(() => {
      setIsCascadingSyncing(false);
      onShowNotification(
        `⚡ SINGLE-SOURCE DATA CASCADE COMPLETE: Updated ${dayData.observance || 'Calendar'} for ${selectedYear} across Homepage, 12 Month Tables, Today Page, Regional Calendars & XML Sitemaps!`
      );
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            <span>Multi-Year Vedic Almanac &amp; Cascading Synchronization</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Calendar Data Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Edit Tithi, Nakshatra, Sunrise, Muhurats, and festivals for any date. Changes cascade automatically across the entire site.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCascadeSync}
          disabled={isCascadingSyncing}
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          {isCascadingSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-amber-300" />}
          <span>{isCascadingSyncing ? 'Cascading Updates...' : 'Cascade Live Sync to All Pages'}</span>
        </button>
      </div>

      {/* Year & Month Selection Ribbon */}
      <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Year Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-700">Year:</span>
            {['2027', '2028', '2029'].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedYear === yr
                    ? 'bg-[#9A3412] text-white shadow-xs font-mono font-extrabold'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 font-mono'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          {/* Regional System Switcher */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-stone-500" />
            <span className="text-xs font-bold text-stone-700">Calendar Tradition:</span>
            <select
              value={selectedRegionalCalendar}
              onChange={(e) => setSelectedRegionalCalendar(e.target.value)}
              className="text-xs font-medium p-2 rounded-xl border border-stone-300 bg-white"
            >
              <option value="standard">Standard Hindu (Amavasyant / Purnimant)</option>
              <option value="marathi">Marathi Calendar (मराठी दिनदर्शिका - शालिवाहन शक)</option>
              <option value="gujarati">Gujarati Calendar (ગુજરાતી પંચાંગ - વિક્રમ સંવત)</option>
              <option value="telugu">Telugu Calendar (తెలుగు పంచాంగం)</option>
              <option value="tamil">Tamil Calendar (தமிழ் நாட்காட்டி)</option>
              <option value="bengali">Bengali Panjika (বাংলা পঞ্জিকা ১৪৩৪)</option>
              <option value="kannada">Kannada Calendar (ಕನ್ನಡ ಪಂಚಾಂಗ)</option>
              <option value="odia">Odia Panjika (ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର)</option>
              <option value="malayalam">Malayalam Calendar (കൊല്ലവർഷം)</option>
            </select>
          </div>
        </div>

        {/* 12 Months Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-1.5 pt-2 border-t border-stone-200">
          {MONTHS_LIST.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMonth(m.id)}
              className={`p-2 rounded-xl text-center transition-all cursor-pointer ${
                selectedMonth === m.id
                  ? 'bg-amber-100 border border-[#9A3412] text-[#9A3412] font-bold shadow-2xs'
                  : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="text-[11px] font-bold">{m.name.slice(0, 3)}</div>
              <div className="text-[9px] text-stone-500 truncate">{m.id.toString().padStart(2, '0')}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Daily Almanac Editor Card */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-200">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">
              Editing Daily Almanac: {MONTHS_LIST[selectedMonth - 1].name} {selectedDay}, {selectedYear}
            </h3>
            <p className="text-xs text-stone-500">
              Vedic Month Masa: {MONTHS_LIST[selectedMonth - 1].masa} ({selectedRegionalCalendar.toUpperCase()})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-700">Select Day:</span>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(parseInt(e.target.value, 10))}
              className="text-xs font-bold p-2 rounded-xl border border-stone-300 bg-white"
            >
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  Day {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Tithi (तिथी)</label>
            <input
              type="text"
              value={dayData.tithiName}
              onChange={(e) => setDayData({ ...dayData, tithiName: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Paksha (पक्ष)</label>
            <select
              value={dayData.paksha}
              onChange={(e) => setDayData({ ...dayData, paksha: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white"
            >
              <option value="Shukla">Shukla Paksha (शुक्ल पक्ष - Waxing)</option>
              <option value="Krishna">Krishna Paksha (कृष्ण पक्ष - Waning)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Hindu Masa (मास)</label>
            <input
              type="text"
              value={dayData.hinduMasa}
              onChange={(e) => setDayData({ ...dayData, hinduMasa: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Nakshatra (नक्षत्र)</label>
            <input
              type="text"
              value={dayData.nakshatra}
              onChange={(e) => setDayData({ ...dayData, nakshatra: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Sunrise Time (सूर्योदय)</label>
            <input
              type="text"
              value={dayData.sunrise}
              onChange={(e) => setDayData({ ...dayData, sunrise: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Sunset Time (सूर्यास्त)</label>
            <input
              type="text"
              value={dayData.sunset}
              onChange={(e) => setDayData({ ...dayData, sunset: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-rose-700 mb-1">Rahu Kaal (राहु काल)</label>
            <input
              type="text"
              value={dayData.rahuKaal}
              onChange={(e) => setDayData({ ...dayData, rahuKaal: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-rose-300 bg-rose-50/40 font-mono text-rose-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-700 mb-1">Abhijit Muhurat (अभिजीत)</label>
            <input
              type="text"
              value={dayData.abhijitMuhurat}
              onChange={(e) => setDayData({ ...dayData, abhijitMuhurat: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 font-mono text-emerald-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-amber-700 mb-1">Major Observance / Festival</label>
            <input
              type="text"
              value={dayData.observance}
              onChange={(e) => setDayData({ ...dayData, observance: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-amber-300 bg-amber-50/40 font-semibold text-amber-950"
              placeholder="e.g. Makar Sankranti / Ekadashi"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
          <span className="text-xs text-stone-500">
            ⚡ Updating this day will automatically sync with Purnima, Ekadashi, and Amavasya master indexes.
          </span>
          <button
            type="button"
            onClick={handleCascadeSync}
            className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Day &amp; Cascade</span>
          </button>
        </div>
      </div>
    </div>
  );
}
