import React, { useState, useMemo } from 'react';
import {
  Users,
  Clock,
  TrendingUp,
  Landmark,
  Plus,
  Calendar,
  Search,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  DollarSign,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { ApplicantVerification } from '../types';

interface AdminDashboardProps {
  applicants: ApplicantVerification[];
  onApproveApplicant: (id: string) => void;
  onRejectApplicant: (id: string) => void;
  onOpenPostNewsModal: () => void;
  onOpenNewEventModal: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  applicants,
  onApproveApplicant,
  onRejectApplicant,
  onOpenPostNewsModal,
  onOpenNewEventModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFinancialReport, setShowFinancialReport] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const itemsPerPage = 4;

  const handleApprove = (app: ApplicantVerification) => {
    onApproveApplicant(app.id);
    setToastMessage(`Approved ${app.applicantName} for verified alumni status.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleReject = (app: ApplicantVerification) => {
    onRejectApplicant(app.id);
    setToastMessage(`Verification request for ${app.applicantName} was declined.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredApplicants = useMemo(() => {
    return applicants.filter((app) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        app.applicantName.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.degreeMajor.toLowerCase().includes(q) ||
        String(app.classYear).includes(q) ||
        app.status.toLowerCase().includes(q)
      );
    });
  }, [applicants, searchQuery]);

  const pendingCount = applicants.filter((a) => a.status === 'Pending').length;
  const paginatedApplicants = filteredApplicants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredApplicants.length / itemsPerPage) || 1;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#0c1611] text-emerald-100 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-500/40 animate-in slide-in-from-bottom-5">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-2">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight">
              Admin Dashboard
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Admin: Olatunji Feyisayo</span>
            </span>
          </div>
          <p className="text-sm sm:text-base text-emerald-200/70">
            Welcome back, <strong className="text-emerald-300 font-semibold">Olatunji Feyisayo</strong>. Manage verified alumni records, dispatches, and governance.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenPostNewsModal}
            id="admin-post-news-btn"
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post News</span>
          </button>

          <button
            onClick={onOpenNewEventModal}
            id="admin-new-event-btn"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#0a150f] border border-emerald-600 text-emerald-400 text-xs font-semibold rounded-lg hover:bg-emerald-950/60 hover:text-emerald-300 transition-colors shadow-2xs cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>New Event</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Card 1: Total Members */}
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-400 mb-4">
            <span className="text-xs font-medium text-emerald-200/80">Total Members</span>
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-white mb-1.5">
              12,450
            </div>
            <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <span>↑</span> +5% this month
            </div>
          </div>
        </div>

        {/* Card 2: Pending Verifications */}
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-400 mb-4">
            <span className="text-xs font-medium text-emerald-200/80">Pending Verifications</span>
            <Clock className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-white mb-1.5">
              {pendingCount || 42}
            </div>
            <div className="text-xs text-amber-400 font-medium">
              Requires attention
            </div>
          </div>
        </div>

        {/* Card 3: Active Engagements */}
        <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-400 mb-4">
            <span className="text-xs font-medium text-emerald-200/80">Active Engagements</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-white mb-1.5">
              3,890
            </div>
            <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <span>↑</span> +12% this month
            </div>
          </div>
        </div>

        {/* Card 4: Financial Snapshot */}
        <div className="bg-[#08100c] text-white rounded-xl p-6 shadow-xl flex flex-col justify-between border border-[#1b3629]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Landmark className="w-4 h-4 text-emerald-400" />
              <h3 className="font-serif text-lg font-bold text-white tracking-tight">
                Financial Snapshot
              </h3>
            </div>
            <p className="text-[11px] text-emerald-400/70 mb-4">Phase 1 Summary</p>

            {/* Paid Memberships metric */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-emerald-200/70">Paid Memberships</span>
                <span className="font-semibold text-emerald-300">$142,500</span>
              </div>
              <div className="w-full h-1.5 bg-[#13281e] rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[78%]" />
              </div>
            </div>

            {/* Donations (MTD) metric */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-emerald-200/70">Donations (MTD)</span>
                <span className="font-semibold text-emerald-300">$28,400</span>
              </div>
              <div className="w-full h-1.5 bg-[#13281e] rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full w-[65%]" />
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowFinancialReport(true)}
            className="w-full py-2 px-3 rounded-lg border border-emerald-700/60 text-xs font-semibold text-emerald-300 hover:bg-[#13281e] transition-colors text-center cursor-pointer"
          >
            View Detailed Report
          </button>
        </div>
      </div>

      {/* Member Management Section */}
      <section className="bg-[#0c1611] rounded-xl border border-[#183024] shadow-xl overflow-hidden">
        {/* Section Header */}
        <div className="p-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#162a20]">
          <h2 className="font-serif text-2xl font-bold text-white tracking-tight">
            Member Management
          </h2>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-1.5 text-xs text-white placeholder-emerald-800/60 focus:outline-none focus:ring-1 focus:ring-emerald-500 pl-8"
            />
            <Search className="w-3.5 h-3.5 text-emerald-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-emerald-100">
            <thead className="bg-[#08100c] text-emerald-400 font-semibold border-b border-[#162a20] uppercase tracking-wider text-[11px]">
              <tr>
                <th scope="col" className="py-3.5 px-6">
                  Applicant Name
                </th>
                <th scope="col" className="py-3.5 px-6">
                  Class Year
                </th>
                <th scope="col" className="py-3.5 px-6">
                  Degree/Major
                </th>
                <th scope="col" className="py-3.5 px-6">
                  Status
                </th>
                <th scope="col" className="py-3.5 px-6 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162a20]">
              {paginatedApplicants.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-emerald-400/60">
                    No applicant verification records match your search.
                  </td>
                </tr>
              ) : (
                paginatedApplicants.map((app) => (
                  <tr key={app.id} className="hover:bg-[#13281e]/50 transition-colors">
                    {/* Applicant Name & Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={app.avatarUrl}
                          alt={app.applicantName}
                          className="w-9 h-9 rounded-full object-cover border border-[#183024] shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-xs text-white">
                            {app.applicantName}
                          </p>
                          <p className="text-[11px] text-emerald-200/60">
                            {app.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Class Year */}
                    <td className="py-4 px-6 font-medium text-emerald-200">
                      {app.classYear}
                    </td>

                    {/* Degree / Major */}
                    <td className="py-4 px-6 font-medium text-emerald-200">
                      {app.degreeMajor}
                    </td>

                    {/* Status Pill Badge */}
                    <td className="py-4 px-6">
                      {app.status === 'Pending' ? (
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-950/70 text-amber-300 border border-amber-800/50">
                          Pending
                        </span>
                      ) : app.status === 'Approved' ? (
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-800/50">
                          Approved
                        </span>
                      ) : (
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-rose-950/70 text-rose-300 border border-rose-800/50">
                          Rejected
                        </span>
                      )}
                    </td>

                    {/* Actions: Approve & Reject buttons */}
                    <td className="py-4 px-6 text-right">
                      {app.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-2.5">
                          <button
                            onClick={() => handleApprove(app)}
                            title="Approve Member Verification"
                            className="text-emerald-400 hover:text-emerald-300 p-1 rounded-md hover:bg-[#13281e] transition-colors cursor-pointer"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleReject(app)}
                            title="Decline Verification"
                            className="text-rose-400 hover:text-rose-300 p-1 rounded-md hover:bg-rose-950/50 transition-colors cursor-pointer"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-emerald-400/60">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer with Pagination */}
        <div className="p-4 px-6 bg-[#08100c] border-t border-[#162a20] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/70">
          <div>
            Showing 1 to {Math.min(paginatedApplicants.length, filteredApplicants.length)} of {applicants.length || 42} entries
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="py-1.5 px-3 rounded-lg border border-[#183024] bg-[#0c1611] text-emerald-300 font-medium hover:bg-[#13281e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Prev
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="py-1.5 px-3 rounded-lg border border-[#183024] bg-[#0c1611] text-emerald-300 font-medium hover:bg-[#13281e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Financial Snapshot Modal */}
      {showFinancialReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#0c1611] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#183024]">
            <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
              <div className="flex items-center gap-2">
                <Landmark className="w-5 h-5 text-emerald-400" />
                <h3 className="font-serif text-xl font-bold text-white">Alumni Advancement Financial Report</h3>
              </div>
              <button
                onClick={() => setShowFinancialReport(false)}
                className="text-emerald-500/70 hover:text-emerald-300 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-4 text-xs text-emerald-100/80">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#08100c] border border-[#1b3629] rounded-xl">
                  <p className="text-emerald-400 font-medium">Fiscal Year Target</p>
                  <p className="font-serif text-2xl font-bold text-white mt-1">$2,500,000</p>
                  <p className="text-[11px] text-emerald-400 font-medium mt-1">68% of Annual Goal Reached</p>
                </div>

                <div className="p-4 bg-[#08100c] border border-[#1b3629] rounded-xl">
                  <p className="text-emerald-400 font-medium">Endowment Yield</p>
                  <p className="font-serif text-2xl font-bold text-white mt-1">7.4% ARR</p>
                  <p className="text-[11px] text-emerald-200/60 mt-1">Managed by Heritage Trustees</p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Fund Allocation Breakdown</h4>
                <div className="space-y-2 bg-[#08100c] p-4 rounded-xl border border-[#1b3629]">
                  <div className="flex justify-between items-center text-xs">
                    <span>Undergraduate Scholarships</span>
                    <span className="font-semibold text-emerald-300">$840,000 (49%)</span>
                  </div>
                  <div className="w-full h-2 bg-[#13281e] rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[49%]" />
                  </div>

                  <div className="flex justify-between items-center text-xs pt-2">
                    <span>Faculty Chairs & Fellowships</span>
                    <span className="font-semibold text-emerald-300">$520,000 (31%)</span>
                  </div>
                  <div className="w-full h-2 bg-[#13281e] rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 w-[31%]" />
                  </div>

                  <div className="flex justify-between items-center text-xs pt-2">
                    <span>Campus Innovation Pavilions</span>
                    <span className="font-semibold text-emerald-300">$340,000 (20%)</span>
                  </div>
                  <div className="w-full h-2 bg-[#13281e] rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-[20%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-[#162a20]">
              <button
                onClick={() => setShowFinancialReport(false)}
                className="px-5 py-2 text-xs font-bold bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
