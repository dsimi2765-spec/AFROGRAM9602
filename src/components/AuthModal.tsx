import React, { useState, useEffect } from 'react';
import {
  Lock,
  Mail,
  User,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  GraduationCap,
  Sparkles,
  ArrowRight,
  KeyRound,
  AlertCircle
} from 'lucide-react';
import { AlumniMember, ApplicantVerification } from '../types';
import { mockCurrentAlumnus, mockAlumniMembers } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: AlumniMember, targetView?: 'admin' | 'profile' | 'home') => void;
  onRegisterSuccess: (user: AlumniMember, applicantData?: ApplicantVerification) => void;
  initialTab?: 'login' | 'admin' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
  initialTab = 'login'
}) => {
  const [tab, setTab] = useState<'login' | 'admin' | 'register'>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setLoginError('');
      setAdminError('');
      setRegError('');
    }
  }, [isOpen, initialTab]);

  // Sign In form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Admin Sign In form state
  const [adminEmail, setAdminEmail] = useState('o.feyisayo@heritagelink.org');
  const [adminPassword, setAdminPassword] = useState('Admin@2024');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminError, setAdminError] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regClassYear, setRegClassYear] = useState('2024');
  const [regDegreeMajor, setRegDegreeMajor] = useState('');
  const [regChapter, setRegChapter] = useState('London Chapter');
  const [regCompany, setRegCompany] = useState('');
  const [regTitle, setRegTitle] = useState('');
  const [regError, setRegError] = useState('');

  if (!isOpen) return null;

  // Preset demo accounts for instant 1-click member switching
  const presetAccounts: { label: string; role: string; member: AlumniMember }[] = [
    {
      label: 'Olatunji Feyisayo',
      role: 'Lead Admin & Director (Set \'12)',
      member: mockCurrentAlumnus
    },
    {
      label: 'Tokunbo Eniola',
      role: 'Alumna - Finance & Exec (Set \'05)',
      member: mockAlumniMembers.find((m) => m.id === 'tokunbo-eniola') || mockAlumniMembers[1]
    },
    {
      label: 'Dr. Wuraola Rodiat',
      role: 'Alumna - Medicine & Research (Set \'98)',
      member: mockAlumniMembers.find((m) => m.id === 'wuraola-rodiat') || mockAlumniMembers[2]
    }
  ];

  const handleQuickLogin = (member: AlumniMember) => {
    setIsLoading(true);
    setLoginError('');
    setTimeout(() => {
      setIsLoading(false);
      const isLeadAdmin = member.id === mockCurrentAlumnus.id;
      onLoginSuccess(member, isLeadAdmin ? 'admin' : undefined);
      onClose();
    }, 400);
  };

  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim()) {
      setLoginError('Please enter your email or member ID.');
      return;
    }

    if (!loginPassword.trim()) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Check if email matches admin
      if (
        loginEmail.toLowerCase().includes('olatunji') ||
        loginEmail.toLowerCase().includes('feyisayo') ||
        loginEmail.toLowerCase().includes('admin') ||
        loginEmail.toLowerCase() === mockCurrentAlumnus.email.toLowerCase()
      ) {
        onLoginSuccess(mockCurrentAlumnus, 'admin');
        onClose();
        return;
      }

      // Check if email matches any existing alumni members
      const found = mockAlumniMembers.find(
        (m) => m.email.toLowerCase() === loginEmail.toLowerCase()
      );

      if (found) {
        onLoginSuccess(found);
        onClose();
        return;
      }

      // Dynamic fallback user login for any entered email
      const dynamicUser: AlumniMember = {
        id: `user-${Date.now()}`,
        name: loginEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Verified Member',
        title: 'Alumni Member',
        company: 'Heritage Link Network',
        classYear: 2018,
        degree: 'B.A.',
        major: 'Economics',
        industry: 'Professional Services',
        chapter: 'London Chapter',
        location: 'London, UK',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
        verified: true,
        email: loginEmail,
        emailVisibility: 'Visible to Directory',
        phone: '+44 7700 900456',
        phoneVisibility: 'Visible to My Set Only',
        linkedin: `linkedin.com/in/${loginEmail.split('@')[0]}`,
        linkedinVisibility: 'Public',
        bio: `Member of the Heritage Link alumni community.`,
        affiliations: [{ name: 'Heritage Link Alumni Network', role: 'Alumnus' }],
        experience: [{ role: 'Associate', company: 'Global Partner Org', period: '2020 - Present', description: 'Active member participating in global chapter projects.' }],
        education: [{ degree: 'B.A. Economics', school: 'Heritage Institution', period: '2014 - 2018' }],
        privacySettings: {
          basicProfile: 'Alumni Network',
          contactInfo: 'My Set / Chapters',
          careerHistory: 'Alumni Network'
        }
      };

      onLoginSuccess(dynamicUser);
      onClose();
    }, 600);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    if (!adminEmail.trim()) {
      setAdminError('Please enter the administrator email.');
      return;
    }

    if (!adminPassword.trim()) {
      setAdminError('Please enter the administrator password.');
      return;
    }

    if (adminPassword.trim().length < 4) {
      setAdminError('Password is too short for administrative clearance.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Authenticate as Lead Admin
      onLoginSuccess(mockCurrentAlumnus, 'admin');
      onClose();
    }, 600);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim()) {
      setRegError('Please provide your full legal name.');
      return;
    }
    if (!regEmail.trim()) {
      setRegError('Please provide your alumni/personal email address.');
      return;
    }
    if (!regPassword.trim() || regPassword.length < 6) {
      setRegError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const newMember: AlumniMember = {
        id: `mem-${Date.now()}`,
        name: regName,
        title: regTitle || 'Alumni Member',
        company: regCompany || 'Heritage Network',
        classYear: parseInt(regClassYear, 10) || 2024,
        degree: 'B.A.',
        major: regDegreeMajor || 'Liberal Arts & Sciences',
        industry: 'Consulting & Business',
        chapter: regChapter,
        location: 'London, UK',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
        verified: true,
        email: regEmail,
        emailVisibility: 'Visible to Directory',
        phone: '+44 7700 900555',
        phoneVisibility: 'Visible to My Set Only',
        linkedin: `linkedin.com/in/${regName.toLowerCase().replace(/\s+/g, '')}`,
        linkedinVisibility: 'Public',
        bio: `Verified alumnus from the Class of ${regClassYear}. Passionate about giving back and alumni collaboration.`,
        affiliations: [{ name: regChapter, role: 'Active Member' }],
        experience: [
          {
            role: regTitle || 'Professional Associate',
            company: regCompany || 'Heritage Network Partner',
            period: '2024 - Present',
            description: 'Engaged across regional chapter activities and mentorship.'
          }
        ],
        education: [
          {
            degree: regDegreeMajor || 'B.A. Degree',
            school: 'Heritage Institution',
            period: `${(parseInt(regClassYear, 10) || 2024) - 4} - ${regClassYear}`
          }
        ],
        privacySettings: {
          basicProfile: 'Alumni Network',
          contactInfo: 'My Set / Chapters',
          careerHistory: 'Alumni Network'
        }
      };

      const verificationRecord: ApplicantVerification = {
        id: `app-${Date.now()}`,
        applicantName: regName,
        classYear: parseInt(regClassYear, 10) || 2024,
        degreeMajor: regDegreeMajor || 'B.A. Degree',
        email: regEmail,
        chapter: regChapter,
        submittedDate: 'Just now',
        status: 'Approved',
        avatarUrl: newMember.avatarUrl
      };

      onRegisterSuccess(newMember, verificationRecord);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#183024] text-white relative max-h-[92vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-emerald-400/60 hover:text-emerald-200 p-1 text-sm font-medium cursor-pointer"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="text-center pb-5 border-b border-[#162a20]">
          <div className="w-12 h-12 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-700/50 flex items-center justify-center mx-auto mb-3 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            {tab === 'admin' ? (
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            ) : (
              <GraduationCap className="w-6 h-6" />
            )}
          </div>
          <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
            {tab === 'login' && 'Member Portal Sign In'}
            {tab === 'admin' && 'Administrator Portal Sign In'}
            {tab === 'register' && 'Create Member Account'}
          </h3>
          <p className="text-xs text-emerald-200/70 mt-1">
            {tab === 'admin'
              ? 'Institutional Governance & Directory Admin Clearance'
              : 'Heritage Link Institutional Alumni Network'}
          </p>

          {/* Tab navigation switch */}
          <div className="grid grid-cols-3 gap-1 bg-[#08100c] p-1 rounded-xl border border-[#1b3629] mt-4">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setLoginError('');
              }}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'login'
                  ? 'bg-emerald-500 text-black font-bold shadow-xs'
                  : 'text-emerald-300/80 hover:text-white'
              }`}
            >
              Member
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('admin');
                setAdminError('');
              }}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                tab === 'admin'
                  ? 'bg-emerald-500 text-black font-bold shadow-xs'
                  : 'text-emerald-300/80 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setRegError('');
              }}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'register'
                  ? 'bg-emerald-500 text-black font-bold shadow-xs'
                  : 'text-emerald-300/80 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>
        </div>

        {/* TAB 1: MEMBER LOGIN FORM */}
        {tab === 'login' && (
          <div className="py-5 space-y-5">
            {/* Quick Demo Access Bar */}
            <div className="p-3 bg-[#08100c] border border-[#183024] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  Quick 1-Click Member Presets:
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {presetAccounts.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickLogin(item.member)}
                    className="w-full flex items-center justify-between p-2 rounded-lg bg-[#0e1d16] hover:bg-[#152e22] border border-[#1d3d2e] hover:border-emerald-500/50 text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.member.avatarUrl}
                        alt={item.label}
                        className="w-6 h-6 rounded-full object-cover border border-emerald-600/50"
                      />
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-emerald-300">
                          {item.label}
                        </p>
                        <p className="text-[10px] text-emerald-400/70">{item.role}</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-emerald-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      Login <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#183024] w-full" />
              <span className="bg-[#0c1611] px-3 text-[11px] text-emerald-400/60 uppercase font-semibold">
                Or Sign In with Credentials
              </span>
            </div>

            {/* Error Message banner */}
            {loginError && (
              <div className="p-3 bg-rose-950/40 border border-rose-800/60 rounded-lg flex items-center gap-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleStandardLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Alumni Email or Member ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. alumni@heritagelink.org"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-3 py-2.5 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-9 py-2.5 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500/60 hover:text-emerald-300 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 bg-[#08100c] border-[#1b3629] focus:ring-0 cursor-pointer"
                  />
                  <span className="text-emerald-200/80">Remember this browser</span>
                </label>
                <span className="text-[11px] text-emerald-400/60">256-bit TLS Encrypted</span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Enter Member Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setTab('admin')}
                  className="text-[11px] text-emerald-400/80 hover:text-emerald-300 font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>Looking for Administrator Login? Click here</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: DEDICATED ADMIN LOGIN FORM */}
        {tab === 'admin' && (
          <div className="py-5 space-y-5">
            {/* Admin Badge Notice */}
            <div className="p-3.5 bg-emerald-950/40 border border-emerald-700/50 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Institutional Administrator Clearance
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 font-semibold uppercase tracking-wider">
                  Admin Role
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                Log in with your administrator email and password to access applicant verifications, member directory governance, and institutional broadcasts.
              </p>
            </div>

            {/* Error Message banner */}
            {adminError && (
              <div className="p-3 bg-rose-950/40 border border-rose-800/60 rounded-lg flex items-center gap-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{adminError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Administrator Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. o.feyisayo@heritagelink.org"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-3 py-2.5 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Administrator Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showAdminPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter admin password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-9 py-2.5 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword(!showAdminPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500/60 hover:text-emerald-300 cursor-pointer"
                  >
                    {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="p-2.5 bg-[#08100c] border border-[#183024] rounded-lg flex items-center justify-between text-[11px] text-emerald-300/80">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Lead Admin: <strong>Olatunji Feyisayo</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAdminEmail('o.feyisayo@heritagelink.org');
                    setAdminPassword('Admin@2024');
                  }}
                  className="text-emerald-400 hover:text-white underline cursor-pointer"
                >
                  Autofill Default
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Admin Credentials...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Sign In to Admin Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: REGISTER FORM */}
        {tab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="py-5 space-y-4 text-xs">
            {regError && (
              <div className="p-3 bg-rose-950/40 border border-rose-800/60 rounded-lg flex items-center gap-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{regError}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Full Legal Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Julian Thorne"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Alumni Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="j.thorne@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Graduation Year (Set) *
                </label>
                <select
                  value={regClassYear}
                  onChange={(e) => setRegClassYear(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="2024" className="bg-[#0c1611] text-white">2024 (Set '24)</option>
                  <option value="2022" className="bg-[#0c1611] text-white">2022 (Set '22)</option>
                  <option value="2020" className="bg-[#0c1611] text-white">2020 (Set '20)</option>
                  <option value="2018" className="bg-[#0c1611] text-white">2018 (Set '18)</option>
                  <option value="2015" className="bg-[#0c1611] text-white">2015 (Set '15)</option>
                  <option value="2012" className="bg-[#0c1611] text-white">2012 (Set '12)</option>
                  <option value="2008" className="bg-[#0c1611] text-white">2008 (Set '08)</option>
                  <option value="2000" className="bg-[#0c1611] text-white">2000 (Set '00)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Degree & Major
                </label>
                <input
                  type="text"
                  placeholder="e.g. B.Sc. Computer Science"
                  value={regDegreeMajor}
                  onChange={(e) => setRegDegreeMajor(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Regional Chapter
                </label>
                <select
                  value={regChapter}
                  onChange={(e) => setRegChapter(e.target.value)}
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Current Job Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Product Strategy Lead"
                  value={regTitle}
                  onChange={(e) => setRegTitle(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40"
                />
              </div>
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">
                  Current Company / Org
                </label>
                <input
                  type="text"
                  placeholder="e.g. Global Tech Partners"
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Create Secure Password *
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-emerald-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Minimum 6 characters"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-9 pr-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="p-3 bg-[#08100c] border border-[#1b3629] rounded-lg flex items-center gap-2 text-[11px] text-emerald-300/80">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Membership credentials grant verified access to the exclusive directory & voting.</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Registering Member Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account & Enter Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
