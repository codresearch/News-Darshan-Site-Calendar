import React, { useState } from 'react';
import { LanguageCode, CityInfo } from '../types';
import { CITIES } from '../data/panchangEngine';
import SunVisualization from './SunVisualization';
import MoonPhaseTracker from './MoonPhaseTracker';
import { Sun, Moon, Sparkles, MapPin, Minimize2, Maximize2, ExternalLink, Compass } from 'lucide-react';

interface CelestialTrackerProps {
  currentLang?: LanguageCode;
  selectedCity?: CityInfo;
  onNavigate?: (path: string) => void;
  className?: string;
  onOpenCityModal?: () => void;
}

export default function CelestialTracker({
  currentLang = 'en',
  selectedCity = CITIES[0],
  onNavigate,
  className = '',
  onOpenCityModal
}: CelestialTrackerProps) {
  const isMarathi = currentLang === 'mr';
  const isHindi = currentLang === 'hi';
  const isGujarati = currentLang === 'gu';

  const [activeTab, setActiveTab] = useState<'sun' | 'moon'>('sun');
  const [isCompact, setIsCompact] = useState(false);

  return (
    <section className={`vedic-card rounded-3xl p-5 sm:p-7 bg-white border-2 border-[#E7D6CB] shadow-sm space-y-4 ${className}`}>
      {/* Top Header & Interactive Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-stone-950 via-slate-900 to-stone-950 text-white p-4 rounded-2xl border border-amber-500/40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-stone-950 font-bold shadow-md shrink-0">
            {activeTab === 'sun' ? <Sun className="w-5 h-5 text-stone-950" /> : <Moon className="w-5 h-5 text-stone-950" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                {isMarathi ? 'थेट खगोलीय पंचांग क्षितिज' : isHindi ? 'लाइव खगोलीय पंचांग क्षितिज' : 'Real-Time Celestial Horizon'}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold font-serif text-white leading-tight mt-0.5">
              {activeTab === 'sun'
                ? isMarathi ? 'सूर्य उदय, अस्त व आकाश मार्ग (Solar Arc)' : isHindi ? 'सूर्य उदय, अस्त एवं सौर चाप (Solar Arc)' : 'Live Sun Position & Astronomical Rise/Set Arc'
                : isMarathi ? 'थेट चंद्र दर्शन, तिथी व चंद्र कला' : isHindi ? 'लाइव चन्द्र दर्शन, तिथि व चन्द्र कला' : 'Live Moon Phase & Vedic Tithi Cycle'}
            </h2>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {/* View Switcher Tabs */}
          <div className="bg-stone-800 p-1 rounded-xl flex items-center border border-stone-700">
            <button
              type="button"
              onClick={() => setActiveTab('sun')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'sun'
                  ? 'bg-amber-400 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'सूर्य स्थिती' : 'Sun Arc'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('moon')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'moon'
                  ? 'bg-amber-400 text-stone-950 shadow-md font-extrabold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'चंद्र कला' : 'Moon Phase'}</span>
            </button>
          </div>

          {/* Compact / Expand Toggle */}
          <button
            type="button"
            onClick={() => setIsCompact(!isCompact)}
            title={isCompact ? 'Expand visual' : 'Compact view'}
            className="p-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl text-xs font-bold text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            {isCompact ? <Maximize2 className="w-3.5 h-3.5 text-amber-300" /> : <Minimize2 className="w-3.5 h-3.5 text-stone-300" />}
          </button>

          {/* City Change Button */}
          <button
            type="button"
            onClick={onOpenCityModal}
            className="flex items-center gap-1 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl text-xs font-bold text-amber-300 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{selectedCity.name}</span>
          </button>
        </div>
      </div>

      {/* Render Selected View with Compact Option */}
      <div className={`transition-all duration-300 ${isCompact ? 'max-h-[360px] overflow-hidden' : ''}`}>
        {activeTab === 'sun' ? (
          <SunVisualization
            currentLang={currentLang}
            selectedCity={selectedCity}
            onNavigate={onNavigate}
            onOpenCityModal={onOpenCityModal}
          />
        ) : (
          <MoonPhaseTracker
            currentLang={currentLang}
            selectedCity={selectedCity}
            onNavigate={onNavigate}
          />
        )}
      </div>

      {/* Footer Link to Dedicated Celestial Page */}
      <div className="pt-3 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600">
        <span className="flex items-center gap-1 font-medium">
          <Compass className="w-4 h-4 text-[#9A3412]" />
          <span>Real-time topocentric ephemeris computed for latitude {selectedCity.latitude}°N, longitude {selectedCity.longitude}°E</span>
        </span>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/today')}
            className="font-bold text-[#9A3412] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Open Dedicated Celestial Observatory &amp; Full Panchang</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </section>
  );
}
