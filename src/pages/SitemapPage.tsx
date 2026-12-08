import React from 'react';
import { LanguageCode } from '../types';
import { FESTIVALS_2027, MUHURATS_2027, RASHIFAL_DATA, ARTICLES_DATA } from '../data/calendarData';
import { FAMOUS_TEMPLES } from '../data/templesData';
import { CITIES } from '../data/panchangEngine';
import { MONTH_NAMES, MONTH_DISPLAY_NAMES } from '../utils/seoEngine';
import { getUIText } from '../data/localization';
import Breadcrumbs from '../components/Breadcrumbs';
import AdSlot from '../components/AdSlot';
import {
  FileText,
  Calendar,
  Sparkles,
  Landmark,
  Calculator,
  Compass,
  Heart,
  ExternalLink,
  ShieldCheck,
  Moon,
  Sun,
  Globe,
  MapPin,
  BookOpen
} from 'lucide-react';

interface SitemapPageProps {
  currentLang?: LanguageCode;
  onNavigate: (path: string) => void;
  isCitiesDirectory?: boolean;
}

export default function SitemapPage({ currentLang = 'en', onNavigate, isCitiesDirectory = false }: SitemapPageProps) {
  const isMarathi = currentLang === 'mr';
  const isHindi = currentLang === 'hi';

  const breadcrumbs = [
    { name: getUIText(currentLang, 'home', 'Home'), url: '/' },
    {
      name: isCitiesDirectory
        ? 'City Panchang & Choghadiya Directory'
        : isMarathi
        ? 'साईटमॅप (सर्व पानांची सूची)'
        : 'HTML Sitemap (Complete Page Directory)',
      url: isCitiesDirectory ? '/cities' : '/sitemap'
    }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

      {/* Hero Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#FAF5F0] to-[#F5ECE5] rounded-3xl border border-[#E8DCD4] shadow-xs">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-amber-300 text-xs font-bold text-[#9A3412] mb-2 shadow-2xs">
          <FileText className="w-3.5 h-3.5" />
          <span>{isCitiesDirectory ? '239+ Global Cities · Topocentric Horizon Astronomy' : '100% Crawlable Internal Linking & SEO Index'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif">
          {isCitiesDirectory
            ? (isMarathi
                ? 'शहरानुसार पंचांग व चौघडिया निर्देशिका (२३९+ जागतिक शहरे)'
                : isHindi
                ? 'शहरानुसार पंचांग एवं चौघड़िया डायरेक्टरी (२३९+ वैश्विक शहर)'
                : 'City Panchang & Choghadiya Directory (239+ Global Cities)')
            : isMarathi
            ? 'न्यूजदर्शन सर्वसमावेशक साईटमॅप'
            : isHindi
            ? 'न्यूजदर्शन सम्पूर्ण साईटमैप'
            : 'NewsDarshan Complete HTML Sitemap'}
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          {isCitiesDirectory
            ? 'Select your city in India or across 20+ global diaspora countries (USA, UK, Canada, UAE, Australia, Singapore) for coordinate-accurate Sunrise, Sunset, Tithi, Nakshatra, Rahu Kaal, and 16 Choghadiya timings.'
            : isMarathi
            ? 'सर्व १२ महिने, ५०+ प्रसिद्ध मंदिरे, ३०+ वैदिक सण व उत्सव, कुंडली व ज्योतिष टूल्स, आणि दैनिक पंचांग पानांची थेट सूची.'
            : 'Access every single verified section of the NewsDarshan portal: 12 monthly calendars, 50+ temple guides, 30+ festival muhurats, daily horoscope, and Vedic calculators with zero orphan pages.'}
        </p>
      </div>

      <AdSlot type="top" />

      {/* Grid of Categorized Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Category 1: Core Daily Panchang & Celestial */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Sun className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold">Daily Panchang & Timings</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <a href="/today" onClick={(e) => handleLinkClick(e, '/today')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Today Panchang & Real-time Tithi
              </a>
            </li>
            <li>
              <a href="/moon-phase" onClick={(e) => handleLinkClick(e, '/moon-phase')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Live Moon Phase Tracker (चन्द्र दर्शन)
              </a>
            </li>
            <li>
              <a href="/choghadiya" onClick={(e) => handleLinkClick(e, '/choghadiya')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Day & Night Choghadiya Timings
              </a>
            </li>
            <li>
              <a href="/muhurat" onClick={(e) => handleLinkClick(e, '/muhurat')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Shubh Muhurat 2027 Directory
              </a>
            </li>
            <li>
              <a href="/sun-visualization" onClick={(e) => handleLinkClick(e, '/sun-visualization')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Astronomical Sun Solar Arc & Altitude (सूर्य चाप)
              </a>
            </li>
          </ul>
        </section>

        {/* Category 2: 12 Months 2027 Calendars */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Calendar className="w-5 h-5 text-[#9A3412]" />
            <h2 className="text-base font-bold">12 Months Hindu Calendar 2027</h2>
          </div>
          <ul className="grid grid-cols-2 gap-1.5 text-xs">
            {MONTH_NAMES.map((m) => (
              <li key={m}>
                <a href={`/hindu-calendar-2027/${m}`} onClick={(e) => handleLinkClick(e, `/hindu-calendar-2027/${m}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                  • {MONTH_DISPLAY_NAMES[m]} 2027
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Category 3: Regional Calendars (All 11 Traditions) */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Compass className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold">11 Regional Hindu Calendars</h2>
          </div>
          <ul className="grid grid-cols-2 gap-1.5 text-xs">
            {[
              { slug: '/marathi-calendar-2027', label: 'Marathi (मराठी)' },
              { slug: '/gujarati-calendar-2027', label: 'Gujarati (ગુજરાતી)' },
              { slug: '/telugu-calendar-2027', label: 'Telugu (తెలుగు)' },
              { slug: '/tamil-calendar-2027', label: 'Tamil (தமிழ்)' },
              { slug: '/kannada-calendar-2027', label: 'Kannada (ಕನ್ನಡ)' },
              { slug: '/malayalam-calendar-2027', label: 'Malayalam (മലയാളം)' },
              { slug: '/bengali-calendar-2027', label: 'Bengali (বাংলা)' },
              { slug: '/odia-calendar-2027', label: 'Odia (ଓଡ଼ିଆ)' },
              { slug: '/hindi-calendar-2027', label: 'Hindi (हिन्दी)' },
              { slug: '/punjabi-calendar-2027', label: 'Punjabi (ਪੰਜਾਬੀ)' },
              { slug: '/assamese-calendar-2027', label: 'Assamese (অসমীয়া)' }
            ].map((rc) => (
              <li key={rc.slug}>
                <a href={rc.slug} onClick={(e) => handleLinkClick(e, rc.slug)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                  • {rc.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Category 4: Auspicious Shubh Muhurats 2027 */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Heart className="w-5 h-5 text-rose-600" />
            <h2 className="text-base font-bold">Shubh Muhurats 2027</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm">
            {MUHURATS_2027.map((m) => (
              <li key={m.id}>
                <a href={`/${m.slug}`} onClick={(e) => handleLinkClick(e, `/${m.slug}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                  → {m.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Category 5: 12 Rashis / Daily Rashifal */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold">12 Rashis / Daily Rashifal</h2>
          </div>
          <ul className="grid grid-cols-2 gap-1.5 text-xs">
            {RASHIFAL_DATA.map((r) => (
              <li key={r.rashiId}>
                <a href={`/rashifal/${r.rashiId}-rashi`} onClick={(e) => handleLinkClick(e, `/rashifal/${r.rashiId}-rashi`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                  • {r.nameHi} ({r.westernSign})
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Category 6: Vedic Astrology Calculators */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Calculator className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold">Vedic Astrology Calculators</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <a href="/kundli-milan" onClick={(e) => handleLinkClick(e, '/kundli-milan')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Kundli Milan (36 Gunas) (कुंडली गुण मिलान)
              </a>
            </li>
            <li>
              <a href="/sade-sati" onClick={(e) => handleLinkClick(e, '/sade-sati')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Shani Sade Sati & Dhaiya Checker (साढ़े साती)
              </a>
            </li>
            <li>
              <a href="/manglik-dosha" onClick={(e) => handleLinkClick(e, '/manglik-dosha')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Manglik Dosha (Kuja Dosha) Checker (मांगलिक दोष)
              </a>
            </li>
            <li>
              <a href="/date-converter" onClick={(e) => handleLinkClick(e, '/date-converter')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Hindu Date & Tithi Converter (तिथि कनवर्टर)
              </a>
            </li>
            <li>
              <a href="/vedic-age-calculator" onClick={(e) => handleLinkClick(e, '/vedic-age-calculator')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Vedic Solar & Lunar Age Calculator (आयु कैलकुलेटर)
              </a>
            </li>
            <li>
              <a href="/baby-names" onClick={(e) => handleLinkClick(e, '/baby-names')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Vedic Hindu Baby Names Directory
              </a>
            </li>
          </ul>
        </section>

        {/* Category 7: Vrats, Ekadashi, Purnima & Holidays */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Moon className="w-5 h-5 text-purple-600" />
            <h2 className="text-base font-bold">Vrats & Fasting Observances</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <a href="/festivals/2027" onClick={(e) => handleLinkClick(e, '/festivals/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Hindu Festivals 2027 Master Hub
              </a>
            </li>
            <li>
              <a href="/vrat" onClick={(e) => handleLinkClick(e, '/vrat')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Vrat & Fasting Hub 2027
              </a>
            </li>
            <li>
              <a href="/ekadashi/2027" onClick={(e) => handleLinkClick(e, '/ekadashi/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Ekadashi 2027 Fasting & Parana Timings
              </a>
            </li>
            <li>
              <a href="/purnima/2027" onClick={(e) => handleLinkClick(e, '/purnima/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Purnima 2027 Full Moon Dates
              </a>
            </li>
            <li>
              <a href="/amavasya/2027" onClick={(e) => handleLinkClick(e, '/amavasya/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Amavasya 2027 New Moon Dates
              </a>
            </li>
            <li>
              <a href="/holidays/2027" onClick={(e) => handleLinkClick(e, '/holidays/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Gazetted Government Holidays 2027
              </a>
            </li>
            <li>
              <a href="/bank-holidays/2027" onClick={(e) => handleLinkClick(e, '/bank-holidays/2027')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → RBI Bank Holidays 2027 by State
              </a>
            </li>
          </ul>
        </section>

        {/* Category 8: Famous Hindu Temples & Darshan */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <Landmark className="w-5 h-5 text-amber-600" />
            <h2 className="text-base font-bold">Famous Temples ({FAMOUS_TEMPLES.length})</h2>
          </div>
          <ul className="space-y-1.5 text-xs max-h-56 overflow-y-auto pr-1">
            {FAMOUS_TEMPLES.map((t) => (
              <li key={t.id}>
                <a href={`/temples/${t.id}`} onClick={(e) => handleLinkClick(e, `/temples/${t.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                  • {t.name} ({t.city})
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Category 9: Vedic Astrology & Calendar Articles */}
        <section className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <h2 className="text-base font-bold">Vedic Astrology & Articles</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm">
            {ARTICLES_DATA.map((art) => (
              <li key={art.slug}>
                <a href={`/articles/${art.slug}`} onClick={(e) => handleLinkClick(e, `/articles/${art.slug}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                  → {art.title}
                </a>
              </li>
            ))}
            <li>
              <a href="/panchang-methodology" onClick={(e) => handleLinkClick(e, '/panchang-methodology')} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left block">
                → Surya Siddhanta Panchang Methodology
              </a>
            </li>
          </ul>
        </section>

      </div>

      {/* Major Festivals Direct Crawlable Links */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-[#9A3412] font-bold font-serif pb-2 border-b border-stone-200">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-bold">Major Hindu Festivals 2027 Direct Directory</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
          {FESTIVALS_2027.map((f) => (
            <a
              key={f.id}
              href={`/festivals/${f.slug}`}
              onClick={(e) => handleLinkClick(e, `/festivals/${f.slug}`)}
              className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:bg-amber-50/40 transition-all text-stone-800 hover:text-[#9A3412] block no-underline"
            >
              <div className="font-bold font-serif">{f.name}</div>
              <div className="text-[11px] text-stone-500 font-hindi">{f.nameHi} · {f.date2027}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Global Hindu Diaspora & City-Wise Panchang Directory */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-[#9A3412] shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif">
                {isMarathi
                  ? 'जागतिक हिंदू शहर पंचांग सूची (Global City Panchang SEO Index)'
                  : isHindi
                  ? 'वैश्विक हिन्दू नगर पंचांग सूची (Global City Panchang Index)'
                  : 'Global Hindu Diaspora & City Panchang Directory (100+ Cities)'}
              </h2>
              <p className="text-xs text-stone-500">
                Direct links with city-tailored astronomical coordinates, local sunrise/sunset, Choghadiya, and Udaya Tithi calculations.
              </p>
            </div>
          </div>
        </div>

        {/* Sub-grids for Regional Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* North America (USA & Canada) */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🇺🇸 🇨🇦 North America (USA & Canada)</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.region === 'North America' || c.country === 'United States' || c.country === 'Canada').map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.country})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Europe & UK */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🇬🇧 🇩🇪 🇳🇱 Europe & United Kingdom</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.region === 'Europe & United Kingdom' || ['United Kingdom', 'Germany', 'Netherlands', 'France'].includes(c.country)).map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.country})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Middle East */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🇦🇪 🇸🇦 🇴🇲 Middle East & Gulf</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.region === 'Middle East' || ['United Arab Emirates', 'Saudi Arabia', 'Oman', 'Kuwait', 'Qatar'].includes(c.country)).map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.country})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Southeast Asia & Oceania */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🇲🇾 🇸🇬 🇦🇺 🇳🇿 SE Asia & Oceania</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.region === 'Southeast Asia & Oceania' || ['Australia', 'New Zealand', 'Malaysia', 'Singapore'].includes(c.country)).map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.country})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Historic Diaspora Hubs */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🏝️ Historic Diaspora & Sacred Sites</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.region === 'Historic Diaspora Hubs' || ['Mauritius', 'Fiji', 'South Africa', 'Trinidad and Tobago', 'Guyana', 'Nepal'].includes(c.country)).map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.country})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sacred Indian Pilgrimages & Metros */}
          <div className="space-y-2 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-stone-200">
              <span>🕉️ Sacred Indian Pilgrimages & Metros</span>
            </h3>
            <ul className="space-y-1.5 text-xs max-h-52 overflow-y-auto pr-1">
              {CITIES.filter(c => c.country === 'India' && (c.category === 'pilgrimage' || c.category === 'metro')).map((c) => (
                <li key={c.id}>
                  <a href={`/panchang/${c.id}`} onClick={(e) => handleLinkClick(e, `/panchang/${c.id}`)} className="text-stone-700 hover:text-[#9A3412] font-medium hover:underline text-left truncate block w-full">
                    • {c.name} ({c.state})
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Institutional & E-E-A-T Pages */}
      <section className="bg-stone-100 p-6 rounded-3xl border border-stone-200 text-xs text-stone-600 space-y-3">
        <div className="font-bold text-stone-800 uppercase tracking-wider">Editorial & Governance Directory</div>
        <div className="flex flex-wrap gap-4">
          <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-[#9A3412] hover:underline font-medium">About NewsDarshan</a>
          <a href="/editorial-policy" onClick={(e) => handleLinkClick(e, '/editorial-policy')} className="hover:text-[#9A3412] hover:underline font-medium">Editorial Policy</a>
          <a href="/panchang-methodology" onClick={(e) => handleLinkClick(e, '/panchang-methodology')} className="hover:text-[#9A3412] hover:underline font-medium">Panchang Methodology</a>
          <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-[#9A3412] hover:underline font-medium">Contact Us</a>
          <a href="/privacy-policy" onClick={(e) => handleLinkClick(e, '/privacy-policy')} className="hover:text-[#9A3412] hover:underline font-medium">Privacy Policy</a>
          <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="hover:text-[#9A3412] hover:underline font-medium">Terms of Use</a>
          <a href="/disclaimer" onClick={(e) => handleLinkClick(e, '/disclaimer')} className="hover:text-[#9A3412] hover:underline font-medium">Disclaimer</a>
        </div>
      </section>

      <AdSlot type="before-footer" />
    </div>
  );
}
