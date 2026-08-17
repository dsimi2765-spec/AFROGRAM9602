import React, { useState } from 'react';
import { User, Briefcase, MapPin, Mail, Phone, Linkedin, Building2, CheckCircle2 } from 'lucide-react';
import { AlumniMember } from '../types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: AlumniMember;
  onSave: (updated: AlumniMember) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  member,
  onSave
}) => {
  const [name, setName] = useState(member.name);
  const [title, setTitle] = useState(member.title);
  const [company, setCompany] = useState(member.company);
  const [location, setLocation] = useState(member.location);
  const [phone, setPhone] = useState(member.phone);
  const [linkedin, setLinkedin] = useState(member.linkedin);
  const [bio, setBio] = useState(member.bio);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: AlumniMember = {
      ...member,
      name,
      title,
      company,
      location,
      phone,
      linkedin,
      bio
    };
    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#183024] text-white max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">Edit Alumni Profile</h3>
              <p className="text-xs text-emerald-200/70">Update your career and contact information</p>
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
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Current Job Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Organization / Company
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Location (City, Country)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              LinkedIn Profile Handle / URL
            </label>
            <input
              type="text"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Executive Bio / Focus Area
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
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
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
