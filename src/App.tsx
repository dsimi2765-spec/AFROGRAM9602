/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { DirectoryPage } from './components/DirectoryPage';
import { ProfilePage } from './components/ProfilePage';
import { AdminDashboard } from './components/AdminDashboard';
import { EventsPage } from './components/EventsPage';
import { NewsPage } from './components/NewsPage';
import { GivingPage } from './components/GivingPage';
import { GivingModal } from './components/GivingModal';
import { JoinDirectoryModal } from './components/JoinDirectoryModal';
import { EditProfileModal } from './components/EditProfileModal';
import { PostNewsModal } from './components/PostNewsModal';
import { NewEventModal } from './components/NewEventModal';
import { AuthModal } from './components/AuthModal';
import {
  mockCurrentAlumnus,
  mockAlumniMembers,
  mockApplicantVerifications,
  mockAlumniEvents,
  mockAlumniNews,
  mockGivingCampaigns,
  mockNotifications
} from './data/mockData';
import {
  AlumniMember,
  ApplicantVerification,
  AlumniEvent,
  AlumniNews,
  GivingCampaign,
  NotificationItem
} from './types';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<
    'home' | 'directory' | 'profile' | 'admin' | 'events' | 'news' | 'giving'
  >('home');

  // Application Data States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<AlumniMember>(mockCurrentAlumnus);
  const [members, setMembers] = useState<AlumniMember[]>(mockAlumniMembers);
  const [selectedMember, setSelectedMember] = useState<AlumniMember>(mockCurrentAlumnus);
  const [applicants, setApplicants] = useState<ApplicantVerification[]>(mockApplicantVerifications);
  const [events, setEvents] = useState<AlumniEvent[]>(mockAlumniEvents);
  const [news, setNews] = useState<AlumniNews[]>(mockAlumniNews);
  const [campaigns, setCampaigns] = useState<GivingCampaign[]>(mockGivingCampaigns);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [globalSearch, setGlobalSearch] = useState<string>('');

  // Modal States
  const [isGivingModalOpen, setIsGivingModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isPostNewsModalOpen, setIsPostNewsModalOpen] = useState(false);
  const [isNewEventModalOpen, setIsNewEventModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'admin' | 'register'>('login');

  // Authentication Handlers
  const handleOpenAuthModal = (tab: 'login' | 'admin' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (member: AlumniMember, targetView?: 'admin' | 'profile' | 'home') => {
    setCurrentUser(member);
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);

    if (targetView === 'admin' || member.id === mockCurrentAlumnus.id) {
      if (targetView === 'admin') {
        setCurrentView('admin');
      }
    }

    const welcomeNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Welcome back, ${member.name.split(' ')[0]}!`,
      description: member.id === mockCurrentAlumnus.id
        ? 'Authenticated as Lead Administrator with full institutional management clearance.'
        : 'You have successfully signed in to the Heritage Link Alumni Portal.',
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [welcomeNotif, ...prev]);
  };

  const handleRegisterSuccess = (member: AlumniMember, applicantData?: ApplicantVerification) => {
    // Add member to directory
    setMembers((prev) => {
      if (prev.some((m) => m.email.toLowerCase() === member.email.toLowerCase())) {
        return prev;
      }
      return [member, ...prev];
    });

    if (applicantData) {
      setApplicants((prev) => [applicantData, ...prev]);
    }

    setCurrentUser(member);
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);

    const registerNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Welcome to Heritage Link!',
      description: `Account created for ${member.name}. Your verification profile is active.`,
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [registerNotif, ...prev]);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    if (currentView === 'profile' || currentView === 'admin') {
      setCurrentView('home');
    }
    const logoutNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Signed Out',
      description: 'You have safely signed out of your alumni session.',
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [logoutNotif, ...prev]);
  };

  // Profile and Directory Handlers
  const handleSelectMember = (member: AlumniMember) => {
    setSelectedMember(member);
    setCurrentView('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (updated: AlumniMember) => {
    setCurrentUser(updated);
    if (selectedMember.id === updated.id) {
      setSelectedMember(updated);
    }
    setMembers((prev) =>
      prev.map((m) => (m.id === updated.id ? updated : m))
    );
  };

  const handleApproveApplicant = (applicantId: string) => {
    const applicant = applicants.find((a) => a.id === applicantId);
    if (!applicant) return;

    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, status: 'Approved' } : a))
    );

    // Add new verified member into member directory
    const newMember: AlumniMember = {
      id: `mem-${Date.now()}`,
      name: applicant.applicantName,
      title: 'Heritage Alumnus',
      company: 'Verified Member',
      classYear: applicant.classYear,
      major: applicant.degreeMajor,
      degree: 'B.A.',
      industry: 'Professional Services',
      location: 'London, UK',
      chapter: 'London Chapter',
      avatarUrl: applicant.avatarUrl,
      verified: true,
      bio: `Heritage Link verified alumnus from the Class of ${applicant.classYear}.`,
      affiliations: [
        { name: 'Heritage Link Alumni Network', role: 'Verified Alumnus' }
      ],
      email: applicant.email,
      phone: '+44 7700 900888',
      linkedin: `linkedin.com/in/${applicant.applicantName.toLowerCase().replace(/\s+/g, '')}`,
      emailVisibility: 'Visible to Directory',
      phoneVisibility: 'Visible to My Set Only',
      linkedinVisibility: 'Public',
      experience: [
        {
          role: 'Professional Associate',
          company: 'Heritage Alumni Network',
          period: '2022 - Present',
          description: 'Active participant in global chapter collaborations.'
        }
      ],
      education: [
        {
          degree: applicant.degreeMajor,
          school: 'Heritage Institution',
          period: `${applicant.classYear - 4} - ${applicant.classYear}`
        }
      ],
      privacySettings: {
        basicProfile: 'Alumni Network',
        contactInfo: 'My Set / Chapters',
        careerHistory: 'Alumni Network'
      }
    };

    setMembers((prev) => [newMember, ...prev]);

    // Push notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Applicant Verified',
      description: `${applicant.applicantName} (Class of ${applicant.classYear}) has been added to the directory.`,
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleRejectApplicant = (applicantId: string) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, status: 'Rejected' } : a))
    );
  };

  const handleJoinDirectorySubmit = (newApplicant: ApplicantVerification) => {
    setApplicants((prev) => [newApplicant, ...prev]);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'New Verification Request',
      description: `${newApplicant.applicantName} submitted a membership verification application.`,
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleDonateSuccess = (amount: number, campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((camp) =>
        camp.id === campaignId
          ? {
              ...camp,
              raised: camp.raised + amount,
              donorCount: camp.donorCount + 1
            }
          : camp
      )
    );

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Gift Received!',
      description: `Thank you! Your gift of $${amount.toLocaleString()} has been credited to advancement.`,
      time: 'Just now',
      read: false,
      type: 'gift'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleToggleRsvp = (eventId: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id === eventId) {
          const nextRsvpd = !evt.isRsvpd;
          return {
            ...evt,
            isRsvpd: nextRsvpd,
            attendeesCount: nextRsvpd
              ? evt.attendeesCount + 1
              : Math.max(0, evt.attendeesCount - 1)
          };
        }
        return evt;
      })
    );
  };

  const handleAddNews = (newArticle: AlumniNews) => {
    setNews((prev) => [newArticle, ...prev]);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'News Article Published',
      description: `"${newArticle.title}" is now live on the Alumni portal.`,
      time: 'Just now',
      read: false,
      type: 'system'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleAddEvent = (newEvent: AlumniEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'New Event Scheduled',
      description: `"${newEvent.title}" has been added to the calendar.`,
      time: 'Just now',
      read: false,
      type: 'event'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const pendingApplicantsCount = applicants.filter((a) => a.status === 'Pending').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#060c08] text-[#f0fdf4] font-sans antialiased selection:bg-emerald-500 selection:text-black">
      {/* Top Header Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          if (view === 'profile') {
            if (!isLoggedIn) {
              handleOpenAuthModal('login');
              return;
            }
            setSelectedMember(currentUser);
          }
          if (view === 'admin' && !isLoggedIn) {
            handleOpenAuthModal('admin');
            return;
          }
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentUser={currentUser}
        isLoggedIn={isLoggedIn}
        onOpenAuthModal={handleOpenAuthModal}
        onSignOut={handleSignOut}
        searchQuery={globalSearch}
        onSearchChange={setGlobalSearch}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        pendingApplicantsCount={pendingApplicantsCount}
      />

      {/* Main View Router */}
      <main className="flex-1 w-full flex flex-col">
        {currentView === 'home' && (
          <HomePage
            onNavigate={(view) => {
              if (view === 'profile') {
                if (!isLoggedIn) {
                  handleOpenAuthModal('login');
                  return;
                }
                setSelectedMember(currentUser);
              }
              if (view === 'admin' && !isLoggedIn) {
                handleOpenAuthModal('admin');
                return;
              }
              setCurrentView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenJoinModal={() => setIsJoinModalOpen(true)}
            onOpenGivingModal={() => setIsGivingModalOpen(true)}
            featuredMembers={members}
            upcomingEvents={events}
            latestNews={news}
            onSelectMember={handleSelectMember}
            isLoggedIn={isLoggedIn}
            onOpenAuthModal={handleOpenAuthModal}
          />
        )}

        {currentView === 'directory' && (
          <DirectoryPage
            members={members}
            onSelectMember={handleSelectMember}
            searchQuery={globalSearch}
          />
        )}

        {currentView === 'profile' && (
          <ProfilePage
            member={selectedMember}
            onUpdateMember={handleUpdateProfile}
            onOpenEditModal={() => setIsEditProfileModalOpen(true)}
            isCurrentUser={isLoggedIn && selectedMember.id === currentUser.id}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            applicants={applicants}
            onApproveApplicant={handleApproveApplicant}
            onRejectApplicant={handleRejectApplicant}
            onOpenPostNewsModal={() => setIsPostNewsModalOpen(true)}
            onOpenNewEventModal={() => setIsNewEventModalOpen(true)}
          />
        )}

        {currentView === 'events' && (
          <EventsPage
            events={events}
            onToggleRsvp={handleToggleRsvp}
            onOpenNewEventModal={() => setIsNewEventModalOpen(true)}
          />
        )}

        {currentView === 'news' && (
          <NewsPage news={news} />
        )}

        {currentView === 'giving' && (
          <GivingPage
            campaigns={campaigns}
            onOpenGivingModal={() => setIsGivingModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(view) => {
          if (view === 'profile') {
            if (!isLoggedIn) {
              handleOpenAuthModal('login');
              return;
            }
            setSelectedMember(currentUser);
          }
          if (view === 'admin' && !isLoggedIn) {
            handleOpenAuthModal('admin');
            return;
          }
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modals */}
      <GivingModal
        isOpen={isGivingModalOpen}
        onClose={() => setIsGivingModalOpen(false)}
        campaigns={campaigns}
        onDonateSuccess={handleDonateSuccess}
      />

      <JoinDirectoryModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onSubmitApplication={handleJoinDirectorySubmit}
      />

      <EditProfileModal
        isOpen={isEditProfileModalOpen}
        onClose={() => setIsEditProfileModalOpen(false)}
        member={currentUser}
        onSave={handleUpdateProfile}
      />

      <PostNewsModal
        isOpen={isPostNewsModalOpen}
        onClose={() => setIsPostNewsModalOpen(false)}
        onPostNews={handleAddNews}
      />

      <NewEventModal
        isOpen={isNewEventModalOpen}
        onClose={() => setIsNewEventModalOpen(false)}
        onAddEvent={handleAddEvent}
      />

      {/* Member Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
        initialTab={authModalTab}
      />
    </div>
  );
}
