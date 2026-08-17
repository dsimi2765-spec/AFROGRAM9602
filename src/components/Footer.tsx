import React from 'react';

interface FooterProps {
  onNavigate: (view: 'home' | 'directory' | 'profile' | 'admin' | 'events' | 'news' | 'giving') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#060c08] border-t border-[#162a20] py-10 px-6 sm:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-emerald-200/70">
        {/* Brand */}
        <div className="flex items-center">
          <button
            onClick={() => onNavigate('home')}
            className="font-serif text-xl font-bold text-white hover:text-emerald-400 transition-colors tracking-tight cursor-pointer"
          >
            Heritage Link
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px]">
          <button
            onClick={() => onNavigate('home')}
            className="text-emerald-200/80 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="text-emerald-200/80 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="text-emerald-200/80 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Contact Us
          </button>
          <button
            onClick={() => onNavigate('directory')}
            className="text-emerald-200/80 hover:text-emerald-400 font-medium transition-colors cursor-pointer"
          >
            Alumni Directory
          </button>
          <button
            onClick={() => onNavigate('giving')}
            className="text-emerald-200/80 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Giving
          </button>
        </div>

        {/* Copyright */}
        <div className="text-xs text-emerald-400/50">
          © 2024 Heritage Link Alumni Association. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
