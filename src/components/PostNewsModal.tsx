import React, { useState } from 'react';
import { Newspaper, Image, Tag, Plus, CheckCircle2 } from 'lucide-react';
import { AlumniNews } from '../types';

interface PostNewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostNews: (news: AlumniNews) => void;
}

export const PostNewsModal: React.FC<PostNewsModalProps> = ({
  isOpen,
  onClose,
  onPostNews
}) => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState<'Achievement' | 'Campus' | 'Advancement' | 'Research'>('Advancement');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newArticle: AlumniNews = {
      id: `news-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim() || 'Exciting development shared across the global Heritage Link network.',
      category,
      imageUrl,
      date: 'Today',
      author: 'Alumni Association Editor',
      readTime: '3 min read'
    };

    onPostNews(newArticle);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024] text-white">
        <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40 flex items-center justify-center">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">Post Alumni News</h3>
              <p className="text-xs text-emerald-200/70">Publish a dispatch or campus milestone</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-400/60 hover:text-emerald-200 p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Headline Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Heritage Alumni Launch Global Climate Tech Incubator"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Advancement" className="bg-[#0c1611] text-white">Advancement & Giving</option>
              <option value="Achievement" className="bg-[#0c1611] text-white">Alumni Achievement</option>
              <option value="Campus" className="bg-[#0c1611] text-white">Campus Developments</option>
              <option value="Research" className="bg-[#0c1611] text-white">Faculty & Research</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Summary / Excerpt *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Provide a concise 2-3 sentence overview..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Cover Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#162a20]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-emerald-300/70 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer"
            >
              Publish to Network
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
