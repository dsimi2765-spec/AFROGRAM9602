import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  Search,
  CheckCircle2,
  Shield,
  User,
  Sliders,
  LogOut,
  X,
  ExternalLink,
  ChevronDown,
  LogIn,
  UserPlus,
  RefreshCw
} from 'lucide-react';
import { AlumniMember, NotificationItem } from '../types';

interface NavbarProps {
  currentView: 'home' | 'directory' | 'profile' | 'admin' | 'events' | 'news' | 'giving';
  onNavigate: (view: 'home' | 'directory' | 'profile' | 'admin' | 'events' | 'news' | 'giving') => void;
  currentUser: AlumniMember | null;
  isLoggedIn: boolean;
  onOpenAuthModal: (tab?: 'login' | 'admin' | 'register') => void;
  onSignOut: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  pendingApplicantsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  currentUser,
  isLoggedIn,
  onOpenAuthModal,
  onSignOut,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkNotificationRead,
  pendingApplicantsCount
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070e0a]/95 backdrop-blur-md border-b border-[#162a20]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('home')}
            className="font-serif text-2xl sm:text-[26px] font-bold text-white hover:text-emerald-400 transition-colors tracking-tight flex items-center gap-2 cursor-pointer"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            <span>Heritage Link</span>
          </button>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-[15px] font-medium text-emerald-100/70">
          <button
            onClick={() => onNavigate('directory')}
            className={`relative py-2 transition-colors cursor-pointer ${
              currentView === 'directory'
                ? 'text-emerald-400 font-semibold'
                : 'hover:text-emerald-300'
            }`}
          >
            Directory
            {currentView === 'directory' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            )}
          </button>

          <button
            onClick={() => onNavigate('events')}
            className={`relative py-2 transition-colors cursor-pointer ${
              currentView === 'events'
                ? 'text-emerald-400 font-semibold'
                : 'hover:text-emerald-300'
            }`}
          >
            Events
            {currentView === 'events' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            )}
          </button>

          <button
            onClick={() => onNavigate('news')}
            className={`relative py-2 transition-colors cursor-pointer ${
              currentView === 'news'
                ? 'text-emerald-400 font-semibold'
                : 'hover:text-emerald-300'
            }`}
          >
            News
            {currentView === 'news' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            )}
          </button>

          <button
            onClick={() => onNavigate('giving')}
            className={`relative py-2 transition-colors cursor-pointer ${
              currentView === 'giving'
                ? 'text-emerald-400 font-semibold'
                : 'hover:text-emerald-300'
            }`}
          >
            Giving
            {currentView === 'giving' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            )}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Search Box on Directory page */}
          {currentView === 'directory' && (
            <div className="hidden lg:flex items-center relative w-56">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#0c1611] border border-[#1b3327] rounded-lg px-3.5 py-1.5 text-sm text-emerald-100 placeholder-emerald-700/60 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 pr-9"
              />
              <Search className="w-4 h-4 text-emerald-500 absolute right-3 pointer-events-none" />
            </div>
          )}

          {/* Quick Admin Toggle / Badge (When logged in) */}
          {isLoggedIn && (
            <button
              onClick={() => onNavigate(currentView === 'admin' ? 'home' : 'admin')}
              className={`text-xs px-2.5 py-1.5 rounded-full border transition-all flex items-center gap-1.5 cursor-pointer ${
                currentView === 'admin'
                  ? 'bg-emerald-500 text-black font-bold border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'bg-[#0c1611] text-emerald-300 border-[#1b3327] hover:bg-[#13221b]'
              }`}
              title="Admin Management Dashboard"
            >
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-medium hidden sm:inline">Admin</span>
              {pendingApplicantsCount > 0 && currentView !== 'admin' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              )}
            </button>
          )}

          {/* Notification Bell (When logged in) */}
          {isLoggedIn && (
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
                className="relative p-2 text-emerald-200/80 hover:text-emerald-400 hover:bg-[#0c1611] rounded-full transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-[#070e0a]"></span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0c1611] border border-[#1b3327] shadow-2xl rounded-xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-3 border-b border-[#162a20]">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-white">Notifications</h4>
                      {unreadCount > 0 && (
                        <span className="text-xs bg-emerald-950 border border-emerald-700/60 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-emerald-500/70 hover:text-emerald-300 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#162a20] max-h-80 overflow-y-auto mt-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => onMarkNotificationRead(n.id)}
                        className={`p-3 rounded-lg text-left cursor-pointer transition-colors ${
                          n.read ? 'bg-[#0c1611] hover:bg-[#13221b]' : 'bg-[#102018] hover:bg-[#152a20]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-xs font-semibold ${n.read ? 'text-emerald-200/80' : 'text-white font-bold'}`}>
                            {n.title}
                          </p>
                          <span className="text-[10px] text-emerald-400/60 whitespace-nowrap">{n.time}</span>
                        </div>
                        <p className="text-xs text-emerald-100/60 mt-1 line-clamp-2">{n.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* User Profile Avatar Dropdown (If Logged In) */}
          {isLoggedIn && currentUser ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1.5 p-1 rounded-full hover:ring-2 hover:ring-emerald-500 transition-all cursor-pointer bg-[#0c1611] border border-[#1b3327]"
              >
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-emerald-600/60"
                />
                <ChevronDown className="w-3.5 h-3.5 text-emerald-400 pr-0.5 hidden sm:block" />
              </button>

              {/* Profile Menu Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-[#0c1611] border border-[#1b3327] shadow-2xl rounded-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-[#162a20]">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-serif font-bold text-sm text-white">{currentUser.name}</p>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-700/50 font-semibold">
                        Verified
                      </span>
                    </div>
                    <p className="text-xs text-emerald-300/80 truncate">{currentUser.title}, {currentUser.company}</p>
                    <p className="text-[11px] text-emerald-500/70 mt-0.5">Class of {currentUser.classYear} • {currentUser.chapter}</p>
                  </div>

                  <div className="py-2 text-xs text-emerald-100/90 space-y-1">
                    <button
                      onClick={() => {
                        onNavigate('profile');
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#13221b] text-left text-emerald-200 hover:text-white cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                      <span>View My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('directory');
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#13221b] text-left text-emerald-200 hover:text-white cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Browse Alumni Directory</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('admin');
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#13221b] text-left text-emerald-200 hover:text-white cursor-pointer"
                    >
                      <Shield className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Admin Governance Dashboard</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onOpenAuthModal('login');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#13221b] text-left text-emerald-300 hover:text-white cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Switch Member Account</span>
                    </button>
                  </div>

                  <div className="pt-2 border-t border-[#162a20]">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onSignOut();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-950/40 text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out from Portal</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Logged Out Buttons */
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuthModal('login')}
                className="px-3 py-1.5 bg-[#0c1611] text-emerald-300 hover:text-white border border-[#1b3629] hover:border-emerald-500 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-emerald-400" />
                <span>Member Login</span>
              </button>

              <button
                onClick={() => onOpenAuthModal('admin')}
                className="px-3 py-1.5 bg-[#0c1611] text-emerald-300 hover:text-white border border-[#1b3629] hover:border-emerald-500 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                title="Administrator Portal Sign In"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Admin Login</span>
              </button>

              <button
                onClick={() => onOpenAuthModal('register')}
                className="hidden sm:flex px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg text-xs font-bold transition-all items-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Register</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-[#162a20] px-4 py-2 text-xs font-medium text-emerald-200/70 bg-[#070e0a]">
        <button
          onClick={() => onNavigate('home')}
          className={`py-1 ${currentView === 'home' ? 'text-emerald-400 font-bold' : ''}`}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate('directory')}
          className={`py-1 ${currentView === 'directory' ? 'text-emerald-400 font-bold' : ''}`}
        >
          Directory
        </button>
        <button
          onClick={() => onNavigate('events')}
          className={`py-1 ${currentView === 'events' ? 'text-emerald-400 font-bold' : ''}`}
        >
          Events
        </button>
        <button
          onClick={() => onNavigate('news')}
          className={`py-1 ${currentView === 'news' ? 'text-emerald-400 font-bold' : ''}`}
        >
          News
        </button>
        <button
          onClick={() => onNavigate('giving')}
          className={`py-1 ${currentView === 'giving' ? 'text-emerald-400 font-bold' : ''}`}
        >
          Giving
        </button>
        {isLoggedIn ? (
          <button
            onClick={() => onNavigate('profile')}
            className={`py-1 ${currentView === 'profile' ? 'text-emerald-400 font-bold' : ''}`}
          >
            Profile
          </button>
        ) : (
          <button
            onClick={() => onOpenAuthModal('login')}
            className="py-1 text-emerald-400 font-bold flex items-center gap-1"
          >
            <LogIn className="w-3.5 h-3.5" />
            Login
          </button>
        )}
      </div>
    </header>
  );
};
