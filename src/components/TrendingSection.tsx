import React, { useState, useEffect } from 'react';
import { getTrendingArticles, TrendingArticle } from '../utils/trendingArticlesService';
import { Flame, Star, Zap, Eye, ChevronRight, Sparkles, TrendingUp } from 'lucide-react';

interface TrendingSectionProps {
  onNavigate: (path: string) => void;
  maxItems?: number;
}

export default function TrendingSection({ onNavigate, maxItems = 6 }: TrendingSectionProps) {
  const [articles, setArticles] = useState<TrendingArticle[]>(getTrendingArticles);

  useEffect(() => {
    const handleUpdate = () => {
      setArticles(getTrendingArticles());
    };
    window.addEventListener('nd_trending_updated', handleUpdate);
    window.addEventListener('nd_admin_dispatched', handleUpdate);
    return () => {
      window.removeEventListener('nd_trending_updated', handleUpdate);
      window.removeEventListener('nd_admin_dispatched', handleUpdate);
    };
  }, []);

  // Filter only active articles
  const activeArticles = articles.filter((a) => a.isActive);

  if (activeArticles.length === 0) return null;

  // Sort pinned first, then by virality / views
  const sortedArticles = [...activeArticles].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return (b.viralityScore || 0) - (a.viralityScore || 0);
  }).slice(0, maxItems);

  const getBadgeStyle = (badge: string) => {
    if (badge.includes('Trending')) return 'bg-rose-50 text-rose-700 border-rose-200';
    if (badge.includes('Top Read')) return 'bg-amber-50 text-amber-800 border-amber-200';
    if (badge.includes('Breaking')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (badge.includes('Sacred') || badge.includes('Special')) return 'bg-purple-50 text-purple-700 border-purple-200';
    return 'bg-stone-100 text-stone-700 border-stone-200';
  };

  return (
    <section className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-stone-100 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-xs">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900">
                Trending Vedic Stories & Sacred Guides
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-100 text-rose-700 border border-rose-200">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                LIVE FEED
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Most read temple darshan timings, auspicious muhurat deep dives, and Vedic astrological insights.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/temples')}
          className="text-xs font-bold text-[#9A3412] hover:text-[#7C2D12] inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer"
        >
          <span>View All Sacred Guides</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
        {sortedArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => onNavigate(article.url)}
            className="group relative p-4 rounded-2xl bg-stone-50/70 hover:bg-amber-50/50 border border-stone-200 hover:border-amber-400 transition-all duration-200 cursor-pointer flex flex-col justify-between hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getBadgeStyle(article.badge)}`}>
                  {article.badge}
                </span>

                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                  {article.category}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-serif font-bold text-stone-900 group-hover:text-[#9A3412] transition-colors leading-snug line-clamp-2">
                {article.title}
              </h3>

              {article.titleHi && (
                <p className="text-xs font-serif text-stone-500 mt-1 line-clamp-1">
                  {article.titleHi}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-stone-200/60 text-[11px] text-stone-500 font-mono">
              <span className="flex items-center gap-1 text-stone-400">
                <Eye className="w-3.5 h-3.5" />
                <span>{article.viewsToday.toLocaleString()} today</span>
              </span>

              <span className="inline-flex items-center gap-1 font-sans font-bold text-[#9A3412] text-xs group-hover:translate-x-1 transition-transform">
                <span>Read</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
