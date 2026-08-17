import React, { useState } from 'react';
import { UserCheck, Shield, CheckCircle2, GraduationCap } from 'lucide-react';
import { ApplicantVerification } from '../types';

interface JoinDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (applicant: ApplicantVerification) => void;
}

export const JoinDirectoryModal: React.FC<JoinDirectoryModalProps> = ({
  isOpen,
  onClose,
  onSubmitApplication
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [classYear, setClassYear] = useState('2020');
  const [degreeMajor, setDegreeMajor] = useState('B.A. Political Science');
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [chapter, setChapter] = useState('London Chapter');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newApp: ApplicantVerification = {
      id: `app-${Date.now()}`,
      applicantName: name.trim(),
      email: email.trim(),
      avatarUrl: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?q=80&w=400&auto=format&fit=crop`,
      classYear: parseInt(classYear, 10) || 2020,
      degreeMajor: degreeMajor.trim() || 'B.A. Economics',
      status: 'Pending',
      submittedDate: 'Just now',
      notes: `Applied for ${chapter} regional chapter registry.`
    };

    onSubmitApplication(newApp);
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024] text-white">
        <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">Join the Alumni Directory</h3>
              <p className="text-xs text-emerald-200/70">Heritage Link Member Verification</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-emerald-400/60 hover:text-emerald-200 p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-14 h-14 bg-emerald-950 text-emerald-400 border border-emerald-700/50 rounded-full mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-white">
              Verification Request Submitted!
            </h4>
            <p className="text-xs text-emerald-200/80 max-w-sm mx-auto leading-relaxed">
              Your application has been received and routed to the Heritage Alumni Records Committee. You can monitor the review in the Admin Verification queue.
            </p>
            <div className="pt-3">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-5 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Victoria Pendelton"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Primary Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="v.pendelton@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Graduation Year (Set) *
                </label>
                <select
                  value={classYear}
                  onChange={(e) => setClassYear(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="2024" className="bg-[#0c1611] text-white">2024 (Set '24)</option>
                  <option value="2022" className="bg-[#0c1611] text-white">2022 (Set '22)</option>
                  <option value="2020" className="bg-[#0c1611] text-white">2020 (Set '20)</option>
                  <option value="2018" className="bg-[#0c1611] text-white">2018 (Set '18)</option>
                  <option value="2015" className="bg-[#0c1611] text-white">2015 (Set '15)</option>
                  <option value="2012" className="bg-[#0c1611] text-white">2012 (Set '12)</option>
                  <option value="2005" className="bg-[#0c1611] text-white">2005 (Set '05)</option>
                  <option value="1998" className="bg-[#0c1611] text-white">1998 (Set '98)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Degree & Major *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. B.A. Economics & Finance"
                value={degreeMajor}
                onChange={(e) => setDegreeMajor(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Current Job Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Investment Associate"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Current Employer / Org
                </label>
                <input
                  type="text"
                  placeholder="e.g. Barclays Global"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Primary Regional Chapter
              </label>
              <select
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="London Chapter" className="bg-[#0c1611] text-white">London Chapter (UK)</option>
                <option value="San Francisco Chapter" className="bg-[#0c1611] text-white">San Francisco Chapter (US)</option>
                <option value="New York Chapter" className="bg-[#0c1611] text-white">New York Chapter (US)</option>
                <option value="Boston Chapter" className="bg-[#0c1611] text-white">Boston Chapter (US)</option>
                <option value="Paris Chapter" className="bg-[#0c1611] text-white">Paris Chapter (Europe)</option>
                <option value="Singapore Chapter" className="bg-[#0c1611] text-white">Singapore Chapter (Asia)</option>
              </select>
            </div>

            <div className="p-3 bg-[#08100c] border border-[#1b3629] rounded-lg flex items-center gap-2 text-[11px] text-emerald-300/80">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Records are cross-matched against institutional registrar graduation archives.</span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#162a20]">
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
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
