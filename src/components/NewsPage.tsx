import React, { useState } from 'react';
import { Newspaper, Calendar, Clock, Tag, ArrowRight, BookOpen, Share2 } from 'lucide-react';
import { AlumniNews } from '../types';

interface NewsPageProps {
  news: AlumniNews[];
}

export const NewsPage: React.FC<NewsPageProps> = ({ news }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingArticle, setReadingArticle] = useState<AlumniNews | null>(null);

  const categories = ['All', 'Advancement', 'Achievement', 'Campus', 'Research'];

  const filteredNews = news.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      {/* Header */}
      <div className="mb-8 pb-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
          Alumni News & Dispatches
        </h1>
        <p className="text-sm sm:text-base text-emerald-200/70">
          Read the latest breakthroughs, philanthropic milestones, and alumni spotlights.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-black font-bold shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                : 'bg-[#0c1611] border border-[#183024] text-emerald-200 hover:bg-[#13281e]'
            }`}
          >
            {cat === 'All' ? 'All Stories' : cat}
          </button>
        ))}
      </div>

      {/* Featured Headline */}
      {filteredNews[0] && (
        <div
          onClick={() => setReadingArticle(filteredNews[0])}
          className="bg-[#0c1611] rounded-2xl border border-[#183024] overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all cursor-pointer mb-10 group grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 h-64 lg:h-96 relative overflow-hidden bg-[#08100c]">
            <img
              src={filteredNews[0].imageUrl}
              alt={filteredNews[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 bg-[#060c08]/90 text-emerald-300 border border-emerald-800/40 text-xs font-semibold px-3 py-1 rounded-md">
              Featured Story
            </div>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 px-2.5 py-0.5 rounded">
                  {filteredNews[0].category}
                </span>
                <span className="text-xs text-emerald-400/80">{filteredNews[0].readTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                {filteredNews[0].title}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed mb-6">
                {filteredNews[0].summary}
              </p>
            </div>
            <div className="pt-4 border-t border-[#162a20] flex items-center justify-between text-xs text-emerald-200/70">
              <span>{filteredNews[0].date} • {filteredNews[0].author}</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Story <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Remaining News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.slice(1).map((item) => (
          <div
            key={item.id}
            onClick={() => setReadingArticle(item)}
            className="bg-[#0c1611] rounded-xl border border-[#183024] overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="h-48 relative overflow-hidden bg-[#08100c]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-[#0c1611]/90 text-emerald-300 border border-[#183024] text-[11px] font-semibold px-2 py-0.5 rounded shadow-xs">
                  {item.category}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-lg font-bold text-white mb-2 leading-snug group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-emerald-100/70 line-clamp-3 leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 flex items-center justify-between border-t border-[#162a20] text-xs text-emerald-200/60 mt-2">
              <span>{item.date}</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                Read <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Article Reading Modal */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#0c1611] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#183024] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
              <span className="text-xs font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800/60 px-3 py-1 rounded-full">
                {readingArticle.category}
              </span>
              <button
                onClick={() => setReadingArticle(null)}
                className="text-emerald-500/70 hover:text-emerald-300 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {readingArticle.title}
              </h2>
              <div className="flex items-center gap-3 text-xs text-emerald-200/70 pb-2 border-b border-[#162a20]">
                <span>Published {readingArticle.date}</span>
                <span>•</span>
                <span>By {readingArticle.author}</span>
                <span>•</span>
                <span>{readingArticle.readTime}</span>
              </div>

              <div className="rounded-xl overflow-hidden h-64 w-full bg-[#08100c]">
                <img
                  src={readingArticle.imageUrl}
                  alt={readingArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                <p className="font-medium text-white">{readingArticle.summary}</p>
                <p>
                  The initiative exemplifies the enduring commitment of the Heritage Link alumni community to driving global progress and supporting the next generation of visionary scholars.
                </p>
                <p>
                  With support from international chapters in London, New York, and San Francisco, this milestone represents our shared dedication to excellence, ethical leadership, and innovation.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#162a20]">
              <button
                onClick={() => {
                  alert('Story link copied to clipboard!');
                }}
                className="flex items-center gap-1.5 text-xs text-emerald-300 hover:text-emerald-200 cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share Article
              </button>
              <button
                onClick={() => setReadingArticle(null)}
                className="px-5 py-2 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
