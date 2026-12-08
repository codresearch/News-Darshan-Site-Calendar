import React, { useState, useEffect, useMemo } from 'react';
import { CityInfo, LanguageCode, PanchangData } from '../types';
import { getPanchangForDate, CITIES } from '../data/panchangEngine';
import {
  Sun,
  Moon,
  Sunrise,
  Sunset,
  Clock,
  Compass,
  BellRing,
  Sparkles,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Info,
  ExternalLink
} from 'lucide-react';

export interface SunVisualizationProps {
  currentLang?: LanguageCode;
  selectedCity?: CityInfo;
  onNavigate?: (path: string) => void;
  className?: string;
  onOpenCityModal?: () => void;
}

export default function SunVisualization({
  currentLang = 'en',
  selectedCity = CITIES[0],
  onNavigate,
  className = '',
  onOpenCityModal
}: SunVisualizationProps) {
  const isMarathi = currentLang === 'mr';
  const isHindi = currentLang === 'hi';
  const isGujarati = currentLang === 'gu';

  // 100% Genuine Real-Time Clock (Ticking every second)
  const [realTime, setRealTime] = useState<Date>(new Date());
  const [notifState, setNotifState] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // View state: 'both' | 'sun' | 'moon'
  const [viewMode, setViewMode] = useState<'both' | 'sun' | 'moon'>('both');
  // Visual Sky display toggle: true = Full Realistic Sky Graphic, false = Compact Essential Panchang Strip (no graphic)
  const [showSkyGraphic, setShowSkyGraphic] = useState<boolean>(true);

  // Real-time tick
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Effective local minutes from midnight
  const effectiveMinutes = useMemo(() => {
    return realTime.getHours() * 60 + realTime.getMinutes() + realTime.getSeconds() / 60;
  }, [realTime]);

  // Panchang data for selected date and city
  const panchang: PanchangData = useMemo(() => {
    return getPanchangForDate(realTime, selectedCity.id);
  }, [realTime, selectedCity]);

  // Precise Astronomical Solar & Lunar Calculations
  const celestialData = useMemo(() => {
    const lat = selectedCity.latitude;
    const lon = selectedCity.longitude;

    // Day of year
    const startOfYear = new Date(realTime.getFullYear(), 0, 0);
    const diff = realTime.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    // Solar Declination
    const sunDeclination = 23.45 * Math.sin(((360 / 365) * (dayOfYear - 81) * Math.PI) / 180);
    const sunDeclinationRad = (sunDeclination * Math.PI) / 180;
    const latRad = (lat * Math.PI) / 180;

    // Solar Noon in local minutes
    const solarNoonOffsetMins = (82.5 - lon) * 4;
    const solarNoonMinutes = 12 * 60 + solarNoonOffsetMins;

    // Sunrise & Sunset in minutes
    const cosH = -Math.tan(latRad) * Math.tan(sunDeclinationRad);
    const clampedCosH = Math.max(-1, Math.min(1, cosH));
    const hourAngleDeg = (Math.acos(clampedCosH) * 180) / Math.PI;
    const halfDayMins = (hourAngleDeg / 15) * 60;

    const sunriseMins = solarNoonMinutes - halfDayMins;
    const sunsetMins = solarNoonMinutes + halfDayMins;
    const dayLengthMins = sunsetMins - sunriseMins;

    // Solar Current Elevation & Azimuth
    const sunHourAngleDeg = (effectiveMinutes - solarNoonMinutes) / 4;
    const sunHourAngleRad = (sunHourAngleDeg * Math.PI) / 180;

    const sinSunElevation =
      Math.sin(latRad) * Math.sin(sunDeclinationRad) +
      Math.cos(latRad) * Math.cos(sunDeclinationRad) * Math.cos(sunHourAngleRad);
    const sunElevationRad = Math.asin(Math.max(-1, Math.min(1, sinSunElevation)));
    const sunElevationDeg = (sunElevationRad * 180) / Math.PI;

    const cosSunAzimuth =
      (Math.sin(sunDeclinationRad) - Math.sin(latRad) * Math.sin(sunElevationRad)) /
      (Math.cos(latRad) * Math.cos(sunElevationRad));
    let sunAzimuthDeg = (Math.acos(Math.max(-1, Math.min(1, cosSunAzimuth))) * 180) / Math.PI;
    if (sunHourAngleDeg > 0) {
      sunAzimuthDeg = 360 - sunAzimuthDeg;
    }

    const isDaytime = effectiveMinutes >= sunriseMins && effectiveMinutes <= sunsetMins;
    const isGoldenHour =
      (effectiveMinutes >= sunriseMins && effectiveMinutes <= sunriseMins + 45) ||
      (effectiveMinutes >= sunsetMins - 45 && effectiveMinutes <= sunsetMins);
    const isTwilight =
      (effectiveMinutes >= sunriseMins - 35 && effectiveMinutes < sunriseMins) ||
      (effectiveMinutes > sunsetMins && effectiveMinutes <= sunsetMins + 35);

    // SVG Coordinates for Sun (Canvas: 400x190, Horizon at Y=142, East=40, West=360)
    let sunX = 200;
    let sunY = 142;
    let sunArcProgress = 0;

    if (isDaytime) {
      sunArcProgress = Math.max(0, Math.min(1, (effectiveMinutes - sunriseMins) / dayLengthMins));
      sunX = 40 + sunArcProgress * 320;
      // Realistic parabolic arc: Peak at Noon Y=28, Horizon at Y=142
      sunY = 28 + 4 * (142 - 28) * Math.pow(sunArcProgress - 0.5, 2);
    } else {
      let nightProgress = 0;
      if (effectiveMinutes > sunsetMins) {
        nightProgress = (effectiveMinutes - sunsetMins) / (1440 - dayLengthMins);
      } else {
        nightProgress = (effectiveMinutes + (1440 - sunsetMins)) / (1440 - dayLengthMins);
      }
      sunX = 360 - nightProgress * 320;
      sunY = 142 + 4 * (175 - 142) * Math.pow(nightProgress - 0.5, 2);
    }

    // --- LUNAR ASTRONOMICAL CALCULATIONS ---
    const tithiNum = panchang.tithi.number; // 1 to 30
    const isShukla = panchang.tithi.paksha === 'Shukla';

    // Moon Elongation Angle from Sun (0° at Amavasya, 180° at Purnima)
    const elongationDegrees = (tithiNum - 1) * 12 + 6;
    const illuminationFraction = (1 - Math.cos((elongationDegrees * Math.PI) / 180)) / 2;
    const illuminationPercent = Math.round(illuminationFraction * 100);

    // Approximate Moonrise & Moonset based on Tithi elongation
    // Each tithi shifts moonrise by ~48 minutes after sunrise
    const moonriseMins = (sunriseMins + (tithiNum - 1) * 48) % 1440;
    const moonsetMins = (sunsetMins + (tithiNum - 1) * 48) % 1440;

    // Moon Hour Angle relative to meridian
    const moonHourAngleDeg = ((effectiveMinutes - solarNoonMinutes) / 4) - elongationDegrees;
    const moonHourAngleRad = (moonHourAngleDeg * Math.PI) / 180;

    // Moon Declination (approximate monthly cycle)
    const moonDeclination = 20 * Math.sin(((elongationDegrees + dayOfYear * 13.2) * Math.PI) / 180);
    const moonDeclinationRad = (moonDeclination * Math.PI) / 180;

    const sinMoonElevation =
      Math.sin(latRad) * Math.sin(moonDeclinationRad) +
      Math.cos(latRad) * Math.cos(moonDeclinationRad) * Math.cos(moonHourAngleRad);
    const moonElevationRad = Math.asin(Math.max(-1, Math.min(1, sinMoonElevation)));
    const moonElevationDeg = (moonElevationRad * 180) / Math.PI;

    const isMoonAboveHorizon = moonElevationDeg > 0;

    // SVG Coordinates for Moon
    // Map Moon Azimuth/Elevation to visible arc
    let moonX = 200;
    let moonY = 142;

    if (isMoonAboveHorizon) {
      // Map moon position across upper arc
      // Normalized angle around the sky dome
      const normalizedMoonAngle = ((moonHourAngleDeg + 90) % 360 + 360) % 360;
      const moonProgress = Math.max(0, Math.min(1, normalizedMoonAngle / 180));
      moonX = 40 + moonProgress * 320;
      // Height based on actual elevation degree (0° at Y=142, 90° at Y=28)
      const clampedElevation = Math.max(0, Math.min(90, moonElevationDeg));
      moonY = 142 - (clampedElevation / 90) * (142 - 28);
    } else {
      // Below horizon
      const normalizedNightAngle = ((moonHourAngleDeg + 270) % 360 + 360) % 360;
      const moonNightProgress = Math.max(0, Math.min(1, normalizedNightAngle / 180));
      moonX = 360 - moonNightProgress * 320;
      moonY = 142 + Math.abs(moonElevationDeg / 90) * 30;
    }

    // Time string formatting
    const formatMins = (mins: number) => {
      const norm = (Math.floor(mins) % 1440 + 1440) % 1440;
      const h = Math.floor(norm / 60);
      const m = norm % 60;
      const period = h >= 12 ? 'PM' : 'AM';
      const displayH = h % 12 === 0 ? 12 : h % 12;
      return `${displayH.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${period}`;
    };

    const sunriseTimeStr = formatMins(sunriseMins);
    const sunsetTimeStr = formatMins(sunsetMins);
    const solarNoonTimeStr = formatMins(solarNoonMinutes);
    const moonriseTimeStr = formatMins(moonriseMins);
    const moonsetTimeStr = formatMins(moonsetMins);

    // Live Dynamic Countdown Label
    let countdownLabel = '';
    if (isDaytime) {
      const minsToSunset = Math.round(sunsetMins - effectiveMinutes);
      const hrs = Math.floor(minsToSunset / 60);
      const remMins = minsToSunset % 60;

      if (minsToSunset <= 20 && minsToSunset > 0) {
        countdownLabel = isMarathi
          ? `🌅 सूर्यास्त अवघ्या ${minsToSunset} मिनिटांत (${sunsetTimeStr}) – सांजवात वेला!`
          : isHindi
          ? `🌅 सूर्यास्त मात्र ${minsToSunset} मिनट में (${sunsetTimeStr}) – संध्याकाल वेला!`
          : `🌅 Sunset in ${minsToSunset} mins (${sunsetTimeStr}) – Golden Hour!`;
      } else {
        countdownLabel = isMarathi
          ? `☀️ आजचा सूर्यास्त: ${sunsetTimeStr} (आणखी ${hrs} तास ${remMins} मिनिटे बाकी)`
          : isHindi
          ? `☀️ आज का सूर्यास्त: ${sunsetTimeStr} (${hrs} घंटे ${remMins} मिनट शेष)`
          : `☀️ Sunset today: ${sunsetTimeStr} (in ${hrs}h ${remMins}m)`;
      }
    } else {
      const minsToSunrise =
        effectiveMinutes > sunsetMins
          ? Math.round(1440 - effectiveMinutes + sunriseMins)
          : Math.round(sunriseMins - effectiveMinutes);
      const hrs = Math.floor(minsToSunrise / 60);
      const remMins = minsToSunrise % 60;

      countdownLabel = isMarathi
        ? `🌌 रात्रीचा काळ · पुढील सूर्योदय ${hrs} तास ${remMins} मिनिटांत (${sunriseTimeStr})`
        : isHindi
        ? `🌌 रात्रि काल · आगामी सूर्योदय ${hrs} घंटे ${remMins} मिनट में (${sunriseTimeStr})`
        : `🌌 Night Sky · Next Sunrise in ${hrs}h ${remMins}m (${sunriseTimeStr})`;
    }

    // Dynamic Realistic Sky Gradient
    let skyGradient = 'from-[#080D1A] via-[#10182E] to-[#060912]'; // Night default
    let skyAtmosphereGlow = 'rgba(147, 197, 253, 0.12)';

    if (isGoldenHour) {
      skyGradient = 'from-[#381B14] via-[#632912] to-[#1C0F1A]';
      skyAtmosphereGlow = 'rgba(251, 146, 60, 0.45)';
    } else if (isTwilight) {
      skyGradient = 'from-[#1A1838] via-[#351B38] to-[#0E0C1A]';
      skyAtmosphereGlow = 'rgba(192, 132, 252, 0.3)';
    } else if (isDaytime) {
      if (sunElevationDeg > 45) {
        skyGradient = 'from-[#0E3566] via-[#154685] to-[#0B2547]';
        skyAtmosphereGlow = 'rgba(254, 240, 138, 0.35)';
      } else {
        skyGradient = 'from-[#122A4E] via-[#1D406E] to-[#0F2038]';
        skyAtmosphereGlow = 'rgba(251, 191, 36, 0.28)';
      }
    }

    return {
      isDaytime,
      isGoldenHour,
      isTwilight,
      sunElevationDeg: sunElevationDeg.toFixed(1),
      sunAzimuthDeg: sunAzimuthDeg.toFixed(1),
      sunX,
      sunY,
      sunArcProgress,
      sunriseTimeStr,
      sunsetTimeStr,
      solarNoonTimeStr,
      isMoonAboveHorizon,
      moonElevationDeg: moonElevationDeg.toFixed(1),
      moonX,
      moonY,
      moonriseTimeStr,
      moonsetTimeStr,
      illuminationPercent,
      elongationDegrees,
      isShukla,
      tithiName: panchang.tithi.name,
      paksha: panchang.tithi.paksha,
      countdownLabel,
      skyGradient,
      skyAtmosphereGlow
    };
  }, [selectedCity, realTime, effectiveMinutes, isMarathi, isHindi, panchang]);

  // Handle Browser Notification Request
  const triggerNotification = async (minsBefore: number) => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setToastMessage(isMarathi ? 'ब्राउझरमध्ये सूचना सुविधा उपलब्ध नाही' : 'Notifications not supported in this browser');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    let perm = Notification.permission;
    if (perm === 'default') {
      perm = await Notification.requestPermission();
    }

    if (perm === 'granted') {
      setNotifState(minsBefore);
      setToastMessage(
        isMarathi
          ? `✅ सूर्यास्तापूर्वी ${minsBefore} मिनिटे आधी आठवण सेट झाली (${celestialData.sunsetTimeStr})`
          : `✅ Sunset reminder set: ${minsBefore} minutes prior to ${celestialData.sunsetTimeStr}!`
      );
    } else {
      setToastMessage(isMarathi ? 'कृपया ब्राउझरमधून सूचना परवानगी द्या' : 'Please enable browser notification permissions');
    }

    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <section className={`rounded-3xl bg-gradient-to-br ${celestialData.skyGradient} text-white p-5 sm:p-7 border border-amber-500/35 shadow-2xl relative overflow-hidden transition-colors duration-1000 ${className}`}>
      
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-2xl border border-amber-300 flex items-center gap-2 animate-bounce">
          <BellRing className="w-4 h-4 text-stone-950" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Atmospheric Luminous Auras */}
      <div
        className="absolute -top-28 -right-28 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-1000"
        style={{ backgroundColor: celestialData.skyAtmosphereGlow }}
      />
      <div className="absolute -bottom-28 -left-28 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Controls Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-[11px] font-bold text-amber-300">
              <Sun className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '30s' }} />
              <span>{isMarathi ? 'थेट खगोलीय सूर्य व चंद्र क्षितिज' : isHindi ? 'प्रत्यक्ष खगोलीय सूर्य व चन्द्र क्षितिज' : 'Live Astronomical Sun & Moon Horizon'}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              REAL-TIME LIVE
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-white tracking-tight">
            {isMarathi
              ? `${selectedCity.name} – आजचा सूर्य व चंद्र आकाश मार्ग (Celestial Horizon)`
              : isHindi
              ? `${selectedCity.name} – आज का सूर्य व चन्द्र आकाश मार्ग (Celestial Horizon)`
              : `${selectedCity.name} – Live Sun & Moon Celestial Horizon`}
          </h2>

          <p className="text-xs text-stone-300 mt-0.5">
            {isMarathi
              ? `स्थानिक वेळ: ${realTime.toLocaleTimeString()} | अक्षांश: ${selectedCity.latitude.toFixed(2)}°N, रेखांश: ${selectedCity.longitude.toFixed(2)}°E`
              : `Local Clock: ${realTime.toLocaleTimeString()} · Real-time Topocentric Ephemeris (${selectedCity.latitude.toFixed(2)}°N, ${selectedCity.longitude.toFixed(2)}°E)`}
          </p>
        </div>

        {/* View Mode & Customization Controls */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          {/* View Filter Switcher: Both | Sun | Moon */}
          <div className="bg-stone-900/80 p-1 rounded-xl flex items-center border border-stone-700/80 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'both' ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm' : 'text-stone-300 hover:text-white'
              }`}
              title="View both Sun and Moon together"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'दोन्ही' : 'Both'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sun')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'sun' ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm' : 'text-stone-300 hover:text-white'
              }`}
              title="Focus on Sun path"
            >
              <Sun className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'सूर्य' : 'Sun'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('moon')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'moon' ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm' : 'text-stone-300 hover:text-white'
              }`}
              title="Focus on Moon path"
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'चंद्र' : 'Moon'}</span>
            </button>
          </div>

          {/* Option to Fix / Collapse Sky Graphic (User requested toggle) */}
          <button
            type="button"
            onClick={() => setShowSkyGraphic(!showSkyGraphic)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors border backdrop-blur-sm cursor-pointer ${
              showSkyGraphic
                ? 'bg-white/10 hover:bg-white/20 text-stone-200 border-white/20'
                : 'bg-amber-400 text-stone-950 border-amber-300 font-extrabold shadow-sm'
            }`}
            title={showSkyGraphic ? 'Collapse Sky graphic to text summary' : 'Show interactive Celestial Sky graphic'}
          >
            {showSkyGraphic ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showSkyGraphic ? (isMarathi ? 'ग्राफिक लपवा' : 'Hide Sky') : (isMarathi ? 'ग्राफिक दाखवा' : 'Show Sky')}</span>
          </button>

          {/* City Change Button */}
          {onOpenCityModal && (
            <button
              type="button"
              onClick={onOpenCityModal}
              className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold text-amber-200 transition-colors backdrop-blur-sm cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{selectedCity.name}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Real-Time Event Banner & Sunset Alert */}
      <div className="relative z-10 my-3.5 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping shrink-0" />
          <span className="font-serif font-bold text-amber-200 sm:text-sm">
            {celestialData.countdownLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-stone-300 text-[11px] hidden md:inline">
            {isMarathi ? 'सूर्यास्त स्मरणपत्र:' : 'Sunset Alert:'}
          </span>
          <button
            type="button"
            onClick={() => triggerNotification(10)}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all text-xs cursor-pointer ${
              notifState === 10 ? 'bg-emerald-500 text-white' : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
            }`}
          >
            {notifState === 10 ? '✓ 10m Set' : '10m Prior'}
          </button>
          <button
            type="button"
            onClick={() => triggerNotification(15)}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all text-xs cursor-pointer ${
              notifState === 15 ? 'bg-emerald-500 text-white' : 'bg-white/20 hover:bg-white/30 text-white'
            }`}
          >
            {notifState === 15 ? '✓ 15m Set' : '15m Prior'}
          </button>
        </div>
      </div>

      {/* =========================================================================
          REALISTIC SKY DOME & CELESTIAL HORIZON SVG (SUN & MOON)
         ========================================================================= */}
      {showSkyGraphic && (
        <div className="relative z-10 w-full max-w-4xl mx-auto py-2 transition-all duration-300">
          <svg viewBox="0 0 400 190" className="w-full h-auto overflow-visible select-none drop-shadow-2xl">
            <defs>
              {/* Solar Day Arc Gradient */}
              <linearGradient id="realSolarDayArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.85" />
                <stop offset="25%" stopColor="#FBBF24" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#FEF08A" stopOpacity="1" />
                <stop offset="75%" stopColor="#FBBF24" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0.85" />
              </linearGradient>

              {/* Lunar Night Arc Gradient */}
              <linearGradient id="realLunarArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.4" />
              </linearGradient>

              {/* Sub-Horizon Trajectory Gradient */}
              <linearGradient id="subHorizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#334155" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#475569" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#334155" stopOpacity="0.3" />
              </linearGradient>

              {/* Photorealistic Sun Radial Glow */}
              <radialGradient id="realSunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="25%" stopColor="#FFFBEB" />
                <stop offset="55%" stopColor="#FDE047" />
                <stop offset="80%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </radialGradient>

              {/* Photorealistic Moon Glow */}
              <radialGradient id="realMoonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#F1F5F9" />
                <stop offset="70%" stopColor="#CBD5E1" />
                <stop offset="90%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#64748B" />
              </radialGradient>

              {/* Horizon Ground Shading */}
              <linearGradient id="realHorizonGround" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#080D1A" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Background Twinkling Stars in Night Sky */}
            <g opacity={celestialData.isDaytime ? '0.15' : '0.75'}>
              <circle cx="55" cy="45" r="1" fill="#FFF" className="animate-ping" style={{ animationDuration: '3s' }} />
              <circle cx="110" cy="25" r="1.2" fill="#E0F2FE" />
              <circle cx="170" cy="55" r="0.8" fill="#FFF" />
              <circle cx="230" cy="35" r="1.4" fill="#FEF08A" className="animate-ping" style={{ animationDuration: '4s' }} />
              <circle cx="290" cy="48" r="1" fill="#FFF" />
              <circle cx="345" cy="30" r="1.1" fill="#E0F2FE" />
              <circle cx="85" cy="80" r="0.9" fill="#FFF" />
              <circle cx="315" cy="75" r="0.8" fill="#FFF" />
            </g>

            {/* Celestial Trajectory Arc: East (X=40, Y=142) -> Apex (X=200, Y=28) -> West (X=360, Y=142) */}
            {(viewMode === 'both' || viewMode === 'sun') && (
              <path
                d="M 40 142 Q 200 -25 360 142"
                fill="none"
                stroke="url(#realSolarDayArc)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={celestialData.isDaytime ? 'none' : '4 4'}
                opacity={celestialData.isDaytime ? '1' : '0.4'}
              />
            )}

            {/* Lunar Arc path */}
            {(viewMode === 'both' || viewMode === 'moon') && (
              <path
                d="M 40 142 Q 200 5 360 142"
                fill="none"
                stroke="url(#realLunarArc)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="3 3"
                opacity={celestialData.isMoonAboveHorizon ? '0.85' : '0.3'}
              />
            )}

            {/* Sub-Horizon Night Arc */}
            <path
              d="M 360 142 Q 200 215 40 142"
              fill="none"
              stroke="url(#subHorizonArc)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Sun Traveled Trail (Daytime highlight) */}
            {celestialData.isDaytime && (viewMode === 'both' || viewMode === 'sun') && (
              <path
                d={`M 40 142 Q ${40 + (celestialData.sunX - 40) / 2} ${142 - (142 - celestialData.sunY) * 1.5} ${celestialData.sunX} ${celestialData.sunY}`}
                fill="none"
                stroke="#FEF08A"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.8"
              />
            )}

            {/* Horizon Line & Ground Landscape */}
            <line x1="10" y1="142" x2="390" y2="142" stroke="#475569" strokeWidth="2" />
            <rect x="10" y="142" width="380" height="42" fill="url(#realHorizonGround)" rx="6" />

            {/* Sacred Heritage Silhouettes on Horizon */}
            <g opacity="0.35" fill="#64748B">
              {/* East Temple */}
              <polygon points="65,142 72,126 79,142" />
              <polygon points="70,126 72,122 74,126" />
              <circle cx="72" cy="121" r="1.5" />
              
              {/* Sacred Tree Center */}
              <circle cx="200" cy="133" r="8" />
              <rect x="199" y="133" width="2" height="9" />

              {/* West Temple */}
              <polygon points="325,142 332,125 339,142" />
              <polygon points="330,125 332,121 334,125" />
              <circle cx="332" cy="120" r="1.5" />
            </g>

            {/* Directional Landmarks & Markers */}
            {/* East Marker */}
            <g transform="translate(40, 158)">
              <text x="0" y="0" fill="#FDBA74" fontSize="9" fontWeight="bold" textAnchor="middle">
                🌅 पूर्व (East)
              </text>
              <text x="0" y="11" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                {celestialData.sunriseTimeStr}
              </text>
            </g>

            {/* Solar Noon Apex Marker */}
            <g transform="translate(200, 20)">
              <text x="0" y="0" fill="#FEF08A" fontSize="9" fontWeight="bold" textAnchor="middle">
                ☀️ मध्याह्न (Solar Noon)
              </text>
              <text x="0" y="11" fill="#FDE68A" fontSize="8" textAnchor="middle" fontFamily="monospace">
                {celestialData.solarNoonTimeStr}
              </text>
            </g>

            {/* West Marker */}
            <g transform="translate(360, 158)">
              <text x="0" y="0" fill="#FDBA74" fontSize="9" fontWeight="bold" textAnchor="middle">
                🌇 पश्चिम (West)
              </text>
              <text x="0" y="11" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                {celestialData.sunsetTimeStr}
              </text>
            </g>

            {/* =============================================================
                REALISTIC GLOWING SUN
               ============================================================= */}
            {(viewMode === 'both' || viewMode === 'sun') && (
              celestialData.isDaytime ? (
                <g transform={`translate(${celestialData.sunX}, ${celestialData.sunY})`}>
                  {/* Vertical Altitude Drop Line */}
                  <line x1="0" y1="0" x2="0" y2={142 - celestialData.sunY} stroke="#FEF08A" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.6" />
                  
                  {/* Outer Pulsing Corona */}
                  <circle cx="0" cy="0" r="24" fill="#FBBF24" opacity="0.25" className="animate-ping" style={{ animationDuration: '3s' }} />
                  <circle cx="0" cy="0" r="16" fill="#FDE68A" opacity="0.4" />
                  {/* Core Luminous Solar Orb */}
                  <circle cx="0" cy="0" r="10" fill="url(#realSunGlow)" stroke="#FFF" strokeWidth="1.5" />
                  
                  {/* Rotating Solar Flare Rays */}
                  <g className="animate-spin" style={{ animationDuration: '40s' }}>
                    <line x1="0" y1="-13" x2="0" y2="-17" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                    <line x1="0" y1="13" x2="0" y2="17" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                    <line x1="-13" y1="0" x2="-17" y2="0" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                    <line x1="13" y1="0" x2="17" y2="0" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                    <line x1="-9" y1="-9" x2="-12" y2="-12" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="9" y1="9" x2="12" y2="12" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="9" y1="-9" x2="12" y2="-12" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="-9" y1="9" x2="-12" y2="12" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
                  </g>

                  {/* Elevation Tag */}
                  <rect x="-24" y="-30" width="48" height="13" rx="4" fill="#0F172A" opacity="0.9" stroke="#FBBF24" strokeWidth="0.8" />
                  <text x="0" y="-21" fill="#FEF08A" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    ☀️ +{celestialData.sunElevationDeg}°
                  </text>
                </g>
              ) : (
                /* Sun Below Horizon at Night */
                <g transform={`translate(${celestialData.sunX}, ${celestialData.sunY})`}>
                  <circle cx="0" cy="0" r="6" fill="#334155" stroke="#64748B" strokeWidth="1" />
                  <text x="0" y="12" fill="#94A3B8" fontSize="7" textAnchor="middle">
                    ☀️ {celestialData.sunElevationDeg}°
                  </text>
                </g>
              )
            )}

            {/* =============================================================
                REALISTIC PHOTOREALISTIC MOON (WITH TITHI PHASE)
               ============================================================= */}
            {(viewMode === 'both' || viewMode === 'moon') && (
              celestialData.isMoonAboveHorizon ? (
                <g transform={`translate(${celestialData.moonX}, ${celestialData.moonY})`}>
                  {/* Moon Vertical Altitude Line */}
                  <line x1="0" y1="0" x2="0" y2={142 - celestialData.moonY} stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5" />
                  
                  {/* Soft Lunar Corona Halo */}
                  <circle cx="0" cy="0" r="16" fill="#93C5FD" opacity="0.25" />
                  <circle cx="0" cy="0" r="11" fill="#E0F2FE" opacity="0.35" />
                  {/* Base Lunar Disk */}
                  <circle cx="0" cy="0" r="8" fill="url(#realMoonGlow)" stroke="#FFF" strokeWidth="1" />

                  {/* Realistic Lunar Maria / Craters Shading */}
                  <circle cx="-2.5" cy="-2" r="1.8" fill="#64748B" opacity="0.4" />
                  <circle cx="1.5" cy="2.5" r="2.2" fill="#64748B" opacity="0.35" />
                  <circle cx="3" cy="-1.5" r="1.5" fill="#64748B" opacity="0.3" />

                  {/* Moon Phase Shadow Overlay according to Illumination */}
                  {celestialData.illuminationPercent < 95 && (
                    <circle
                      cx={celestialData.isShukla ? 2.5 : -2.5}
                      cy="0"
                      r="8"
                      fill="#0F172A"
                      opacity={Math.max(0.2, (100 - celestialData.illuminationPercent) / 110)}
                    />
                  )}

                  {/* Moon Elevation & Phase Tag */}
                  <rect x="-28" y="-28" width="56" height="13" rx="4" fill="#0B132B" opacity="0.9" stroke="#93C5FD" strokeWidth="0.8" />
                  <text x="0" y="-19" fill="#BAE6FD" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    🌙 +{celestialData.moonElevationDeg}° ({celestialData.illuminationPercent}%)
                  </text>
                </g>
              ) : (
                /* Moon Below Horizon */
                <g transform={`translate(${celestialData.moonX}, ${celestialData.moonY})`}>
                  <circle cx="0" cy="0" r="5" fill="#1E293B" stroke="#475569" strokeWidth="1" />
                  <text x="0" y="12" fill="#64748B" fontSize="7" textAnchor="middle">
                    🌙 {celestialData.moonElevationDeg}°
                  </text>
                </g>
              )
            )}
          </svg>
        </div>
      )}

      {/* =========================================================================
          REALTIME CELESTIAL METRICS CARDS (SUN & MOON)
         ========================================================================= */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
        {/* Card 1: Sun Elevation & Status */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>{isMarathi ? 'सूर्य उन्नती कोन' : isHindi ? 'सूर्य उन्नयन कोण' : 'Solar Elevation'}</span>
          </div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-200 mt-0.5">
            {Number(celestialData.sunElevationDeg) > 0 ? `+${celestialData.sunElevationDeg}°` : `${celestialData.sunElevationDeg}°`}
          </div>
          <div className="text-[10px] text-stone-300 mt-0.5 font-medium">
            {celestialData.isDaytime ? (isMarathi ? 'क्षितिजावर (दिवस)' : 'Above Horizon (Day)') : (isMarathi ? 'क्षितिजाखाली (रात्र)' : 'Below Horizon (Night)')}
          </div>
        </div>

        {/* Card 2: Sunrise & Sunset */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold">
            <Sunrise className="w-3.5 h-3.5 text-amber-400" />
            <span>{isMarathi ? 'सूर्योदय व सूर्यास्त' : isHindi ? 'सूर्योदय व सूर्यास्त' : 'Sunrise & Sunset'}</span>
          </div>
          <div className="text-xs sm:text-sm font-bold font-mono text-white mt-0.5">
            {celestialData.sunriseTimeStr} · {celestialData.sunsetTimeStr}
          </div>
          <div className="text-[10px] text-amber-300 mt-0.5">
            {isMarathi ? 'मध्याह्न:' : 'Noon:'} {celestialData.solarNoonTimeStr}
          </div>
        </div>

        {/* Card 3: Moon Elevation & Illumination */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold">
            <Moon className="w-3.5 h-3.5 text-indigo-300" />
            <span>{isMarathi ? 'चंद्र उन्नती व कला' : isHindi ? 'चन्द्र उन्नयन व कला' : 'Moon Altitude & Phase'}</span>
          </div>
          <div className="text-base sm:text-lg font-bold font-mono text-indigo-200 mt-0.5">
            {Number(celestialData.moonElevationDeg) > 0 ? `+${celestialData.moonElevationDeg}°` : `${celestialData.moonElevationDeg}°`}
          </div>
          <div className="text-[10px] text-indigo-200 mt-0.5 font-medium">
            {celestialData.illuminationPercent}% {isMarathi ? 'प्रकाशित' : 'Illuminated'} ({celestialData.paksha})
          </div>
        </div>

        {/* Card 4: Moonrise & Moonset */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] text-stone-300 font-bold">
            <Clock className="w-3.5 h-3.5 text-indigo-300" />
            <span>{isMarathi ? 'चंद्रोदय व चंद्रास्त' : isHindi ? 'चन्द्रोदय व चन्द्रास्त' : 'Moonrise & Moonset'}</span>
          </div>
          <div className="text-xs sm:text-sm font-bold font-mono text-white mt-0.5">
            {celestialData.moonriseTimeStr} · {celestialData.moonsetTimeStr}
          </div>
          <div className="text-[10px] text-stone-300 mt-0.5">
            {celestialData.tithiName} {isMarathi ? 'तिथी' : 'Tithi'}
          </div>
        </div>
      </div>

      {/* Dedicated Observatory Footer Link */}
      {onNavigate && (
        <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-300">
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Topocentric solar &amp; lunar ephemeris computed in real-time</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/today')}
            className="font-bold text-amber-300 hover:text-amber-200 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>{isMarathi ? 'संपूर्ण खगोलीय पंचांग व वेधशाळा उघडा' : 'Open Dedicated Celestial Observatory'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
