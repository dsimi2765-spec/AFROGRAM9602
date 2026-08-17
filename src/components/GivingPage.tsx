import React, { useState } from 'react';
import { HeartHandshake, Award, TrendingUp, DollarSign, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { GivingCampaign } from '../types';

interface GivingPageProps {
  campaigns: GivingCampaign[];
  onOpenGivingModal: () => void;
}

export const GivingPage: React.FC<GivingPageProps> = ({
  campaigns,
  onOpenGivingModal
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-2">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
            Annual Giving & Advancement
          </h1>
          <p className="text-sm sm:text-base text-emerald-200/70">
            Your collective support sustains need-blind admissions, world-class faculty research, and campus revitalization.
          </p>
        </div>

        <button
          onClick={onOpenGivingModal}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] self-start md:self-auto cursor-pointer"
        >
          <HeartHandshake className="w-4 h-4 text-black" />
          <span>Make a Gift Now</span>
        </button>
      </div>

      {/* Impact Stats Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
          <p className="text-xs font-medium text-emerald-400">Total Raised (Fiscal Year)</p>
          <p className="font-serif text-3xl font-bold text-white mt-1">$2,142,500</p>
          <p className="text-[11px] text-emerald-400 font-medium mt-1">↑ 18% increase over FY23</p>
        </div>
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
          <p className="text-xs font-medium text-emerald-400">Active Alumni Donors</p>
          <p className="font-serif text-3xl font-bold text-white mt-1">1,840</p>
          <p className="text-[11px] text-emerald-200/70 mt-1">Across 32 global chapters</p>
        </div>
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
          <p className="text-xs font-medium text-emerald-400">Scholarships Endowed</p>
          <p className="font-serif text-3xl font-bold text-white mt-1">142</p>
          <p className="text-[11px] text-emerald-300 font-medium mt-1">100% need-based bursaries</p>
        </div>
      </div>

      {/* Campaigns Grid */}
      <h2 className="font-serif text-2xl font-bold text-white mb-6">Active Initiatives</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {campaigns.map((camp) => {
          const percent = Math.min(100, Math.round((camp.raised / camp.goal) * 100));
          return (
            <div
              key={camp.id}
              className="bg-[#0c1611] rounded-xl border border-[#183024] overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-48 relative overflow-hidden bg-[#08100c]">
                  <img
                    src={camp.imageUrl}
                    alt={camp.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-[#0c1611]/95 text-emerald-200 border border-[#183024] text-[11px] font-bold px-2.5 py-1 rounded shadow-xs">
                    {camp.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-white mb-2 leading-snug">
                    {camp.name}
                  </h3>
                  <p className="text-xs text-emerald-100/70 leading-relaxed mb-6">
                    {camp.description}
                  </p>

                  {/* Progress bar */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-white">${camp.raised.toLocaleString()}</span>
                      <span className="text-emerald-400">{percent}% of ${camp.goal.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#13281e] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-emerald-200/70">
                    {camp.donorCount} generous alumni contributors
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={onOpenGivingModal}
                  className="w-full py-2.5 bg-[#0a150f] border border-emerald-600 text-emerald-400 text-xs font-semibold rounded-lg hover:bg-emerald-950/60 hover:text-emerald-300 transition-colors shadow-2xs cursor-pointer"
                >
                  Support This Fund
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Honor Roll of Donors */}
      <section className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <Award className="w-5 h-5 text-emerald-400" />
          <h3 className="font-serif text-2xl font-bold text-white">Honor Roll of Benefactors</h3>
        </div>
        <p className="text-xs sm:text-sm text-emerald-200/70 mb-6">
          We gratefully recognize our alumni whose leadership gifts inspire the next generation.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 bg-[#08100c] rounded-lg border border-[#1b3629]">
            <p className="font-semibold text-white">The Chancellor's Circle</p>
            <p className="text-[11px] text-emerald-200/70 mt-0.5">$50,000+ Annual Gifts</p>
            <p className="text-emerald-400 font-medium mt-2">12 Endowed Donors</p>
          </div>
          <div className="p-3.5 bg-[#08100c] rounded-lg border border-[#1b3629]">
            <p className="font-semibold text-white">Heritage Dean's Fellows</p>
            <p className="text-[11px] text-emerald-200/70 mt-0.5">$10,000 - $49,999</p>
            <p className="text-emerald-400 font-medium mt-2">48 Benefactors</p>
          </div>
          <div className="p-3.5 bg-[#08100c] rounded-lg border border-[#1b3629]">
            <p className="font-semibold text-white">Founders Society</p>
            <p className="text-[11px] text-emerald-200/70 mt-0.5">$2,500 - $9,999</p>
            <p className="text-emerald-400 font-medium mt-2">156 Contributors</p>
          </div>
          <div className="p-3.5 bg-[#08100c] rounded-lg border border-[#1b3629]">
            <p className="font-semibold text-white">Century Club</p>
            <p className="text-[11px] text-emerald-200/70 mt-0.5">$500 - $2,499</p>
            <p className="text-emerald-400 font-medium mt-2">620 Alumni</p>
          </div>
        </div>
      </section>
    </div>
  );
};
