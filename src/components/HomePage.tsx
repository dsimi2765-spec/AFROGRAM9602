import React, { useState } from 'react';
import {
  BookOpen,
  HeartHandshake,
  Users2,
  ArrowRight,
  Sparkles,
  Calendar,
  Award,
  ChevronRight,
  CheckCircle2,
  GraduationCap,
  LogIn,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { AlumniMember, AlumniEvent, AlumniNews } from '../types';

interface HomePageProps {
  onNavigate: (view: 'home' | 'directory' | 'profile' | 'admin' | 'events' | 'news' | 'giving') => void;
  onOpenJoinModal: () => void;
  onOpenGivingModal: () => void;
  featuredMembers: AlumniMember[];
  upcomingEvents: AlumniEvent[];
  latestNews: AlumniNews[];
  onSelectMember: (member: AlumniMember) => void;
  isLoggedIn?: boolean;
  onOpenAuthModal?: (tab?: 'login' | 'admin' | 'register') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenJoinModal,
  onOpenGivingModal,
  featuredMembers,
  upcomingEvents,
  latestNews,
  onSelectMember,
  isLoggedIn = true,
  onOpenAuthModal
}) => {
  const [showMentorshipModal, setShowMentorshipModal] = useState(false);

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[540px] sm:h-[580px] lg:h-[620px] flex items-center justify-center text-center overflow-hidden">
        {/* Background Image with Dark Green/Black Vignette / Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2000&auto=format&fit=crop')`,
          }}
        >
          {/* Green and black cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040806]/95 via-[#06140d]/85 to-[#060c08]" />
          <div className="absolute inset-0 backdrop-blur-[0.5px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-semibold mb-5 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Official Alumni Network</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-bold text-white tracking-tight leading-[1.15] mb-5">
            Welcome Home, Alumni.
          </h1>

          <p className="text-base sm:text-lg lg:text-[19px] text-emerald-100/80 max-w-2xl font-normal leading-relaxed mb-9 text-balance">
            Reconnect with your legacy, empower the next generation, and stay tied to the community that shaped your journey.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => onNavigate('directory')}
                  id="hero-explore-directory-btn"
                  className="px-7 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-200 cursor-pointer min-w-[160px]"
                >
                  Explore Directory
                </button>

                <button
                  onClick={onOpenGivingModal}
                  id="hero-make-gift-btn"
                  className="px-7 py-3 bg-[#0c1e15] text-emerald-200 text-sm font-semibold rounded-lg border border-emerald-700/60 hover:bg-[#122b1e] hover:border-emerald-500 transition-all duration-200 cursor-pointer min-w-[140px]"
                >
                  Make a Gift
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuthModal?.('login')}
                  id="hero-member-login-btn"
                  className="px-7 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-200 cursor-pointer min-w-[160px] flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Member Portal Sign In</span>
                </button>

                <button
                  onClick={() => onOpenAuthModal?.('register')}
                  id="hero-register-account-btn"
                  className="px-7 py-3 bg-[#0c1e15] text-emerald-200 text-sm font-semibold rounded-lg border border-emerald-700/60 hover:bg-[#122b1e] hover:border-emerald-500 transition-all duration-200 cursor-pointer min-w-[140px]"
                >
                  Create Member Account
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3 Main Action Cards */}
      <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 -mt-16 sm:-mt-20 relative z-20 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Alumni Directory */}
          <div
            onClick={() => onNavigate('directory')}
            className="group bg-[#0c1611] rounded-xl border border-[#183024] hover:border-emerald-500/60 p-8 shadow-xl hover:shadow-[0_8px_30px_rgba(4,120,87,0.15)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-full bg-[#13281e] border border-emerald-800/40 flex items-center justify-center mb-6 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2.5 tracking-tight group-hover:text-emerald-300 transition-colors">
                Alumni Directory
              </h3>
              <p className="text-sm text-emerald-100/70 leading-relaxed mb-6">
                Find old friends and network globally across verified classes.
              </p>
            </div>
            <div className="flex items-center text-xs font-bold tracking-wider text-emerald-400 group-hover:text-emerald-300 transition-colors">
              <span>EXPLORE</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Card 2: Annual Giving */}
          <div
            onClick={onOpenGivingModal}
            className="group bg-[#0c1611] rounded-xl border border-[#183024] hover:border-emerald-500/60 p-8 shadow-xl hover:shadow-[0_8px_30px_rgba(4,120,87,0.15)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-full bg-[#13281e] border border-emerald-800/40 flex items-center justify-center mb-6 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2.5 tracking-tight group-hover:text-emerald-300 transition-colors">
                Annual Giving
              </h3>
              <p className="text-sm text-emerald-100/70 leading-relaxed mb-6">
                Support scholarships and campus growth endowments.
              </p>
            </div>
            <div className="flex items-center text-xs font-bold tracking-wider text-emerald-400 group-hover:text-emerald-300 transition-colors">
              <span>DONATE</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Card 3: Mentorship Program */}
          <div
            onClick={() => setShowMentorshipModal(true)}
            className="group bg-[#0c1611] rounded-xl border border-dashed border-emerald-900/60 hover:border-emerald-500/60 p-8 shadow-xl hover:shadow-[0_8px_30px_rgba(4,120,87,0.15)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-full bg-[#13281e] border border-emerald-800/40 flex items-center justify-center mb-6 text-emerald-400 group-hover:text-emerald-300 transition-colors">
                <Users2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2.5 tracking-tight group-hover:text-emerald-300 transition-colors">
                Mentorship Program
              </h3>
              <p className="text-sm text-emerald-100/70 leading-relaxed mb-6">
                Guide current students and connect with emerging talents.
              </p>
            </div>
            <div>
              <span className="inline-block text-xs font-medium bg-[#13281e] text-emerald-300 px-3.5 py-1.5 rounded-full border border-emerald-800/60">
                Phase 2 Preview
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Member Portal Callout Strip if logged out */}
      {!isLoggedIn && (
        <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 mb-16">
          <div className="bg-gradient-to-r from-[#0a1811] via-[#0d2218] to-[#0a1811] border border-emerald-600/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-1">
                  Verified Alumni Authentication
                </h3>
                <p className="text-sm text-emerald-200/80 max-w-xl">
                  Sign in with your alumni credentials to access complete contact information, class set listings, and governance voting.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => onOpenAuthModal?.('login')}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-lg transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Member Sign In</span>
              </button>
              <button
                onClick={() => onOpenAuthModal?.('register')}
                className="px-5 py-2.5 bg-[#08100c] hover:bg-[#122218] text-emerald-300 font-semibold text-xs rounded-lg border border-[#1d3d2e] transition-all cursor-pointer"
              >
                Register
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Featured Alumni Spotlight Section */}
      <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-10 mb-16 border-t border-[#162a20]">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Global Network</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">Alumni in Leadership</h2>
          </div>
          <button
            onClick={() => onNavigate('directory')}
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            View all members <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredMembers.slice(0, 3).map((member) => (
            <div
              key={member.id}
              onClick={() => onSelectMember(member)}
              className="bg-[#0c1611] rounded-xl border border-[#183024] hover:border-emerald-500/60 overflow-hidden shadow-md hover:shadow-[0_8px_30px_rgba(4,120,87,0.15)] transition-all cursor-pointer group"
            >
              <div className="h-56 relative overflow-hidden bg-black/60">
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                />
                {member.verified && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-black font-bold p-1.5 rounded-full shadow-md">
                    <Award className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <h4 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">{member.name}</h4>
                <p className="text-xs text-emerald-200/70 mb-3">{member.title}, {member.company}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[11px] font-medium bg-[#13281e] text-emerald-300 px-2.5 py-1 rounded border border-emerald-800/40">
                    Class of '{String(member.classYear).slice(-2)}
                  </span>
                  <span className="text-[11px] font-medium bg-[#0a150f] border border-[#183024] text-emerald-200/70 px-2.5 py-1 rounded">
                    {member.industry}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#162a20] flex items-center justify-between text-xs text-emerald-200/60">
                  <span>{member.location}</span>
                  <span className="text-emerald-400 font-semibold group-hover:text-emerald-300 flex items-center gap-1">
                    Profile <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mentorship Preview Modal */}
      {showMentorshipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024]">
            <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#13281e] text-emerald-400 flex items-center justify-center border border-emerald-800/50">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Mentorship Network</h3>
                  <p className="text-xs text-emerald-400/80">Phase 2 Early Access Program</p>
                </div>
              </div>
              <button
                onClick={() => setShowMentorshipModal(false)}
                className="text-emerald-500/70 hover:text-emerald-300 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-4 text-sm text-emerald-100/80">
              <p>
                The <strong className="text-white">Heritage Mentorship Initiative</strong> connects accomplished alumni with current undergraduate and postgraduate students for 1-on-1 career guidance, portfolio reviews, and industry shadowing.
              </p>

              <div className="bg-[#08100c] rounded-xl p-4 border border-[#183024] space-y-2 text-xs">
                <div className="flex items-start gap-2 text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">1-on-1 Matching:</strong> Matched by major, career trajectory, and regional chapter.</span>
                </div>
                <div className="flex items-start gap-2 text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Flexible Cadence:</strong> 2 virtual coffee chats per semester or async message advice.</span>
                </div>
                <div className="flex items-start gap-2 text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Alumni Privileges:</strong> Exclusive mentor badge and invitation to Faculty Honors Dinners.</span>
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-emerald-200 mb-1">Join the Mentor Waitlist</label>
                <input
                  type="email"
                  defaultValue="o.feyisayo@heritagelink.org"
                  className="w-full text-sm bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-800/60 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  placeholder="your.email@alumni.org"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#162a20]">
              <button
                onClick={() => setShowMentorshipModal(false)}
                className="px-4 py-2 text-xs font-medium text-emerald-300/70 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert('Thank you! You have been registered on the early mentorship roster.');
                  setShowMentorshipModal(false);
                }}
                className="px-5 py-2 text-xs font-bold bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Join Mentor Registry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
