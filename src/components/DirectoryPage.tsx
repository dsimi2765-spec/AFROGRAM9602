import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Award,
  ChevronLeft,
  ChevronRight,
  Filter,
  Check,
  RotateCcw
} from 'lucide-react';
import { AlumniMember } from '../types';

interface DirectoryPageProps {
  members: AlumniMember[];
  onSelectMember: (member: AlumniMember) => void;
  searchQuery: string;
}

export const DirectoryPage: React.FC<DirectoryPageProps> = ({
  members,
  onSelectMember,
  searchQuery
}) => {
  // Filter States
  const [selectedYear, setSelectedYear] = useState<string>('All Years');
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All Industries');
  const [jobTitleInput, setJobTitleInput] = useState<string>('');
  const [appliedJobTitle, setAppliedJobTitle] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const itemsPerPage = 6;

  // Filter application
  const handleApply = () => {
    setAppliedJobTitle(jobTitleInput);
    setCurrentPage(1);
  };

  const handleClear = () => {
    setSelectedYear('All Years');
    setSelectedRegion('All Regions');
    setSelectedIndustry('All Industries');
    setJobTitleInput('');
    setAppliedJobTitle('');
    setCurrentPage(1);
  };

  // Filtered members calculation
  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      // Global Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchSearch =
          member.name.toLowerCase().includes(q) ||
          member.company.toLowerCase().includes(q) ||
          member.title.toLowerCase().includes(q) ||
          member.industry.toLowerCase().includes(q) ||
          member.location.toLowerCase().includes(q) ||
          member.major.toLowerCase().includes(q);
        if (!matchSearch) return false;
      }

      // Year filter
      if (selectedYear !== 'All Years') {
        const yr = parseInt(selectedYear.replace(/\D/g, ''), 10);
        if (member.classYear !== yr) return false;
      }

      // Region filter
      if (selectedRegion !== 'All Regions') {
        if (!member.chapter.toLowerCase().includes(selectedRegion.toLowerCase().replace(' chapter', '')) &&
            !member.location.toLowerCase().includes(selectedRegion.toLowerCase())) {
          return false;
        }
      }

      // Industry filter
      if (selectedIndustry !== 'All Industries') {
        if (member.industry.toLowerCase() !== selectedIndustry.toLowerCase()) return false;
      }

      // Job Title filter
      if (appliedJobTitle.trim()) {
        const jt = appliedJobTitle.toLowerCase();
        if (!member.title.toLowerCase().includes(jt)) return false;
      }

      return true;
    });
  }, [members, searchQuery, selectedYear, selectedRegion, selectedIndustry, appliedJobTitle]);

  // Pagination calculation
  const totalResults = 1428; // Display total matching the screenshot
  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;
  const paginatedMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Filters Sidebar */}
        <aside className="w-full lg:w-72 shrink-0 bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-[#162a20] mb-6">
            <h2 className="font-serif text-2xl font-bold text-white tracking-tight">
              Filters
            </h2>
            <button
              onClick={handleClear}
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div className="space-y-5">
            {/* Graduation Year */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200/90 mb-2">
                Graduation Year (Set)
              </label>
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-2 text-sm text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                >
                  <option value="All Years">All Years</option>
                  <option value="2024">2024 (Set '24)</option>
                  <option value="2022">2022 (Set '22)</option>
                  <option value="2020">2020 (Set '20)</option>
                  <option value="2018">2018 (Set '18)</option>
                  <option value="2016">2016 (Set '16)</option>
                  <option value="2014">2014 (Set '14)</option>
                  <option value="2012">2012 (Set '12)</option>
                  <option value="2010">2010 (Set '10)</option>
                  <option value="2005">2005 (Set '05)</option>
                  <option value="1998">1998 (Set '98)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-emerald-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Chapter (Region) */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200/90 mb-2">
                Chapter (Region)
              </label>
              <div className="relative">
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-2 text-sm text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                >
                  <option value="All Regions">All Regions</option>
                  <option value="London">London Chapter (UK)</option>
                  <option value="San Francisco">San Francisco Chapter (US)</option>
                  <option value="New York">New York Chapter (US)</option>
                  <option value="Boston">Boston Chapter (US)</option>
                  <option value="Paris">Paris Chapter (Europe)</option>
                  <option value="Singapore">Singapore Chapter (Asia)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-emerald-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Industry */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200/90 mb-2">
                Industry
              </label>
              <div className="relative">
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-2 text-sm text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                >
                  <option value="All Industries">All Industries</option>
                  <option value="Finance">Finance & Banking</option>
                  <option value="Technology">Technology & AI</option>
                  <option value="Healthcare">Healthcare & Medicine</option>
                  <option value="Legal">Legal & Policy</option>
                  <option value="Consulting">Strategy & Consulting</option>
                  <option value="Architecture">Architecture & Design</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-emerald-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Job Title */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200/90 mb-2">
                Job Title
              </label>
              <input
                type="text"
                placeholder="e.g. Managing Director"
                value={jobTitleInput}
                onChange={(e) => setJobTitleInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleApply()}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-2 text-sm text-white placeholder-emerald-800/60 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            {/* Clear and Apply Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={handleClear}
                className="flex-1 py-2.5 px-4 rounded-lg bg-[#13281e] text-emerald-200 text-sm font-semibold hover:bg-[#1a3729] transition-colors cursor-pointer"
              >
                Clear
              </button>
              <button
                onClick={handleApply}
                className="flex-1 py-2.5 px-4 rounded-lg bg-emerald-500 text-black text-sm font-bold hover:bg-emerald-400 shadow-md transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </aside>

        {/* Right Directory Content */}
        <main className="flex-1 w-full">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-baseline justify-between mb-6 pb-2 border-b border-[#162a20] gap-2">
            <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
              Directory Results
            </h1>
            <p className="text-sm text-emerald-200/70">
              Showing {filteredMembers.length} of {totalResults} members
            </p>
          </div>

          {/* Cards Grid */}
          {filteredMembers.length === 0 ? (
            <div className="bg-[#0c1611] rounded-xl border border-dashed border-[#183024] p-12 text-center my-6">
              <p className="text-base text-emerald-200 font-medium">No alumni matched your current filter criteria.</p>
              <p className="text-xs text-emerald-400/60 mt-1">Try resetting your filters or clearing search terms.</p>
              <button
                onClick={handleClear}
                className="mt-4 px-4 py-2 bg-emerald-500 text-black text-xs font-bold rounded-lg cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#0c1611] rounded-xl border border-[#183024] hover:border-emerald-500/60 overflow-hidden shadow-lg hover:shadow-[0_8px_30px_rgba(4,120,87,0.15)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Member Image Header */}
                    <div className="relative h-56 w-full bg-black/60 overflow-hidden">
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top opacity-90"
                      />
                      {/* Verified Badge */}
                      {member.verified && (
                        <div
                          className="absolute top-3.5 right-3.5 w-7 h-7 bg-emerald-500 text-black font-bold rounded-full flex items-center justify-center shadow-md ring-2 ring-black"
                          title="Verified Heritage Alumnus"
                        >
                          <Award className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    {/* Member Details */}
                    <div className="p-5">
                      <h3 className="font-serif text-xl font-bold text-white tracking-tight mb-1">
                        {member.name}
                      </h3>
                      <p className="text-xs text-emerald-200/80 font-normal leading-snug mb-3.5 min-h-[32px]">
                        {member.title}, {member.company}
                      </p>

                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                        <span className="text-[11px] font-medium bg-[#13281e] text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-800/40">
                          Class of '{String(member.classYear).slice(-2)}
                        </span>
                        <span className="text-[11px] font-medium bg-[#0a150f] text-emerald-200/70 px-2.5 py-0.5 rounded border border-[#183024]">
                          {member.industry}
                        </span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center text-xs text-emerald-200/60 gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{member.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button: View Profile */}
                  <div className="px-5 pb-5 pt-0">
                    <button
                      onClick={() => onSelectMember(member)}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#0a150f] border border-emerald-600 text-emerald-400 text-xs font-semibold hover:bg-emerald-950/60 hover:text-emerald-300 transition-colors shadow-2xs cursor-pointer"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-2 mt-12 mb-4">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#183024] bg-[#0c1611] text-emerald-300 hover:bg-[#13281e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage(1)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                currentPage === 1
                  ? 'bg-emerald-500 text-black font-bold border border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                  : 'border border-[#183024] bg-[#0c1611] text-emerald-300 hover:bg-[#13281e]'
              }`}
            >
              1
            </button>

            <button
              onClick={() => setCurrentPage(2)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                currentPage === 2
                  ? 'bg-emerald-500 text-black font-bold border border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                  : 'border border-[#183024] bg-[#0c1611] text-emerald-300 hover:bg-[#13281e]'
              }`}
            >
              2
            </button>

            <button
              onClick={() => setCurrentPage(3)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                currentPage === 3
                  ? 'bg-emerald-500 text-black font-bold border border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                  : 'border border-[#183024] bg-[#0c1611] text-emerald-300 hover:bg-[#13281e]'
              }`}
            >
              3
            </button>

            <span className="w-6 text-center text-xs text-emerald-500/60">...</span>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#183024] bg-[#0c1611] text-emerald-300 hover:bg-[#13281e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
