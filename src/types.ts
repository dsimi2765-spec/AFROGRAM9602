export interface MemberAffiliation {
  name: string;
  role: string;
  type?: 'chapter' | 'society' | 'club';
}

export interface MemberExperience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface MemberEducation {
  degree: string;
  school: string;
  period: string;
  honours?: string;
}

export interface PrivacySettings {
  basicProfile: 'Alumni Network' | 'Public' | 'My Set Only' | 'Private';
  contactInfo: 'My Set / Chapters' | 'Alumni Network' | 'Private';
  careerHistory: 'Alumni Network' | 'My Set / Chapters' | 'Private';
}

export interface AlumniMember {
  id: string;
  name: string;
  title: string;
  company: string;
  classYear: number;
  degree: string;
  major: string;
  industry: string;
  chapter: string;
  location: string;
  avatarUrl: string;
  verified: boolean;
  email: string;
  emailVisibility: 'Visible to Directory' | 'Visible to My Set Only' | 'Private';
  phone: string;
  phoneVisibility: 'Visible to Directory' | 'Visible to My Set Only' | 'Private';
  linkedin: string;
  linkedinVisibility: 'Public' | 'Visible to Directory' | 'Private';
  bio?: string;
  affiliations: MemberAffiliation[];
  experience: MemberExperience[];
  education: MemberEducation[];
  privacySettings: PrivacySettings;
}

export interface ApplicantVerification {
  id: string;
  applicantName: string;
  email: string;
  avatarUrl: string;
  classYear: number;
  degreeMajor: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedDate: string;
  chapter?: string;
  notes?: string;
}

export interface AlumniEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  chapter?: string;
  type: 'Chapter Meetup' | 'Reunion' | 'Webinar' | 'Gala';
  attendeesCount: number;
  description: string;
  imageUrl: string;
  isRegistered?: boolean;
  isRsvpd?: boolean;
}

export interface AlumniNews {
  id: string;
  title: string;
  category: string;
  publishedDate?: string;
  date?: string;
  readTime: string;
  excerpt?: string;
  summary?: string;
  content?: string;
  imageUrl: string;
  author: string;
}

export interface GivingCampaign {
  id: string;
  name: string;
  description: string;
  raised: number;
  goal: number;
  donorsCount?: number;
  donorCount: number;
  category: string;
  imageUrl: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'verification' | 'event' | 'giving' | 'directory' | 'system' | 'gift';
}
