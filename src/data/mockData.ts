import {
  AlumniMember,
  ApplicantVerification,
  AlumniEvent,
  AlumniNews,
  GivingCampaign,
  NotificationItem
} from '../types';

export const mockCurrentAlumnus: AlumniMember = {
  id: 'olatunji-feyisayo',
  name: 'Olatunji Feyisayo',
  title: 'Lead Administrator & Managing Director',
  company: 'Heritage Link Alumni Governance',
  classYear: 2012,
  degree: 'B.A.',
  major: 'Economics & Strategy',
  industry: 'Finance & Institutional Governance',
  chapter: 'London Chapter',
  location: 'London, UK',
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  verified: true,
  email: 'o.feyisayo@heritagelink.org',
  emailVisibility: 'Visible to Directory',
  phone: '+44 7700 900077',
  phoneVisibility: 'Visible to My Set Only',
  linkedin: 'linkedin.com/in/olatunji-feyisayo',
  linkedinVisibility: 'Public',
  bio: 'Lead Institutional Administrator and Managing Director overseeing alumni advancement, global chapter governance, and member verification across the Heritage Link Network.',
  affiliations: [
    {
      name: 'London Alumni Chapter',
      role: 'Chapter Director & Trustee',
      type: 'chapter'
    },
    {
      name: "Heritage Alumni Governance Board",
      role: 'Lead Administrator',
      type: 'society'
    }
  ],
  experience: [
    {
      role: 'Lead Administrator & Managing Director',
      company: 'Heritage Link Alumni Governance',
      period: '2019 - Present',
      description: 'Overseeing global network infrastructure, endowment stewardship, and alumni council operations.'
    },
    {
      role: 'Senior Associate',
      company: 'Horizon Capital',
      period: '2014 - 2019',
      description: 'Specialized in private equity investment advisory and technology partnerships.'
    }
  ],
  education: [
    {
      degree: 'B.A. Economics & Strategy',
      school: 'Heritage Institution',
      period: '2008 - 2012',
      honours: 'First Class Honours. President of the Debating Society.'
    }
  ],
  privacySettings: {
    basicProfile: 'Alumni Network',
    contactInfo: 'My Set / Chapters',
    careerHistory: 'Alumni Network'
  }
};

export const mockAlumniMembers: AlumniMember[] = [
  mockCurrentAlumnus,
  {
    id: 'tokunbo-eniola',
    name: 'Tokunbo Eniola',
    title: 'Managing Director',
    company: 'Capital Partners',
    classYear: 2005,
    degree: 'B.S.',
    major: 'Finance & Strategy',
    industry: 'Finance',
    chapter: 'London Chapter',
    location: 'London, UK',
    avatarUrl: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'tokunbo.e@capitalpartners.com',
    emailVisibility: 'Visible to Directory',
    phone: '+44 7700 900122',
    phoneVisibility: 'Visible to Directory',
    linkedin: 'linkedin.com/in/tokunbo-eniola',
    linkedinVisibility: 'Public',
    bio: 'Private equity partner focused on institutional asset allocations and global debt recapitalization.',
    affiliations: [
      {
        name: 'London Alumni Chapter',
        role: 'Board Trustee',
        type: 'chapter'
      }
    ],
    experience: [
      {
        role: 'Managing Director',
        company: 'Capital Partners',
        period: '2012 - Present',
        description: 'Head of Global Equities division managing over $1.2B in institutional assets.'
      }
    ],
    education: [
      {
        degree: 'B.S. Finance & Strategy',
        school: 'Heritage Institution',
        period: '2001 - 2005',
        honours: 'Dean’s Honour List'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'Alumni Network',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'abimbola-christianah',
    name: 'Abimbola Christianah',
    title: 'Senior Tech Lead',
    company: 'InnovateAI',
    classYear: 2018,
    degree: 'B.S.',
    major: 'Computer Science',
    industry: 'Technology',
    chapter: 'San Francisco Chapter',
    location: 'San Francisco, CA',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop',
    verified: false,
    email: 'abimbola.c@innovateai.io',
    emailVisibility: 'Visible to Directory',
    phone: '+1 415 555 0192',
    phoneVisibility: 'Visible to My Set Only',
    linkedin: 'linkedin.com/in/abimbola-christianah',
    linkedinVisibility: 'Public',
    bio: 'Distributed systems engineer and AI pipeline architect architecting generative AI model serving platforms.',
    affiliations: [
      {
        name: 'San Francisco Tech Chapter',
        role: 'Chapter Coordinator',
        type: 'chapter'
      },
      {
        name: 'Hackathon Alumni Guild',
        role: 'Mentor',
        type: 'club'
      }
    ],
    experience: [
      {
        role: 'Senior Tech Lead',
        company: 'InnovateAI',
        period: '2021 - Present',
        description: 'Architecting inference acceleration and LLM serving runtime for high-throughput enterprise clients.'
      },
      {
        role: 'Software Engineer',
        company: 'CloudScale Inc',
        period: '2018 - 2021',
        description: 'Built multi-tenant Kubernetes deployment orchestrators.'
      }
    ],
    education: [
      {
        degree: 'B.S. Computer Science',
        school: 'Heritage Institution',
        period: '2014 - 2018',
        honours: 'Summa Cum Laude'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'My Set / Chapters',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'wuraola-rodiat',
    name: 'Dr. Wuraola Rodiat',
    title: 'Chief Medical Officer',
    company: 'Horizon Health',
    classYear: 1998,
    degree: 'M.D.',
    major: 'Internal Medicine',
    industry: 'Healthcare',
    chapter: 'New York Chapter',
    location: 'New York, NY',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'wuraola.rodiat@horizonhealth.org',
    emailVisibility: 'Visible to Directory',
    phone: '+1 212 555 0148',
    phoneVisibility: 'Visible to My Set Only',
    linkedin: 'linkedin.com/in/wuraola-rodiat',
    linkedinVisibility: 'Public',
    bio: 'Leading clinician researcher specializing in preventative epidemiology, clinical trials, and healthcare health-equity transformation.',
    affiliations: [
      {
        name: 'New York Alumni Chapter',
        role: 'Senior Advisor',
        type: 'chapter'
      },
      {
        name: 'Medical Sciences Guild',
        role: 'Patron',
        type: 'society'
      }
    ],
    experience: [
      {
        role: 'Chief Medical Officer',
        company: 'Horizon Health',
        period: '2015 - Present',
        description: 'Directing medical protocols, inpatient quality metrics, and digital care transformation across 14 hospital networks.'
      }
    ],
    education: [
      {
        degree: 'M.D. Internal Medicine',
        school: 'Heritage Medical Institute',
        period: '1994 - 1998',
        honours: 'Distinction in Clinical Research'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'My Set / Chapters',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'olamiposi-sekinat',
    name: 'Olamiposi Sekinat',
    title: 'Principal Consultant',
    company: 'Sterling Advisors',
    classYear: 2005,
    degree: 'M.B.A.',
    major: 'Finance',
    industry: 'Consulting',
    chapter: 'London Chapter',
    location: 'London, UK',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019236-17f8177b81e8?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'olamiposi.s@sterlingadvisors.com',
    emailVisibility: 'Visible to Directory',
    phone: '+44 7700 900331',
    phoneVisibility: 'Visible to Directory',
    linkedin: 'linkedin.com/in/olamiposi-sekinat',
    linkedinVisibility: 'Public',
    bio: 'Strategic advisor to Fortune 500 boards on cross-border transactions and organizational design.',
    affiliations: [
      {
        name: 'London Alumni Chapter',
        role: 'Treasurer',
        type: 'chapter'
      }
    ],
    experience: [
      {
        role: 'Principal Consultant',
        company: 'Sterling Advisors',
        period: '2016 - Present',
        description: 'Managing international restructuring projects in EMEA.'
      }
    ],
    education: [
      {
        degree: 'M.B.A. Finance',
        school: 'Heritage Business School',
        period: '2003 - 2005',
        honours: 'Class Valedictorian'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'Alumni Network',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'adedunke-anu',
    name: 'Adedunke Anu',
    title: 'Partner',
    company: 'Vanguard Legal LLP',
    classYear: 2011,
    degree: 'J.D.',
    major: 'Corporate Law',
    industry: 'Legal',
    chapter: 'Boston Chapter',
    location: 'Boston, MA',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'adedunke.anu@vanguardlegal.com',
    emailVisibility: 'Visible to Directory',
    phone: '+1 617 555 0184',
    phoneVisibility: 'Visible to Directory',
    linkedin: 'linkedin.com/in/adedunke-anu',
    linkedinVisibility: 'Public',
    bio: 'Intellectual property and antitrust litigator representing high-growth technology startups.',
    affiliations: [
      {
        name: 'Boston Alumni Chapter',
        role: 'Vice Chair',
        type: 'chapter'
      }
    ],
    experience: [
      {
        role: 'Partner',
        company: 'Vanguard Legal LLP',
        period: '2018 - Present',
        description: 'Advising tech clients on cross-border patent portfolios and regulatory compliance.'
      }
    ],
    education: [
      {
        degree: 'J.D. Corporate Law',
        school: 'Heritage Law School',
        period: '2008 - 2011',
        honours: 'Law Review Editor-in-Chief'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'Alumni Network',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    title: 'Senior Urban Architect',
    company: 'Aether Studios',
    classYear: 2016,
    degree: 'M.Arch',
    major: 'Urban Design',
    industry: 'Architecture',
    chapter: 'New York Chapter',
    location: 'New York, NY',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'david@aetherarch.com',
    emailVisibility: 'Visible to Directory',
    phone: '+1 212 555 0199',
    phoneVisibility: 'Visible to My Set Only',
    linkedin: 'linkedin.com/in/davidokafor',
    linkedinVisibility: 'Public',
    bio: 'Passionate about sustainable civic architecture and green building certification.',
    affiliations: [
      {
        name: 'Architectural Alumni Guild',
        role: 'Secretary',
        type: 'society'
      }
    ],
    experience: [
      {
        role: 'Senior Urban Architect',
        company: 'Aether Studios',
        period: '2019 - Present',
        description: 'Leading mixed-use ecological design developments in Brooklyn and Manhattan.'
      }
    ],
    education: [
      {
        degree: 'M.Arch Urban Design',
        school: 'Heritage Architecture School',
        period: '2013 - 2016',
        honours: 'Distinguished Thesis Award'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'My Set / Chapters',
      careerHistory: 'Alumni Network'
    }
  },
  {
    id: 'vikram-malhotra',
    name: 'Vikram Malhotra',
    title: 'Head of Product',
    company: 'Starlight Fintech',
    classYear: 2014,
    degree: 'B.S.',
    major: 'Computer Engineering',
    industry: 'Technology',
    chapter: 'San Francisco Chapter',
    location: 'San Francisco, CA',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
    verified: true,
    email: 'vikram@starlightfin.com',
    emailVisibility: 'Visible to Directory',
    phone: '+1 415 555 0137',
    phoneVisibility: 'Visible to Directory',
    linkedin: 'linkedin.com/in/vmalhotra',
    linkedinVisibility: 'Public',
    bio: 'Product strategist scaling consumer banking and micro-lending rails to millions of active users.',
    affiliations: [
      {
        name: 'San Francisco Tech Chapter',
        role: 'Member',
        type: 'chapter'
      }
    ],
    experience: [
      {
        role: 'Head of Product',
        company: 'Starlight Fintech',
        period: '2020 - Present',
        description: 'Leading a 40-person product and design org across consumer banking features.'
      }
    ],
    education: [
      {
        degree: 'B.S. Computer Engineering',
        school: 'Heritage Institution',
        period: '2010 - 2014',
        honours: 'First Class'
      }
    ],
    privacySettings: {
      basicProfile: 'Alumni Network',
      contactInfo: 'Alumni Network',
      careerHistory: 'Alumni Network'
    }
  }
];

export const mockApplicantVerifications: ApplicantVerification[] = [
  {
    id: 'app-1',
    applicantName: 'Brianna Adams',
    email: 'brianna.adams@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    classYear: 2018,
    degreeMajor: 'B.A. Architecture',
    status: 'Pending',
    submittedDate: '2 hours ago',
    notes: 'Submitted graduation transcript and student ID verification.'
  },
  {
    id: 'app-2',
    applicantName: 'Olamiposi Sekinat',
    email: 'olamiposi.s@sterlingadvisors.com',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019236-17f8177b81e8?q=80&w=400&auto=format&fit=crop',
    classYear: 2005,
    degreeMajor: 'M.B.A. Finance',
    status: 'Pending',
    submittedDate: '5 hours ago',
    notes: 'Alumni record matched in registry year 2005.'
  },
  {
    id: 'app-3',
    applicantName: 'Julian Davers',
    email: 'jdavers88@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop',
    classYear: 2010,
    degreeMajor: 'B.S. Computer Science',
    status: 'Pending',
    submittedDate: '1 day ago',
    notes: 'Seeking reconnection with San Francisco Bay Chapter.'
  },
  {
    id: 'app-4',
    applicantName: 'Claire Beauchamp',
    email: 'c.beauchamp@heritage.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    classYear: 2021,
    degreeMajor: 'B.A. International Relations',
    status: 'Pending',
    submittedDate: '2 days ago',
    notes: 'Active in Paris chapter initiatives.'
  },
  {
    id: 'app-5',
    applicantName: 'Tara Montgomery',
    email: 'tara.m@heritagealumni.org',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
    classYear: 2015,
    degreeMajor: 'B.S. Biochemistry',
    status: 'Pending',
    submittedDate: '3 days ago',
    notes: 'Seeking research lab mentoring collaboration.'
  }
];

export const mockAlumniEvents: AlumniEvent[] = [
  {
    id: 'event-1',
    title: 'Annual London Alumni Gala & Keynote Dinner',
    date: 'OCT 24, 2024',
    time: '6:30 PM - 10:00 PM BST',
    location: 'The Savoy Ballroom, Strand, London',
    chapter: 'London Chapter',
    type: 'Gala',
    attendeesCount: 248,
    description: 'Join fellow alumni for an evening of reconnecting, celebrating distinguished alumni award recipients, and enjoying keynote remarks from university leadership.',
    imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop',
    isRegistered: true,
    isRsvpd: true
  },
  {
    id: 'event-2',
    title: 'Tech Founders & Investors Roundtable',
    date: 'NOV 12, 2024',
    time: '5:00 PM - 7:30 PM PST',
    location: 'Innovate Hub, SoMa, San Francisco',
    chapter: 'San Francisco Chapter',
    type: 'Chapter Meetup',
    attendeesCount: 114,
    description: 'An intimate panel with venture partners, serial founders, and AI leaders discussing early-stage capitalization trends and angel syndication.',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop',
    isRegistered: false,
    isRsvpd: false
  },
  {
    id: 'event-3',
    title: 'Class of 2014 Ten-Year Milestone Reunion',
    date: 'DEC 07, 2024',
    time: '11:00 AM - 4:00 PM EST',
    location: 'Heritage Quadrangle & Great Hall, Campus',
    chapter: 'Heritage Campus',
    type: 'Reunion',
    attendeesCount: 380,
    description: 'Celebrate a decade of achievements! Revisit favorite spots on campus, reconnect with classmates, and participate in the memorial class gift presentation.',
    imageUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
    isRegistered: false,
    isRsvpd: false
  },
  {
    id: 'event-4',
    title: 'Global Healthcare Leadership Webinar',
    date: 'JAN 18, 2025',
    time: '1:00 PM - 2:30 PM EST',
    location: 'Virtual Broadcast (Zoom Auditorium)',
    chapter: 'Global Network',
    type: 'Webinar',
    attendeesCount: 520,
    description: 'Distinguished medical alumni dissect modern health systems resilience and the role of computational diagnostics.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    isRegistered: false,
    isRsvpd: false
  }
];

export const mockAlumniNews: AlumniNews[] = [
  {
    id: 'news-1',
    title: 'Heritage Endowment Crosses $50M Milestone for First-Generation Scholarships',
    category: 'Advancement',
    publishedDate: 'Aug 14, 2024',
    date: 'Aug 14, 2024',
    readTime: '4 min read',
    excerpt: 'Thanks to extraordinary alumni contributions over the past year, the Heritage Opportunity Fund will provide full tuition grants to over 120 incoming scholars.',
    summary: 'Thanks to extraordinary alumni contributions over the past year, the Heritage Opportunity Fund will provide full tuition grants to over 120 incoming scholars.',
    content: 'The Board of Trustees is proud to announce that the Heritage Opportunity Endowment has surpassed its Phase 1 target. Under the leadership of alumni class ambassadors, contributions poured in across 38 global chapters.',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
    author: 'Office of Advancement'
  },
  {
    id: 'news-2',
    title: 'Alumni Spotlight: Dr. Wuraola Rodiat on Bridging Public Health and AI Diagnostics',
    category: 'Achievement',
    publishedDate: 'Jul 29, 2024',
    date: 'Jul 29, 2024',
    readTime: '6 min read',
    excerpt: 'Class of 1998 alumnus Dr. Wuraola Rodiat shares insights on preventative epidemiology, institutional leadership, and giving back to current medical residents.',
    summary: 'Class of 1998 alumnus Dr. Wuraola Rodiat shares insights on preventative epidemiology, institutional leadership, and giving back to current medical residents.',
    content: 'When Dr. Rodiat graduated twenty-six years ago, clinical data was largely locked in paper charts. Today, as Chief Medical Officer at Horizon Health, she champions patient-first innovation.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
    author: 'Heritage Chronicle Editorial'
  },
  {
    id: 'news-3',
    title: 'Campus Master Plan 2030: Groundbreaking on the New Student Innovation Pavilion',
    category: 'Campus',
    publishedDate: 'Jul 15, 2024',
    date: 'Jul 15, 2024',
    readTime: '3 min read',
    excerpt: 'Construction officially begins this autumn on the state-of-the-art laboratory and collaboration commons designed by alumnus David Okafor (Class of 2016).',
    summary: 'Construction officially begins this autumn on the state-of-the-art laboratory and collaboration commons designed by alumnus David Okafor (Class of 2016).',
    content: 'The 65,000-square-foot pavilion will feature modular maker studios, venture incubator facilities, and open green courtyards connecting the science quad with humanities hall.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop',
    author: 'University Communications'
  }
];

export const mockGivingCampaigns: GivingCampaign[] = [
  {
    id: 'camp-1',
    name: 'President’s Undergraduate Scholarship Fund',
    description: 'Empowering promising students with need-based financial aid, academic resources, and living stipends.',
    raised: 284000,
    goal: 500000,
    donorsCount: 412,
    donorCount: 412,
    category: 'Scholarship',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'camp-2',
    name: 'Student Innovation Pavilion & Maker Space',
    description: 'Funding equipment, collaborative workspaces, and venture incubator programs for young innovators.',
    raised: 420000,
    goal: 600000,
    donorsCount: 289,
    donorCount: 289,
    category: 'Campus Development',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'camp-3',
    name: 'Faculty Research & Global Fellowship Endowment',
    description: 'Attracting world-class faculty researchers and supporting postgraduate doctoral fellowships.',
    raised: 175000,
    goal: 300000,
    donorsCount: 144,
    donorCount: 144,
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop'
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Verification Request Approved',
    description: 'Your profile is now verified with the official gold alumni seal.',
    time: '10m ago',
    read: false,
    type: 'verification'
  },
  {
    id: 'notif-2',
    title: 'London Gala Ticket Confirmed',
    description: 'Your seat at the Annual London Alumni Gala is reserved.',
    time: '2h ago',
    read: false,
    type: 'event'
  },
  {
    id: 'notif-3',
    title: 'Annual Giving Receipt',
    description: 'Thank you for your $250 contribution to the Scholarship Fund.',
    time: '1d ago',
    read: true,
    type: 'giving'
  },
  {
    id: 'notif-4',
    title: '3 New Alumni in Your Chapter',
    description: 'Recent graduates joined the London Alumni Chapter.',
    time: '3d ago',
    read: true,
    type: 'directory'
  }
];

export const INITIAL_MEMBERS = mockAlumniMembers;
export const INITIAL_APPLICANTS = mockApplicantVerifications;
export const INITIAL_EVENTS = mockAlumniEvents;
export const INITIAL_NEWS = mockAlumniNews;
export const INITIAL_CAMPAIGNS = mockGivingCampaigns;
export const INITIAL_NOTIFICATIONS = mockNotifications;
