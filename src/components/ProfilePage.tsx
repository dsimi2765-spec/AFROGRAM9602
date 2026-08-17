import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Users,
  Building2,
  Megaphone,
  Mail,
  Phone,
  Linkedin,
  Shield,
  Eye,
  Globe,
  Lock,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Share2
} from 'lucide-react';
import { AlumniMember, PrivacySettings } from '../types';

interface ProfilePageProps {
  member: AlumniMember;
  onUpdateMember: (updated: AlumniMember) => void;
  onOpenEditModal: () => void;
  isCurrentUser: boolean;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  member,
  onUpdateMember,
  onOpenEditModal,
  isCurrentUser
}) => {
  // Privacy Settings Form state
  const [privacy, setPrivacy] = useState<PrivacySettings>(member.privacySettings);
  const [showToast, setShowToast] = useState(false);
  const [showPublicModal, setShowPublicModal] = useState(false);

  const handleSavePrivacy = () => {
    const updated: AlumniMember = {
      ...member,
      privacySettings: privacy
    };
    onUpdateMember(updated);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCancelPrivacy = () => {
    setPrivacy(member.privacySettings);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#0c1611] text-emerald-100 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-500/40 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">Data privacy preferences saved successfully.</span>
        </div>
      )}

      {/* Top Profile Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10 pb-2">
        {/* Profile Avatar */}
        <div className="relative shrink-0">
          <img
            src={member.avatarUrl}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-xl"
          />
        </div>

        {/* Profile Details & Actions */}
        <div className="flex-1">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight mb-2">
            {member.name}
          </h1>

          <p className="text-base sm:text-lg text-emerald-200/80 mb-4">
            Class of {member.classYear} <span className="mx-2 text-emerald-800">|</span> {member.degree} {member.major}
          </p>

          {/* Metadata Chips */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c1611] border border-[#183024] text-xs text-emerald-200">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>{member.title}, {member.company}</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c1611] border border-[#183024] text-xs text-emerald-200">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{member.location}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {isCurrentUser && (
              <button
                onClick={onOpenEditModal}
                id="edit-profile-btn"
                className="px-5 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                Edit Profile
              </button>
            )}

            <button
              onClick={() => setShowPublicModal(true)}
              id="view-public-profile-btn"
              className="px-5 py-2.5 bg-[#0a150f] border border-emerald-600 text-emerald-400 text-xs font-semibold rounded-lg hover:bg-emerald-950/60 hover:text-emerald-300 transition-colors shadow-2xs cursor-pointer"
            >
              View Public Profile
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (4 cols): Affiliations & Contact Info */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Affiliations */}
          <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
            <div className="flex items-center gap-2 pb-4 border-b border-[#162a20] mb-5">
              <Users className="w-5 h-5 text-emerald-400" />
              <h2 className="font-serif text-xl font-bold text-white tracking-tight">
                Affiliations
              </h2>
            </div>

            <div className="space-y-3">
              {member.affiliations.map((aff, index) => (
                <div
                  key={index}
                  className="p-3.5 rounded-lg border flex items-center gap-3.5 bg-[#08100c] border-[#1b3629]"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[#13281e] text-emerald-400 border border-emerald-800/40">
                    {index === 0 ? (
                      <Building2 className="w-4 h-4" />
                    ) : (
                      <Megaphone className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-white">{aff.name}</h4>
                    <p className="text-[11px] text-emerald-200/70">{aff.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Contact Info */}
          <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#162a20] mb-5">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-emerald-400" />
                <h2 className="font-serif text-xl font-bold text-white tracking-tight">
                  Contact Info
                </h2>
              </div>
              {isCurrentUser && (
                <button
                  onClick={onOpenEditModal}
                  className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  Edit Privacy
                </button>
              )}
            </div>

            <div className="space-y-4 text-xs">
              {/* Email */}
              <div>
                <p className="text-emerald-400/80 font-medium mb-1">Email Address</p>
                <p className="text-white font-medium">{member.email}</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-200/60 mt-1">
                  <Eye className="w-3 h-3 text-emerald-500" />
                  <span>{member.emailVisibility}</span>
                </div>
              </div>

              {/* Phone */}
              <div className="pt-2 border-t border-[#162a20]">
                <p className="text-emerald-400/80 font-medium mb-1">Phone Number</p>
                <p className="text-white font-medium">{member.phone}</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-200/60 mt-1">
                  <Users className="w-3 h-3 text-emerald-500" />
                  <span>{member.phoneVisibility}</span>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="pt-2 border-t border-[#162a20]">
                <p className="text-emerald-400/80 font-medium mb-1">LinkedIn</p>
                <a
                  href={`https://${member.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-300 font-medium hover:underline flex items-center gap-1"
                >
                  <span>{member.linkedin}</span>
                </a>
                <div className="flex items-center gap-1 text-[11px] text-emerald-200/60 mt-1">
                  <Globe className="w-3 h-3 text-emerald-500" />
                  <span>{member.linkedinVisibility}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (8 cols): Experience & Education + Privacy Settings */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card 1: Experience & Education */}
          <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 sm:p-8 shadow-xl">
            <h2 className="font-serif text-2xl font-bold text-white tracking-tight pb-4 border-b border-[#162a20] mb-6">
              Experience & Education
            </h2>

            {/* Timeline */}
            <div className="relative pl-6 space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#183024]">
              {/* Experience Node 1 */}
              {member.experience.map((exp, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline bullet node */}
                  <span
                    className={`absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-[#0c1611] ${
                      idx === 0 ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-emerald-800'
                    }`}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="font-serif text-lg font-bold text-white">
                      {exp.role}
                    </h3>
                    <span className="text-xs text-emerald-400/80 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-300 mb-2">{exp.company}</p>
                  <p className="text-xs sm:text-[13px] text-emerald-100/70 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}

              {/* Education Node */}
              {member.education.map((edu, idx) => (
                <div key={`edu-${idx}`} className="relative">
                  {/* Timeline bullet node */}
                  <span className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-[#0c1611] bg-emerald-500" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="font-serif text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="text-xs text-emerald-400/80 font-medium">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-300 mb-1">{edu.school}</p>
                  {edu.honours && (
                    <p className="text-xs sm:text-[13px] text-emerald-200/60">
                      {edu.honours}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Data Privacy Settings */}
          <div className="bg-[#0c1611] rounded-xl border border-[#183024] p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h2 className="font-serif text-2xl font-bold text-white tracking-tight">
                Data Privacy Settings
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200/70 mb-6">
              Control who can see your information within the Heritage Link network.
            </p>

            <div className="space-y-4">
              {/* Row 1: Basic Profile Visibility */}
              <div className="p-4 rounded-xl bg-[#08100c] border border-[#1b3629] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-semibold text-white">Basic Profile Visibility</h4>
                  <p className="text-[11px] text-emerald-200/60">Name, Class Year, and Degree.</p>
                </div>
                <div className="relative min-w-[160px]">
                  <select
                    value={privacy.basicProfile}
                    onChange={(e) => setPrivacy({ ...privacy, basicProfile: e.target.value as any })}
                    className="w-full bg-[#0c1611] border border-[#183024] rounded-lg px-3 py-1.5 text-xs text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                  >
                    <option value="Alumni Network">Alumni Network</option>
                    <option value="Public">Public (Web)</option>
                    <option value="My Set Only">My Set Only</option>
                    <option value="Private">Private</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Row 2: Contact Information */}
              <div className="p-4 rounded-xl bg-[#08100c] border border-[#1b3629] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-semibold text-white">Contact Information</h4>
                  <p className="text-[11px] text-emerald-200/60">Email and Phone Number.</p>
                </div>
                <div className="relative min-w-[160px]">
                  <select
                    value={privacy.contactInfo}
                    onChange={(e) => setPrivacy({ ...privacy, contactInfo: e.target.value as any })}
                    className="w-full bg-[#0c1611] border border-[#183024] rounded-lg px-3 py-1.5 text-xs text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                  >
                    <option value="My Set / Chapters">My Set / Chapters</option>
                    <option value="Alumni Network">Alumni Network</option>
                    <option value="Private">Private</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Row 3: Career History */}
              <div className="p-4 rounded-xl bg-[#08100c] border border-[#1b3629] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-semibold text-white">Career History</h4>
                  <p className="text-[11px] text-emerald-200/60">Current role and past experience.</p>
                </div>
                <div className="relative min-w-[160px]">
                  <select
                    value={privacy.careerHistory}
                    onChange={(e) => setPrivacy({ ...privacy, careerHistory: e.target.value as any })}
                    className="w-full bg-[#0c1611] border border-[#183024] rounded-lg px-3 py-1.5 text-xs text-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none pr-8 cursor-pointer"
                  >
                    <option value="Alumni Network">Alumni Network</option>
                    <option value="My Set / Chapters">My Set / Chapters</option>
                    <option value="Private">Private</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Bottom Actions: Cancel & Save Preferences */}
            <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-[#162a20]">
              <button
                onClick={handleCancelPrivacy}
                className="py-2.5 px-5 rounded-lg border border-[#183024] bg-[#08100c] text-emerald-200 text-xs font-semibold hover:bg-[#13281e] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePrivacy}
                className="py-2.5 px-6 rounded-lg bg-emerald-500 text-black text-xs font-bold hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Public Profile Share/Preview Modal */}
      {showPublicModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024]">
            <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
              <h3 className="font-serif text-xl font-bold text-white">Public Profile Link</h3>
              <button
                onClick={() => setShowPublicModal(false)}
                className="text-emerald-500/70 hover:text-emerald-300 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-4">
              <p className="text-xs text-emerald-100/80">
                Share your verified Heritage Link alumnus profile card with recruiters, chapter peers, or professional networks.
              </p>

              <div className="flex items-center gap-2 p-2.5 bg-[#08100c] border border-[#1b3629] rounded-lg">
                <input
                  type="text"
                  readOnly
                  value={`https://heritagelink.alumni.edu/members/${member.id}`}
                  className="bg-transparent text-xs text-emerald-200 w-full outline-none select-all font-mono"
                />
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(`https://heritagelink.alumni.edu/members/${member.id}`);
                    alert('Profile link copied to clipboard!');
                  }}
                  className="px-3 py-1.5 bg-emerald-500 text-black rounded text-xs font-bold shrink-0 hover:bg-emerald-400 cursor-pointer"
                >
                  Copy Link
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#08100c] border border-emerald-800/50 text-xs text-emerald-200 space-y-1">
                <div className="font-semibold flex items-center gap-1.5 text-emerald-400">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Privacy Guard Active</span>
                </div>
                <p className="text-[11px] text-emerald-200/70">
                  Only fields marked as "Public" or "Alumni Network" are visible through this external link.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-[#162a20]">
              <button
                onClick={() => setShowPublicModal(false)}
                className="px-5 py-2 text-xs font-bold bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
