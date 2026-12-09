export type VerificationStatus =
  | 'Verified'
  | 'Needs image or document evidence'
  | 'Needs user confirmation'
  | 'Inaccessible source';

export interface VerifiedEntry {
  source: string;
  verificationStatus: VerificationStatus;
}

export interface EducationItem extends VerifiedEntry {
  id: string;
  institution: string;
  shortInstitution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  grade: string;
  description: string;
  activities: string[];
  skills: string[];
  image: string;
  link?: string;
}

export interface ExperienceItem extends VerifiedEntry {
  id: string;
  year: string;
  title: string;
  company: string;
  organizationShort: string;
  employmentType: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
  logoText: string;
  accentColor: string;
  evidenceImage?: string;
}

export interface CredlyBadge extends VerifiedEntry {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  url: string;
  imageUrl: string;
}

export type CertificationCategory =
  | 'Database'
  | 'Artificial Intelligence'
  | 'Web Development'
  | 'Software Engineering'
  | 'Cloud & Networking'
  | 'Other';

export interface CertificationItem extends VerifiedEntry {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  expiration?: string;
  credentialId?: string;
  category: CertificationCategory;
  description?: string;
  skills: string[];
  image?: string;
  link?: string;
  featured?: boolean;
}

export type ProjectCategory =
  | 'Full-Stack'
  | 'AI & Automation'
  | 'Systems & Backend'
  | 'Frontend';

export interface ProjectItem extends VerifiedEntry {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featuredRank?: number;
  description: string;
  tags: string[];
  techStack: string[];
  image?: string;
  liveUrl?: string;
  videoUrl?: string;
  repoUrl: string;
  date: string;
  status: 'Live' | 'Production-Ready' | 'Open Source';
  details: {
    longDescription: string;
    problem: string;
    solution: string;
    contribution: string;
    architecture: string;
    features: string[];
    images: string[];
    challenge: string;
    testimonials: { quote: string; name: string; title: string }[];
  };
}

export interface AchievementItem extends VerifiedEntry {
  id: string;
  title: string;
  category: 'Career' | 'Leadership' | 'Community' | 'Technical';
  organization: string;
  date: string;
  metric?: string;
  metricNote?: string;
  summary: string;
  highlights: string[];
  image?: string;
  link?: string;
}

export interface LinkedInPostItem extends VerifiedEntry {
  id: string;
  title: string;
  date: string;
  category: 'Placement' | 'Internship' | 'Campus Partner' | 'Leadership' | 'Project' | 'Certification';
  organization: string;
  excerpt: string;
  impact?: string;
  postUrl?: string;
  image?: string;
}

export const personalInfo = {
  name: 'Harsh Kumar',
  handle: 'harshkr0011',
  roleHeadline: 'Full-Stack Developer | Software Engineer | AI Enthusiast',
  positioning:
    'Full-Stack Developer | MERN Stack Developer | AI Application Developer | Software Development Enthusiast',
  heroHeadline: 'Building digital products that solve real problems.',
  heroSupporting:
    "I'm Harsh Kumar, a fourth-year Computer Science & Engineering student at Lovely Professional University, passionate about full-stack engineering, scalable backend architecture, and AI-powered applications.",
  aboutNarrative:
    'I enjoy transforming complex ideas into practical digital products with clean interfaces, thoughtful engineering, and dependable backends. Across production web applications, AI-assisted workflows, and campus technical leadership at LPU, I focus on shipping software that holds up under real users.',
  location: 'Jalandhar, Punjab, India',
  homeCity: 'Noida / Madhepura, India',
  domain: 'https://harshkr0011.in',
  vercelMirror: 'https://portfolio-website-plum-six-99.vercel.app',
  email: 'harshkr0011@gmail.com',
  resumeUrl: '/HK_Resume.pdf',
  alternateResumeUrl: '/HK_Resume1.pdf',
  photoUrl: '/assets/profile/harsh-professional.jpg',
  outdoorPhotoUrl: '/assets/profile/harsh-outdoor.jpg',
  languages: [
    { name: 'English', proficiency: 'Proficient' },
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'Maithili', proficiency: 'Native' },
  ],
  source: 'HK_Resume.pdf, HK_Resume1.pdf, GitHub profile (harshkr0011), existing portfolio',
  verificationStatus: 'Verified' as VerificationStatus,
};

export const socialLinks = [
  {
    name: 'GitHub',
    handle: 'harshkr0011',
    url: 'https://github.com/harshkr0011',
    source: 'Verified GitHub account',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  {
    name: 'LinkedIn',
    handle: 'harsh-kumar-1b359b21a',
    url: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'User brief & HK_Resume1.pdf',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  {
    name: 'LeetCode',
    handle: 'Harshkr0011',
    url: 'https://leetcode.com/u/Harshkr0011/',
    source: 'GitHub profile README & LeetCode GraphQL API',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  {
    name: 'Credly',
    handle: 'harsh-kumar.c66093ec',
    url: 'https://www.credly.com/users/harsh-kumar.c66093ec',
    source: 'Credly public JSON API',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  {
    name: 'X (Twitter)',
    handle: '@Harshkr04_19',
    url: 'https://x.com/Harshkr04_19?t=mJRp9uIuzQINXol5pjV3DA&s=08',
    source: 'Existing portfolio contact.tsx',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  {
    name: 'YouTube',
    handle: '@KnowledgeWallahHarsh',
    url: 'https://www.youtube.com/@KnowledgeWallahHarsh',
    source: 'Existing portfolio contact.tsx',
    verificationStatus: 'Verified' as VerificationStatus,
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'lpu-btech',
    institution: 'Lovely Professional University (LPU), Phagwara, Punjab',
    shortInstitution: 'Lovely Professional University (LPU)',
    degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
    field: 'Computer Science & Engineering',
    duration: 'Jul 2023 – Aug 2027 (Expected)',
    location: 'Phagwara, Punjab, India',
    grade: '7.28 CGPA',
    description:
      'Fourth-year B.Tech CSE undergraduate focusing on full-stack web engineering, backend systems, database architecture, and applied generative AI alongside campus leadership.',
    activities: [
      'Vice President, Pioneers Club LPU',
      'Perplexity Campus Partner',
      'Hackathons & Technical Workshops',
      'Peer Mentoring',
    ],
    skills: [
      'Full-Stack Development',
      'Data Structures & Algorithms',
      'Database Design',
      'AI Integration',
      'REST APIs',
    ],
    image: '/assets/organizations/lpu.webp',
    link: 'https://www.lpu.in/',
    source: 'HK_Resume.pdf & src/data/index.ts',
    verificationStatus: 'Verified',
  },
  {
    id: 'ipgs-12th',
    institution: 'Indraprastha Global School, Noida',
    shortInstitution: 'Indraprastha Global School, Noida',
    degree: 'Senior Secondary (12th) — PCM with Computer Science',
    field: 'Physics, Chemistry, Mathematics & Computer Science',
    duration: 'Apr 2021 – Mar 2023',
    location: 'Noida, Uttar Pradesh, India',
    grade: '74.2%',
    description:
      'Completed higher secondary schooling with Computer Science specialization, building early foundations in Python, MySQL, and analytical problem-solving.',
    activities: ['Project Leadership', 'Science Fairs', 'Football', 'Extracurricular Clubs'],
    skills: ['Python', 'MySQL', 'Analytical Thinking', 'Project Management'],
    image: '/assets/organizations/ipgs.webp',
    link: 'https://www.ipgsnoida.com/',
    source: 'HK_Resume.pdf & src/components/sections/education.tsx',
    verificationStatus: 'Verified',
  },
  {
    id: 'svm-10th',
    institution: 'S.V.M. Singheshwar Nagar, Bihariganj, Madhepura',
    shortInstitution: 'Saraswati Vidya Mandir, Madhepura',
    degree: 'Matriculation (10th) — Liberal Arts & Sciences',
    field: 'Secondary Education',
    duration: 'Apr 2020 – Mar 2021',
    location: 'Madhepura, Bihar, India',
    grade: '86% (per HK_Resume.pdf)',
    description:
      'Completed secondary education with active participation in quizzes, chess, cricket, and public speaking.',
    activities: ['Public Speaking', 'Chess', 'Quizzes', 'Cricket'],
    skills: ['Public Speaking', 'Teamwork', 'Time Management'],
    image: '/assets/organizations/svm.webp',
    source: 'HK_Resume.pdf (86%) vs legacy education.tsx (64.2%)',
    verificationStatus: 'Needs user confirmation',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'nxtquantum-ai-insider',
    year: 'Oct 2025 – Mar 2026',
    title: 'Ai+ Insider (Student Ambassador)',
    company: 'Nxtquantum Shift Technologies',
    organizationShort: 'Nxtquantum',
    employmentType: 'Part-time Beta & Ambassador Program',
    location: 'Gurugram, Haryana, India · Remote',
    description:
      'Selected for the 6-month Ai+ Insiders program to stress-test the Ai+ Smartphone powered by NxtQuantum OS, surface critical UI/UX issues, and shape user experience strategy.',
    responsibilities: [
      'Conducted hands-on beta testing and stress-testing of the Ai+ Smartphone and NxtQuantum OS workflows.',
      'Identified, documented, and reported critical UI/UX friction points and functional bugs.',
      'Delivered direct product innovation and usability feedback to guide final user experience decisions.',
    ],
    achievements: [
      'Selected into the 6-month Nxtquantum Shift Technologies Ai+ Insiders cohort.',
      'Contributed structured UX evaluations across hardware-software interactions.',
    ],
    skills: ['Product Testing', 'User Experience Analysis', 'Bug Reporting', 'Innovation Strategy'],
    logoText: 'Ai+',
    accentColor: '#38BDF8',
    source: 'HK_Resume.pdf, src/data/index.ts & user brief',
    verificationStatus: 'Verified',
  },
  {
    id: 'eazybyts-intern',
    year: 'Sep 2025 – Oct 2025',
    title: 'Web Developer Intern',
    company: 'EazyByts.com',
    organizationShort: 'EazyByts',
    employmentType: 'Internship',
    location: 'India · Remote',
    description:
      'Worked on full-stack web development projects using React, Node.js, Express, and MongoDB, delivering responsive UI modules and reliable client-server API integrations.',
    responsibilities: [
      'Developed modular, reusable React components for responsive user interfaces with cross-browser compatibility.',
      'Facilitated reliable data exchange between frontend and backend via REST API integration using Axios.',
      'Built and maintained scalable MERN-stack features with clean code structure.',
    ],
    achievements: [
      'Completed the Web Developer internship and earned the Certificate of Internship Completion (Oct 2025).',
    ],
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Axios', 'Responsive UI'],
    logoText: 'EB',
    accentColor: '#7C3AED',
    source: 'HK_Resume.pdf, GitHub bio & src/data/index.ts',
    verificationStatus: 'Verified',
  },
  {
    id: 'perplexity-campus-partner',
    year: 'Aug 2025 – Present',
    title: 'Campus Partner — LPU',
    company: 'Perplexity',
    organizationShort: 'Perplexity',
    employmentType: 'Campus Ambassador',
    location: 'Lovely Professional University · Remote',
    description:
      'Selected as a 2025 Perplexity Campus Partner at Lovely Professional University, driving student adoption and hands-on awareness of Perplexity AI and the Comet Browser.',
    responsibilities: [
      'Represented Perplexity AI and Comet Browser across LPU student communities and technical circles.',
      'Organized peer engagement initiatives, product walkthroughs, and campus awareness campaigns.',
      'Gathered student feedback and fostered AI-assisted research workflows on campus.',
    ],
    achievements: [
      'Appointed 2025 Perplexity Campus Partner for Lovely Professional University.',
    ],
    skills: ['Community Growth', 'AI Evangelism', 'Campus Advocacy', 'Public Speaking'],
    logoText: 'PPX',
    accentColor: '#22D3EE',
    source: 'GitHub bio, src/data/index.ts & user brief',
    verificationStatus: 'Verified',
  },
  {
    id: 'pioneers-vp',
    year: 'Aug 2024 – Present',
    title: 'Vice President',
    company: 'Pioneers Club — LPU',
    organizationShort: 'Pioneers',
    employmentType: 'Student Leadership',
    location: 'Jalandhar, Punjab, India · On-site',
    description:
      'Leading operations, event execution, and cross-functional student teams at the Pioneers Club, LPU, blending technical workshops, inter-club competitions, and creative culture.',
    responsibilities: [
      'Spearheaded planning and execution of 5+ large-scale campus events engaging 300–500+ students.',
      'Managed a cross-functional team of 15–20+ student coordinators across logistics, tech, and outreach.',
      'Initiated technical workshops, inter-club competitions, and mentorship-driven peer programs alongside creative showcases.',
    ],
    achievements: [
      'Scaled campus events to 300–500+ student footfall across multiple departments at LPU.',
    ],
    skills: ['Team Leadership', 'Event Management', 'Mentorship', 'Cross-Department Coordination'],
    logoText: 'PC',
    accentColor: '#A78BFA',
    source: 'HK_Resume.pdf, HK_Resume1.pdf & src/data/index.ts',
    verificationStatus: 'Verified',
  },
  {
    id: 'kabir-sansthan-cdp',
    year: 'Jun 2024 – Jul 2024',
    title: 'Community Development Volunteer',
    company: 'Kabir Margdarshan Sansthan (Social Outreach)',
    organizationShort: 'KMS',
    employmentType: 'Volunteering',
    location: 'Local Districts · On-site',
    description:
      'Executed a structured community development initiative focused on youth literacy, foundational education, and civic/hygiene awareness.',
    responsibilities: [
      'Mentored 30+ underprivileged children in foundational academic skills and digital literacy awareness.',
      'Hosted community workshops covering health, hygiene, and basic civic rights.',
    ],
    achievements: [
      'Completed Community Development Project certification with measurable local outreach (30+ students mentored).',
    ],
    skills: ['Mentoring', 'Community Outreach', 'Workshop Facilitation'],
    logoText: 'KM',
    accentColor: '#34D399',
    source: 'HK_Resume.pdf & HK_Resume1.pdf',
    verificationStatus: 'Verified',
  },
];

export const accentureMilestone = {
  eyebrow: 'CAREER MILESTONE · CAMPUS PLACEMENT 2027',
  headline: 'A New Chapter: Selected by Accenture',
  company: 'Accenture',
  campusContext: 'Lovely Professional University (LPU) · Class of 2027 Campus Recruitment',
  loiAcceptedDate: '3 December 2026',
  driveScopeNote:
    'Selected through the LPU campus recruitment drive (which encompassed ASE, AASE, and Advanced Application Engineering tracks). Final individual role/grade assignment remains subject to official offer onboarding.',
  statusLabel: 'Letter of Intent Received & Accepted',
  story:
    "Hard work, consistency, and patience eventually lead to new opportunities. I'm excited to share that I've been selected by Accenture through the campus recruitment process at Lovely Professional University. This milestone marks an important step in my professional journey, and I'm looking forward to learning, growing, and contributing to the world of technology.",
  highlights: [
    { label: 'Selection Status', value: 'Selected · LOI Accepted' },
    { label: 'LOI Acceptance Date', value: '3 December 2026' },
    { label: 'Recruitment Channel', value: 'LPU Campus Drive (2027 Batch)' },
    { label: 'Onboarding Status', value: 'Pre-Joining (Graduating 2027)' },
  ],
  evidenceImagePlaceholder: '/assets/achievements/accenture-selection.png',
  linkedinPostUrl: '',
  source: 'User brief & public LPU 2027 Accenture recruitment context',
  verificationStatus: 'Needs image or document evidence' as VerificationStatus,
};

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    description: 'Accessible, responsive interfaces and interactive product surfaces.',
    skills: [
      { name: 'React.js', level: 'Primary', icon: 'react' },
      { name: 'Next.js', level: 'Primary', icon: 'nextjs' },
      { name: 'TypeScript', level: 'Primary', icon: 'typescript' },
      { name: 'JavaScript (ES6+)', level: 'Primary', icon: 'javascript' },
      { name: 'Tailwind CSS', level: 'Primary', icon: 'tailwindcss' },
      { name: 'HTML5 & CSS3', level: 'Core', icon: 'html5' },
      { name: 'Framer Motion', level: 'UI Motion', icon: 'framer' },
      { name: 'Bootstrap / Livewire', level: 'Ecosystem', icon: 'bootstrap' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    description: 'RESTful services, authentication, real-time sockets, and multi-framework backends.',
    skills: [
      { name: 'Node.js', level: 'Primary', icon: 'nodejs' },
      { name: 'Express.js', level: 'Primary', icon: 'express' },
      { name: 'Django & DRF', level: 'Full-Stack', icon: 'django' },
      { name: 'FastAPI', level: 'AI Backends', icon: 'fastapi' },
      { name: 'Flask', level: 'Microservices', icon: 'flask' },
      { name: 'Laravel / PHP', level: 'Enterprise', icon: 'laravel' },
      { name: 'REST APIs & JWT', level: 'Architecture', icon: 'api' },
      { name: 'Socket.io / SSE', level: 'Real-Time', icon: 'realtime' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Cloud',
    description: 'Schema modeling, indexing, aggregation pipelines, and cloud deployments.',
    skills: [
      { name: 'MongoDB', level: '18 Badges', icon: 'mongodb' },
      { name: 'PostgreSQL', level: 'Relational', icon: 'postgres' },
      { name: 'MySQL', level: 'Relational', icon: 'mysql' },
      { name: 'SQLite', level: 'Embedded', icon: 'sqlite' },
      { name: 'Firebase', level: 'BaaS / Auth', icon: 'firebase' },
      { name: 'Vercel / Render / Netlify', level: 'Deployment', icon: 'cloud' },
    ],
  },
  {
    id: 'ai-languages',
    label: 'AI, Languages & Tooling',
    description: 'Applied LLM workflows, core CS fundamentals, and everyday engineering tools.',
    skills: [
      { name: 'Google Gemini & Genkit', level: 'AI Apps', icon: 'ai' },
      { name: 'C++', level: 'DSA / Core', icon: 'cpp' },
      { name: 'Java', level: '210+ LeetCode', icon: 'java' },
      { name: 'Python', level: 'Backend / AI', icon: 'python' },
      { name: 'C', level: 'Foundations', icon: 'c' },
      { name: 'Git & GitHub', level: 'Version Control', icon: 'git' },
      { name: 'Docker', level: 'Containers', icon: 'docker' },
      { name: 'Postman & Vite', level: 'Tooling', icon: 'tools' },
    ],
  },
];

export const credlyMongoBadges: CredlyBadge[] = [
  {
    id: '4413eed3-ce5f-4380-9bed-ace34f285016',
    name: 'Building AI Agents with MongoDB',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/4413eed3-ce5f-4380-9bed-ace34f285016',
    imageUrl: 'https://images.credly.com/images/252ed95c-8043-44f5-ae1f-6f5a6cf313c4/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'e9c0a370-e286-48f1-91d5-fd6ffe9a2123',
    name: 'Building RAG Apps Using MongoDB',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/e9c0a370-e286-48f1-91d5-fd6ffe9a2123',
    imageUrl: 'https://images.credly.com/images/2aff887d-ee1e-479f-b26f-dcb20d647bd6/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'ac17454f-b60f-4943-83f6-b9829d670de7',
    name: 'Building AI-Powered Search with MongoDB Vector Search',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/ac17454f-b60f-4943-83f6-b9829d670de7',
    imageUrl: 'https://images.credly.com/images/730e9c82-7869-4288-b580-9f8500a94465/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '9a337c5c-e5e7-47d5-869e-c7e698d7dd09',
    name: 'Building GenAI Applications with MongoDB',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/9a337c5c-e5e7-47d5-869e-c7e698d7dd09',
    imageUrl: 'https://images.credly.com/images/5bca6dc6-1e23-4f72-9368-dbc0cbf8b5cc/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'f070bd5f-807b-40c4-9062-7c264bdea570',
    name: 'Building AI Apps with MongoDB on AWS',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/f070bd5f-807b-40c4-9062-7c264bdea570',
    imageUrl: 'https://images.credly.com/images/f741f439-557b-4a5a-a48b-4be7fa67fe2d/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'c8c4c2db-ae42-4cb7-8e12-5d8083b0b650',
    name: 'Deploying and Evaluating GenAI Apps with MongoDB',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/c8c4c2db-ae42-4cb7-8e12-5d8083b0b650',
    imageUrl: 'https://images.credly.com/images/30544d11-edec-4ea2-849c-7bf742e101ef/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '4acebda6-fcbd-4b53-919b-b4ee35d78c80',
    name: 'MongoDB Aggregation Fundamentals',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/4acebda6-fcbd-4b53-919b-b4ee35d78c80',
    imageUrl: 'https://images.credly.com/images/ca2735bc-3fbb-4536-839d-90d6047585d3/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'e43db9e3-36f7-43bc-9b55-2e2a5212688b',
    name: 'CRUD Operations in MongoDB',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/e43db9e3-36f7-43bc-9b55-2e2a5212688b',
    imageUrl: 'https://images.credly.com/images/d8f7a9d6-dad9-40cc-b389-a343d2d72a9e/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'b0872d46-eaab-4c2f-856d-4ac7aa7cceda',
    name: 'MongoDB Indexing Design Fundamentals',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/b0872d46-eaab-4c2f-856d-4ac7aa7cceda',
    imageUrl: 'https://images.credly.com/images/27213be6-415d-411f-a69a-0171ca2c89f5/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '1e0a38b5-9b2d-48db-8cfa-171a7520a61d',
    name: 'MongoDB Query Optimization Techniques',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/1e0a38b5-9b2d-48db-8cfa-171a7520a61d',
    imageUrl: 'https://images.credly.com/images/e3d619cf-ce1f-4b75-ad4f-78c68cbbae51/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '03d218a5-998e-4637-b4ae-bdb57e39b7aa',
    name: 'MongoDB Sharding Strategies',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/03d218a5-998e-4637-b4ae-bdb57e39b7aa',
    imageUrl: 'https://images.credly.com/images/014a5b40-118f-41ed-8f19-9b19437e12fb/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'c3499983-e86b-4703-b84a-7ef3e3acf476',
    name: 'Securing MongoDB Atlas: Authentication & Authorization',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/c3499983-e86b-4703-b84a-7ef3e3acf476',
    imageUrl: 'https://images.credly.com/images/464ed8fc-5af5-48d5-8cfa-33b91f0c714d/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '3306683f-5893-465e-ac2b-3e6ce7edddc3',
    name: 'Securing MongoDB Self-Managed: Authentication & Authorization',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/3306683f-5893-465e-ac2b-3e6ce7edddc3',
    imageUrl: 'https://images.credly.com/images/0a588ba1-5414-46f4-8fb6-7f646fe363e8/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '90c7273c-3f33-4457-a8f9-2b326e71b0d6',
    name: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    issued: 'Jun 29, 2025',
    url: 'https://www.credly.com/badges/90c7273c-3f33-4457-a8f9-2b326e71b0d6',
    imageUrl: 'https://images.credly.com/images/08974f21-b24f-4a0e-be9d-4ae904907259/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '2d12fbd2-9a2c-48cb-b5a4-39c1ba0ad1f6',
    name: "From Relational Model (SQL) to MongoDB's Document Model",
    issuer: 'MongoDB',
    issued: 'Jun 28, 2025',
    url: 'https://www.credly.com/badges/2d12fbd2-9a2c-48cb-b5a4-39c1ba0ad1f6',
    imageUrl: 'https://images.credly.com/images/234edfc5-0177-46e7-a61a-071f060af2f6/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '40f8053f-1a18-473f-9e9d-0d8678eaac9b',
    name: 'MongoDB Advanced Schema Design Patterns and Anti-patterns',
    issuer: 'MongoDB',
    issued: 'Jun 28, 2025',
    url: 'https://www.credly.com/badges/40f8053f-1a18-473f-9e9d-0d8678eaac9b',
    imageUrl: 'https://images.credly.com/images/592afcf7-1323-4dc4-af0d-0c3cad726e95/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '6af8a108-f901-4583-9b96-c62101bc0613',
    name: 'MongoDB Schema Design Optimization',
    issuer: 'MongoDB',
    issued: 'Jun 28, 2025',
    url: 'https://www.credly.com/badges/6af8a108-f901-4583-9b96-c62101bc0613',
    imageUrl: 'https://images.credly.com/images/9aa3a2f5-20ad-4ba3-b7ac-dbc13f4db5db/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: '2640b6b6-9196-49f7-9c4f-950a83bc1950',
    name: 'MongoDB Schema Design Patterns and Anti-patterns',
    issuer: 'MongoDB',
    issued: 'Jun 28, 2025',
    url: 'https://www.credly.com/badges/2640b6b6-9196-49f7-9c4f-950a83bc1950',
    imageUrl: 'https://images.credly.com/images/71a08fbf-178b-4342-9b17-a5239942846c/blob',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'mongodb-learning-sprint',
    name: 'MongoDB Learning Sprint (18 Verified Skill Badges)',
    issuer: 'MongoDB University · Credly',
    issued: 'Jun 28–29, 2025',
    expiration: 'Does not expire',
    credentialId: '2d12fbd2-9a2c-48cb-b5a4-39c1ba0ad1f6',
    category: 'Database',
    description:
      'Completed 18 verified MongoDB skill badges spanning document modeling, aggregation pipelines, indexing, sharding, Atlas security, vector search, RAG, and AI agents.',
    skills: ['Document Modeling', 'Aggregation', 'Indexing', 'Vector Search', 'RAG & AI Agents'],
    image: '/assets/certificates/mongodb-learning-sprint.png',
    link: 'https://www.credly.com/users/harsh-kumar.c66093ec',
    featured: true,
    source: 'Credly Public JSON API & HK_Resume1.pdf',
    verificationStatus: 'Verified',
  },
  {
    id: 'mongodb-ai-agents',
    name: 'Building AI Agents & RAG Apps with MongoDB Vector Search',
    issuer: 'MongoDB University · Credly',
    issued: 'Jun 29, 2025',
    expiration: 'Does not expire',
    credentialId: '4413eed3-ce5f-4380-9bed-ace34f285016',
    category: 'Artificial Intelligence',
    description:
      'Validated applied architecture for AI agents, Retrieval-Augmented Generation (RAG), vector embeddings, and GenAI evaluation using MongoDB.',
    skills: ['AI Agents', 'RAG', 'Vector Search', 'GenAI Evaluation'],
    image: 'https://images.credly.com/images/252ed95c-8043-44f5-ae1f-6f5a6cf313c4/blob',
    link: 'https://www.credly.com/badges/4413eed3-ce5f-4380-9bed-ace34f285016',
    featured: true,
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'ibm-hardware-os',
    name: 'Hardware and Operating System Essentials',
    issuer: 'IBM · Coursera (Credly)',
    issued: 'Aug 20, 2024',
    credentialId: '738c4578-58a5-454b-8936-f07ec6ce801f',
    category: 'Cloud & Networking',
    description:
      'Verified foundational knowledge of computer hardware components, operating system architecture, system administration, and troubleshooting.',
    skills: ['Operating Systems', 'Computer Hardware', 'System Architecture'],
    image: '/assets/certificates/ibm-hardware-os.png',
    link: 'https://www.credly.com/badges/738c4578-58a5-454b-8936-f07ec6ce801f',
    featured: true,
    source: 'Credly Public JSON API & public/Hardware.png',
    verificationStatus: 'Verified',
  },
  {
    id: 'freecodecamp-rwd',
    name: 'Responsive Web Design Developer Certification',
    issuer: 'freeCodeCamp',
    issued: 'Nov 18, 2023',
    category: 'Web Development',
    description:
      '300-hour certification covering semantic HTML5, modern CSS Grid/Flexbox, accessibility, and responsive layout engineering.',
    skills: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Responsive Design'],
    image: '/assets/certificates/freecodecamp-responsive-web.png',
    link: 'https://www.freecodecamp.org/certification/Harsh_kumar0011/responsive-web-design',
    featured: true,
    source: 'public/Free.png & freeCodeCamp verification URL',
    verificationStatus: 'Verified',
  },
  {
    id: 'ea-forage-pm',
    name: 'Product Management Job Simulation',
    issuer: 'Electronic Arts (via Forage)',
    issued: 'Oct 27, 2023',
    credentialId: 'CFC7aH2ALc3uBFa2g',
    category: 'Software Engineering',
    description:
      'Completed practical product management simulation tasks in KPI definition, product strategy, and data-driven stakeholder presentations.',
    skills: ['Product Thinking', 'KPI Analysis', 'Agile Workflows'],
    image: '/assets/certificates/ea-forage-product-management.png',
    link: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Electronic%20Arts/5genWYpfo5b57G7yv_Electronic%20Arts_6TsgkFY6qaZteNibJ_1698392334465_completion_certificate.pdf',
    featured: true,
    source: 'public/DigitalArt.png & Forage PDF link',
    verificationStatus: 'Verified',
  },
  {
    id: 'google-digital-marketing',
    name: 'Fundamentals of Digital Marketing',
    issuer: 'Google Digital Garage',
    issued: 'Oct 26, 2023',
    credentialId: '220053626',
    category: 'Other',
    description:
      'Completed Google certification covering SEO, search analytics, online distribution, and digital campaign strategy.',
    skills: ['SEO', 'Web Analytics', 'Digital Strategy'],
    image: '/assets/certificates/google-digital-marketing.png',
    link: 'https://skillshop.exceedlms.com/student/award/ZPwmsVcMixAb399AA3U7F4rn',
    featured: true,
    source: 'public/DigitalMarketing.png & Skillshop URL',
    verificationStatus: 'Verified',
  },
  {
    id: 'eazybyts-internship-cert',
    name: 'Certificate of Internship Completion — Web Developer',
    issuer: 'EazyByts.com',
    issued: 'Oct 2025',
    category: 'Web Development',
    description:
      'Awarded upon completing the remote Web Developer internship building MERN-stack applications and reusable responsive React components.',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    source: 'HK_Resume.pdf',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'cipherschools-fullstack',
    name: 'Full-Stack Development Training',
    issuer: 'CipherSchools',
    issued: 'Jul 2025',
    category: 'Web Development',
    description:
      'Intensive summer training in full-stack JavaScript, DOM manipulation, responsive web design, accessibility, and modern web architecture.',
    skills: ['JavaScript', 'Full-Stack Web', 'Accessibility'],
    link: 'https://github.com/harshkr0011/Cipherschool_course',
    source: 'HK_Resume.pdf, HK_Resume1.pdf & GitHub repo',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'cu-boulder-networking',
    name: 'Computer Communications Specialization',
    issuer: 'University of Colorado Boulder · Coursera',
    issued: 'Listed on Resume',
    category: 'Cloud & Networking',
    description:
      'Specialization covering fundamental network architecture, TCP/IP programming, packet routing, and network cybersecurity.',
    skills: ['Network Architecture', 'TCP/IP', 'Network Security'],
    source: 'HK_Resume1.pdf',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'google-bits-bytes',
    name: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google · Coursera',
    issued: 'Listed on Resume',
    category: 'Cloud & Networking',
    description:
      'Coursework covering TCP/IP and OSI models, DNS, routing protocols, networking hardware, and troubleshooting.',
    skills: ['OSI Model', 'TCP/IP', 'DNS & Routing'],
    source: 'HK_Resume1.pdf',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'nptel-privacy-security',
    name: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    issued: 'Listed on Resume',
    category: 'Software Engineering',
    description:
      'Academic certification examining privacy risks, security mechanisms, and threat models in online social platforms.',
    skills: ['Online Privacy', 'Security Analysis', 'Social Computing'],
    source: 'HK_Resume1.pdf',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'neocolab-cpp-dsa-java',
    name: 'C, C++ (OOP), DSA and Java Course',
    issuer: 'Neocolab (iamneo) & LPU',
    issued: 'Listed on Resume',
    category: 'Software Engineering',
    description:
      'Structured coursework covering C fundamentals, object-oriented programming in C++, data structures, algorithms, and Java.',
    skills: ['C / C++', 'Object-Oriented Programming', 'DSA', 'Java'],
    source: 'HK_Resume1.pdf',
    verificationStatus: 'Needs image or document evidence',
  },
];

export const projectsList: ProjectItem[] = [
  {
    slug: 'pharmacare',
    title: 'PharmaCare',
    subtitle: 'Enterprise Pharmacy Management System',
    category: 'Full-Stack',
    featuredRank: 1,
    description:
      'Full-stack pharmacy operations platform built with React 18 and Django 5 + DRF, enforcing strict FEFO batch allocation, GST billing, immutable stock ledgers, and RBAC.',
    tags: ['React', 'Django', 'Python', 'DRF', 'Tailwind CSS'],
    techStack: ['React 18 (Vite)', 'Tailwind CSS', 'Python 3.12', 'Django 5', 'Django REST Framework', 'Docker'],
    liveUrl: 'https://pharmacy-management-system-using-django.onrender.com/login',
    repoUrl: 'https://github.com/harshkr0011/Pharmacy-Management-System-Using-Django',
    date: '2026-11-21',
    status: 'Live',
    details: {
      longDescription:
        'PharmaCare is an Indian-localized, production-architected Pharmacy Management System engineered with React 18 (Vite) and Django REST Framework. It enforces strict First-Expiry, First-Out (FEFO) batch allocation, locks expired batches from sale, maintains an immutable StockMovement audit ledger, handles GST invoicing, and guards POS sales with idempotency protection.',
      problem:
        'Conventional pharmacy billing tools often lack automated expiry-aware batch selection, atomic stock invariants, and traceable adjustment audits—leading to expired medicine dispensing, stock discrepancies, and GST reconciliation errors.',
      solution:
        'Implemented an atomic Django 5 + DRF backend with a strict FEFO allocation engine, expired-batch shields (`expiryDate <= today`), mandatory audit reasons for adjustments/returns, Idempotency-Key sale protection, and role-based access control across Admin, Staff, and Customer roles.',
      contribution:
        'Architected and built the end-to-end Django REST API, database models and stock movement invariants, React + Tailwind POS & analytics UI, and Render deployment configuration.',
      architecture: 'React 18 (Vite) SPA → REST API + RBAC + Idempotency Middleware → Django 5 / DRF → Atomic Stock & Batch Ledger',
      features: [
        'Strict First-Expiry, First-Out (FEFO) batch inventory engine',
        'Expired batch lock shield preventing dispensing past expiry',
        'Immutable StockMovement audit ledger with mandatory reason enforcement',
        'Real-time POS billing with GST invoicing & idempotency protection',
        'Role-based access control (Admin, Staff, Customer) & sales analytics',
      ],
      images: [],
      challenge:
        'Ensuring zero negative stock balances and preventing double-billing under concurrent POS checkout requests.',
      testimonials: [],
    },
    source: 'GitHub repo Pharmacy-Management-System-Using-Django & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'innovation-platform',
    title: 'Innovation Platform (InnoSphere)',
    subtitle: 'AI-Powered Startup Ecosystem',
    category: 'AI & Automation',
    featuredRank: 2,
    description:
      'Production full-stack startup ecosystem connecting React 19, Express, MongoDB, and Google Gemini AI for idea validation, MVP roadmaps, mentor discovery, and launch tracking.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI'],
    techStack: ['React 19', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Google Gemini AI', 'JWT'],
    image: '/assets/projects/innovation-platform.png',
    liveUrl: 'https://innovationwebsite-wyqg.vercel.app/',
    repoUrl: 'https://github.com/harshkr0011/Innovationwebsite',
    date: '2025-12-27',
    status: 'Live',
    details: {
      longDescription:
        'Innovation Platform (InnoSphere) is a full-stack startup ecosystem built for student innovators and early-stage founders to move from raw ideation to launch. Combining a React 19 + Vite client, an Express + MongoDB backend, and Google Gemini AI workflows, it delivers structured idea validation, MVP roadmap generation, mentor discovery, and launch tracking.',
      problem:
        'Early-stage student founders lack a unified workspace to stress-test startup hypotheses, structure MVP execution milestones, and connect with domain mentors.',
      solution:
        'Built separate client and Express API deployment targets with JWT role-based onboarding, Gemini AI idea validation and market-fit scoring, mentor directories with expertise tagging, and a community launch feed.',
      contribution:
        'Designed and implemented the full-stack MERN architecture, Gemini AI prompt & validation endpoints, JWT authentication, and responsive dark-mode dashboard deployed across Vercel and Render.',
      architecture: 'React 19 + Vite Client (Vercel) → Express.js REST API (Render) → MongoDB Atlas + Google Gemini SDK',
      features: [
        'Google Gemini AI idea validation and market-fit scoring',
        'Automated MVP & launch roadmap generation',
        'JWT authentication with founder & mentor onboarding flows',
        'Mentor directory with expertise filtering & project launch feed',
      ],
      images: ['/assets/projects/innovation-platform.png'],
      challenge:
        'Structuring deterministic, actionable startup validation outputs from generative AI while maintaining fast API response times.',
      testimonials: [],
    },
    source: 'GitHub repo Innovationwebsite, README & public/1.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'autoqa-agent',
    title: 'AutoQA Agent',
    subtitle: 'AI End-to-End Browser Testing Platform',
    category: 'AI & Automation',
    featuredRank: 3,
    description:
      'AI-powered browser testing platform with a React 19 dashboard and FastAPI backend using browser-use, PostgreSQL, and live SSE streams to execute natural-language QA suites.',
    tags: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL'],
    techStack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'PostgreSQL', 'browser-use', 'SSE', 'Docker'],
    repoUrl: 'https://github.com/harshkr0011/AutoQA-Agent',
    date: '2026-10-21',
    status: 'Open Source',
    details: {
      longDescription:
        'AutoQA Agent lets QA engineers and developers author end-to-end browser tests in plain English, organize them into products and test suites, run them in real browsers via `browser-use`, stream live step progress over Server-Sent Events (SSE), and inspect saved screenshot and GIF artifacts.',
      problem:
        'Traditional brittle CSS/XPath E2E test scripts break frequently when UI layouts evolve and require high maintenance overhead.',
      solution:
        'Coupled a React 19 + TypeScript test catalog UI with a FastAPI + PostgreSQL backend and `browser-use` agent runner supporting OpenAI, Azure OpenAI, Anthropic Claude, and Google Gemini with real-time SSE telemetry.',
      contribution:
        'Built the multi-provider LLM test execution engine, SSE streaming progress pipeline, Excel suite import/export workflows, and artifact capture dashboard.',
      architecture: 'React 19 + TypeScript UI ←→ FastAPI + SSE Streams → browser-use Runner + Multi-LLM Providers → PostgreSQL + Artifact Storage',
      features: [
        'Natural-language browser actions and human-readable pass/fail criteria',
        'Real browser execution with saved screenshots and GIF run recordings',
        'Live step-by-step execution updates via Server-Sent Events (SSE)',
        'Excel suite import/export & multi-provider LLM support (Gemini, Claude, OpenAI)',
      ],
      images: [],
      challenge:
        'Streaming asynchronous browser agent steps reliably to the dashboard while persisting structured run histories and media artifacts.',
      testimonials: [],
    },
    source: 'GitHub repo AutoQA-Agent & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'eventflow',
    title: 'EventFlow',
    subtitle: 'AI-Powered Event Discovery & Booking',
    category: 'Full-Stack',
    description:
      'AI-driven event discovery and booking platform built with Next.js, TypeScript, Firebase, and Google Genkit featuring personalized recommendations, chatbot support, and sentiment analysis.',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Genkit', 'Tailwind CSS'],
    techStack: ['Next.js', 'TypeScript', 'Firebase Auth & Firestore', 'Google Genkit', 'Tailwind CSS', 'ShadCN UI'],
    image: '/assets/projects/eventflow.png',
    liveUrl: 'https://cosmic-syrniki-bbf916.netlify.app/landing',
    repoUrl: 'https://github.com/harshkr0011/EventFlow',
    date: '2025-09-29',
    status: 'Live',
    details: {
      longDescription:
        'EventFlow is a full-stack event discovery and management platform powered by Next.js, Firebase, and Google Genkit. Users authenticate via email/password or Google OAuth, receive tailored AI event recommendations, chat with an event assistant, view sentiment insights on community comments, and complete simulated multi-step bookings.',
      problem:
        'Event discovery platforms often overwhelm users with unfiltered listings and offer little insight into attendee sentiment.',
      solution:
        'Integrated Genkit recommendation and comment sentiment-analysis flows with Firestore real-time updates, bookmarking, and a dedicated booking workflow.',
      contribution:
        'Engineered the Next.js App Router frontend, Firebase auth/database layer, Genkit AI flows, and responsive booking dashboard.',
      architecture: 'Next.js App Router → Genkit AI Flows (Recommendations, Chatbot, Sentiment) + Firebase Auth & Firestore',
      features: [
        'AI-personalized event recommendations & conversational chatbot',
        'Comment sentiment analysis with real-time Firestore threads',
        'Multi-option simulated booking flow (Card, UPI, QR) & My Bookings dashboard',
        'Email/password and Google OAuth authentication',
      ],
      images: ['/assets/projects/eventflow.png'],
      challenge:
        'Coordinating real-time comment feeds with asynchronous AI sentiment classification cleanly.',
      testimonials: [],
    },
    source: 'GitHub repo EventFlow, README & public/3.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'meinvest',
    title: 'MeInvest',
    subtitle: 'AI Investment & Portfolio Analytics',
    category: 'AI & Automation',
    description:
      'Next.js investment dashboard offering real-time market views, AI trend analysis via Google Genkit, portfolio tracking, interactive Recharts visualizations, and financial news.',
    tags: ['Next.js', 'React', 'Firebase', 'Genkit', 'Recharts'],
    techStack: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Genkit AI', 'Recharts', 'Tailwind CSS', 'Radix UI'],
    image: '/assets/projects/meinvest.png',
    liveUrl: 'https://studio--studio-1782527690-60ac6.us-central1.hosted.app/',
    videoUrl: 'https://youtu.be/H-4XzFxyQDg',
    repoUrl: 'https://github.com/harshkr0011/MeInvest',
    date: '2025-09-19',
    status: 'Live',
    details: {
      longDescription:
        'MeInvest combines interactive market visualization with Genkit-powered financial summaries and portfolio management. Built with Next.js, Radix UI, Recharts, and Firebase, it tracks market indices, stocks, crypto, and transactions in a unified interface.',
      problem:
        'Retail learners struggle to interpret raw market feeds, portfolio allocations, and financial news in one cohesive view.',
      solution:
        'Built an interactive financial cockpit pairing Recharts visualizations and Firebase portfolio persistence with AI-assisted trend summaries.',
      contribution:
        'Developed the dashboard layout, Recharts market graphs, Firebase portfolio persistence, and Genkit AI analysis flows.',
      architecture: 'Next.js + Radix UI + Recharts → Genkit AI Analysis + Firebase Backend',
      features: [
        'Interactive market indices & stock charts via Recharts',
        'AI-powered market summaries and trend insights',
        'Portfolio & transaction tracking backed by Firebase',
        'Financial news feed and customizable dark/light themes',
      ],
      images: ['/assets/projects/meinvest.png'],
      challenge:
        'Rendering responsive multi-series financial charts and AI insight cards without layout jitter.',
      testimonials: [],
    },
    source: 'GitHub repo MeInvest, README & public/4.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'feathernote',
    title: 'FeatherNote',
    subtitle: 'Secure Cloud Note-Taking Workspace',
    category: 'Full-Stack',
    description:
      'Full-stack Next.js and MongoDB productivity workspace with WYSIWYG rich-text editing, password-locked notes, tagging, calendar view, and client-side PDF export.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'JWT', 'Tailwind CSS'],
    techStack: ['Next.js 15', 'React 18', 'TypeScript', 'MongoDB', 'JWT & bcrypt', 'Draft.js / Quill', 'jsPDF'],
    image: '/assets/projects/feathernote.png',
    liveUrl: 'https://group-4-online-note-taking-app.vercel.app/',
    repoUrl: 'https://github.com/harshkr0011/FeatherNote',
    date: '2025-07-19',
    status: 'Live',
    details: {
      longDescription:
        'FeatherNote is a modern cross-device note-taking application built with Next.js 15, React 18, TypeScript, and MongoDB. It supports rich-text editing, tag filtering, instant search, due-date calendars, PDF export via jsPDF, and password-protected private notes.',
      problem:
        'Lightweight web note tools often miss granular privacy controls like per-note locks alongside structured calendar views and PDF export.',
      solution:
        'Implemented JWT-authenticated Next.js API routes, indexed MongoDB queries, rich-text editors (Draft.js/Quill), and one-click PDF generation.',
      contribution:
        'Led a 4-member agile team to ship the MVP in 3 weeks, architecting the TypeScript frontend, JWT/bcrypt authentication, and MongoDB indexing.',
      architecture: 'Next.js 15 App Router → API Routes + JWT Auth → Indexed MongoDB Collections + jsPDF Export',
      features: [
        'Rich-text WYSIWYG editing with tags, pin, and archive controls',
        'Password-protected private notes & JWT authentication',
        'Due-date calendar view & instant full-text search',
        'One-click PDF export and dark/light theme support',
      ],
      images: ['/assets/projects/feathernote.png'],
      challenge:
        'Synchronizing rich-text editor serialization states cleanly across MongoDB persistence and PDF export.',
      testimonials: [],
    },
    source: 'GitHub repo FeatherNote, HK_Resume.pdf, HK_Resume1.pdf & public/5.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'marketflow',
    title: 'MarketFlow',
    subtitle: 'Multi-Tenant AI CRM & Campaign Platform',
    category: 'Full-Stack',
    description:
      'Enterprise-style multi-tenant AI CRM, marketing automation, and collaboration platform built with Laravel 12, Livewire 3, Filament v3, and Google Gemini AI.',
    tags: ['Laravel', 'PHP', 'Livewire', 'Filament', 'Gemini AI'],
    techStack: ['Laravel 12', 'PHP', 'Livewire 3', 'Filament v3', 'Tailwind CSS', 'Google Gemini AI', 'SQLite'],
    liveUrl: 'https://market-flow-kohl.vercel.app',
    repoUrl: 'https://github.com/harshkr0011/MarketFlow',
    date: '2026-05-22',
    status: 'Live',
    details: {
      longDescription:
        'MarketFlow unifies creative asset workflows, real-time design collaboration, RFP procurement, budget approvals, AI copywriting with tone & Indian-market localization, and digital storefront management in a Laravel 12 + Filament v3 platform.',
      problem:
        'Marketing agencies juggle separate tools for copy generation, client design approvals, RFP budgeting, and storefronts.',
      solution:
        'Built an integrated multi-tenant Laravel 12 + Livewire 3 portal featuring an AI Copywriting Playground powered by Gemini AI alongside Filament admin workflows.',
      contribution:
        'Architected the Laravel 12 models, Filament v3 admin resources, Livewire reactive components, and custom Gemini AI service wrapper.',
      architecture: 'Laravel 12 + Livewire 3 + Filament v3 → Gemini AI Service Wrapper → SQLite / Relational Schema',
      features: [
        'AI Copywriting Playground with tone control & localization profiles',
        'Multi-tenant CRM, RFP procurement & budget approval ledgers',
        'Creative design collaboration & integrated digital storefront',
      ],
      images: [],
      challenge:
        'Isolating tenant workflows cleanly while keeping Livewire reactive updates responsive.',
      testimonials: [],
    },
    source: 'GitHub repo MarketFlow & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'ai-interview-coach',
    title: 'AI Interview Coach (AIStackMaster)',
    subtitle: 'Voice-Enabled Technical Interview Simulator',
    category: 'AI & Automation',
    description:
      'Conversational interview practice app built with Next.js, TypeScript, and Google Genkit featuring speech-to-text input, resume context upload, and Java-focused technical coaching.',
    tags: ['Next.js', 'TypeScript', 'Genkit', 'Web Speech API'],
    techStack: ['Next.js', 'React', 'TypeScript', 'Google Genkit', 'Tailwind CSS', 'Web Speech API'],
    image: '/assets/projects/ai-interview-coach.png',
    liveUrl: 'https://interviewace-three.vercel.app/',
    repoUrl: 'https://github.com/harshkr0011/Interviewace',
    date: '2025-10-12',
    status: 'Live',
    details: {
      longDescription:
        'AIStackMaster (Interviewace) simulates realistic technical interviews with hands-free voice input, resume upload parsing (text, PDF, or image), tailored question generation, and deep Java programming feedback powered by Google Genkit.',
      problem:
        'Self-study interview preparation lacks interactive, voice-driven follow-up questioning tailored to a candidate’s actual resume.',
      solution:
        'Combined browser speech recognition with Genkit multimodal prompts so candidates can speak answers naturally and receive targeted technical feedback.',
      contribution:
        'Built the conversational Next.js interface, voice auto-submit flow, resume context ingestion, and Genkit AI interviewer prompts.',
      architecture: 'Next.js Client + Web Speech API → Genkit Multimodal Interviewer Flows',
      features: [
        'Voice-to-text microphone input with automatic submission trigger',
        'Resume context ingestion (text, PDF, image) for personalized questions',
        'Java technical specialization with code-level feedback',
        'Custom code snippet & problem statement context mode',
      ],
      images: ['/assets/projects/ai-interview-coach.png'],
      challenge:
        'Balancing natural voice transcription flow with accurate multimodal resume grounding.',
      testimonials: [],
    },
    source: 'GitHub repo Interviewace, README & public/2.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'secure-syscall-interface',
    title: 'Secure Syscall Interface',
    subtitle: 'RBAC System Call Execution & Audit Portal',
    category: 'Systems & Backend',
    description:
      'Python Flask web application for executing and auditing file and process system calls with JWT authentication, admin/user RBAC, and filterable execution logs.',
    tags: ['Python', 'Flask', 'SQLite', 'JWT', 'RBAC'],
    techStack: ['Python', 'Flask', 'SQLite / MySQL', 'JWT', 'HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/harshkr0011/Secure-Syscall-Interface',
    date: '2025-04-08',
    status: 'Open Source',
    details: {
      longDescription:
        'Secure Syscall Interface demonstrates secure operating-system design principles over the web by gating system call operations (`open`, `read`, `write`, `close`, `getpid`, `stat`) behind role-based permissions and persistent audit logging.',
      problem:
        'Unrestricted exposure of OS-level file and process operations poses severe privilege escalation and auditability risks.',
      solution:
        'Implemented a Flask backend enforcing JWT session validation, admin/user role separation, dynamic parameter validation, and structured syscall audit logs.',
      contribution:
        'Built the Flask syscall execution handlers, RBAC middleware, audit log filtering UI, and theme toggle.',
      architecture: 'HTML/CSS/JS Frontend → Flask API + JWT RBAC Middleware → OS Syscall Sandbox & SQLite Audit Logs',
      features: [
        'Dynamic syscall explorer (open, read, write, close, getpid, stat)',
        'Role-based access control (admin vs standard user)',
        'Persistent syscall execution logs filterable by user or syscall name',
      ],
      images: [],
      challenge:
        'Validating dynamic syscall parameters safely before invoking underlying file/process operations.',
      testimonials: [],
    },
    source: 'GitHub repo Secure-Syscall-Interface & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'pandav',
    title: 'Pandav',
    subtitle: 'Real-Time Broadcast & Messaging App',
    category: 'Full-Stack',
    description:
      'Full-stack Socket.io broadcast and 1-on-1 messaging platform featuring JWT HTTP-only cookie auth, custom themes, and automatic 7-day MongoDB TTL message expiration.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB TTL'],
    liveUrl: 'https://pandav-yisp.onrender.com/',
    repoUrl: 'https://github.com/harshkr0011/pandav',
    date: '2026-08-18',
    status: 'Live',
    details: {
      longDescription:
        'Pandav delivers low-latency public group broadcasts and private 1-on-1 messaging over WebSockets (Socket.io), backed by bcrypt + JWT authentication and MongoDB TTL indexes that automatically expire messages after 7 days.',
      problem:
        'Ephemeral community broadcast boards require real-time delivery without accumulating stale historical payloads.',
      solution:
        'Configured MongoDB TTL indexes (`expireAfterSeconds: 604800`) paired with Socket.io room broadcasts and countdown UI indicators.',
      contribution:
        'Built the React + Vite frontend, Socket.io server events, JWT cookie authentication, and MongoDB TTL schema.',
      architecture: 'React + Vite Client ←WebSockets→ Express + Socket.io Server → MongoDB (7-Day TTL Index)',
      features: [
        'Real-time global broadcast feed & 1-on-1 private messaging via Socket.io',
        'Automatic 7-day MongoDB TTL expiration with live countdown badges',
        'JWT authentication with bcrypt password hashing & theme toggle',
      ],
      images: [],
      challenge:
        'Keeping WebSocket client state synchronized cleanly across reconnects and TTL expiration boundaries.',
      testimonials: [],
    },
    source: 'GitHub repo pandav & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'sonic-grid',
    title: 'Sonic-Grid',
    subtitle: 'AI Outage Localization & Operator Console',
    category: 'Systems & Backend',
    description:
      'Fault localization engine using Prim’s Minimum Spanning Tree topology inference, boundary detection, dead-sensor suppression, and an AI Lineman Dispatch Copilot.',
    tags: ['JavaScript', 'Docker', 'MST Algorithm', 'AI Copilot'],
    techStack: ['JavaScript', 'Node.js', 'Docker', 'Prim’s MST Algorithm', 'HTML/CSS'],
    repoUrl: 'https://github.com/harshkr0011/propel-ai-product-engineer-assignment',
    date: '2026-07-30',
    status: 'Open Source',
    details: {
      longDescription:
        'Built as an engineering assignment for power distribution outage localization (KSPDB scenario), Sonic-Grid ingests bursts of pole telemetry, reconstructs missing radial tree topologies via Prim’s Minimum Spanning Tree, suppresses dead-sensor false positives, and generates structured AI lineman dispatch briefs.',
      problem:
        'Distribution utilities with incomplete GIS line maps lose hours manually tracing outage boundaries across thousands of poles.',
      solution:
        'Combined Prim’s MST geometric inference anchored at distribution transformers with boundary detection and automated telemetry-verified ticket closure.',
      contribution:
        'Implemented the ingestion batch queue, Prim’s MST solver, boundary localization & false-positive suppression engine, and Dockerized console.',
      architecture: 'Telemetry Burst Ingestor → Prim’s MST Solver & Boundary Detector → Operator Console & AI Dispatch Brief',
      features: [
        'High-throughput telemetry ingestion with sequence deduplication',
        'Prim’s Minimum Spanning Tree inference for missing line topologies',
        'False-positive suppression for isolated dead sensors & load-shedding',
        'One-command Docker Compose deployment',
      ],
      images: [],
      challenge:
        'Distinguishing genuine upstream line faults from isolated sensor failures across partial topology graphs.',
      testimonials: [],
    },
    source: 'GitHub repo propel-ai-product-engineer-assignment & README',
    verificationStatus: 'Verified',
  },
  {
    slug: 'cultural-etiquette-guide',
    title: 'Cultural Etiquette Guide',
    subtitle: 'AI Travel Etiquette & Landmarks Explorer',
    category: 'Frontend',
    description:
      'Responsive web tool generating concise or detailed cultural etiquette guides for global cities alongside an interactive Google Maps landmark view.',
    tags: ['AI', 'Google Maps', 'HTML/CSS', 'Responsive'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Google Maps API', 'Generative AI'],
    image: '/assets/projects/cultural-etiquette-guide.png',
    liveUrl: 'https://cultural-etiquette-guide.vercel.app/',
    repoUrl: 'https://github.com/harshkr0011/Cultural-Etiquette-Guide',
    date: '2025-04-08',
    status: 'Live',
    details: {
      longDescription:
        'Cultural Etiquette Guide helps travelers prepare for international destinations by generating short or detailed local etiquette guidance and highlighting nearby cultural landmarks on Google Maps.',
      problem:
        'Travelers often miss subtle local customs and norms when planning short trips to unfamiliar cities.',
      solution:
        'Paired an AI etiquette prompt interface with an interactive Google Maps cultural landmark explorer and light/dark mode.',
      contribution:
        'Designed and deployed the responsive frontend, AI guide modes, and Google Maps integration.',
      architecture: 'Static Responsive Web Client → Generative AI API + Google Maps JavaScript API',
      features: [
        'Short and detailed AI-generated city etiquette guides',
        'Interactive Google Maps landmark view',
        'Dark mode and responsive layout',
      ],
      images: ['/assets/projects/cultural-etiquette-guide.png'],
      challenge:
        'Keeping map and text queries snappy across mobile viewports.',
      testimonials: [],
    },
    source: 'GitHub repo Cultural-Etiquette-Guide, README & public/6.png',
    verificationStatus: 'Verified',
  },
  {
    slug: 'travel-with-nexus',
    title: 'Travel with Nexus (Tourism Management)',
    subtitle: 'Java Swing & MySQL Desktop Application',
    category: 'Systems & Backend',
    description:
      'Maven-managed Java Swing and MySQL desktop application for hotel room booking, tour packages, customer management, and admin workflows.',
    tags: ['Java', 'MySQL', 'Maven', 'JDBC'],
    techStack: ['Java', 'Java Swing', 'Apache Maven', 'MySQL', 'JDBC'],
    repoUrl: 'https://github.com/harshkr0011/Tourism-Management-System',
    date: '2026-08-03',
    status: 'Open Source',
    details: {
      longDescription:
        'Travel with Nexus is a layered Java desktop application built with Swing, Maven, and MySQL via JDBC, supporting separate User and Admin modules for package browsing, room reservations, feedback, and payment tracking.',
      problem:
        'Manual travel agency bookings introduce scheduling mistakes and fragmented customer records.',
      solution:
        'Centralized package, room, customer, and booking records inside a JDBC-backed MySQL schema with role-separated Swing dashboards.',
      contribution:
        'Developed the Java Swing UI, JDBC persistence layer, Maven build structure, and MySQL schema.',
      architecture: 'Java Swing UI → Layered Service & DAO Classes → JDBC → MySQL Database',
      features: [
        'User booking module for hotel rooms and tour packages',
        'Admin dashboard for inventory, pricing, and customer management',
        'JDBC MySQL persistence with authentication',
      ],
      images: [],
      challenge:
        'Designing clean layered separation across Swing event handlers and JDBC transactions.',
      testimonials: [],
    },
    source: 'GitHub repo Tourism-Management-System & README',
    verificationStatus: 'Verified',
  },
];

export const achievementsList: AchievementItem[] = [
  {
    id: 'accenture-selection',
    title: 'Selected by Accenture — Campus Placement (Batch of 2027)',
    category: 'Career',
    organization: 'Accenture · LPU Campus Recruitment',
    date: '3 Dec 2026',
    metric: 'LOI Accepted',
    summary:
      'Cleared the Accenture campus recruitment process at Lovely Professional University and accepted the Letter of Intent on 3 December 2026.',
    highlights: [
      'Campus drive spanned ASE, AASE, and Advanced Application Engineering tracks.',
      'Pre-joining milestone ahead of 2027 B.Tech graduation.',
    ],
    source: 'User brief',
    verificationStatus: 'Needs image or document evidence',
  },
  {
    id: 'perplexity-campus-partner-ach',
    title: 'Selected as Perplexity Campus Partner — LPU',
    category: 'Leadership',
    organization: 'Perplexity AI',
    date: 'Aug 2025',
    metric: '2025 Cohort',
    summary:
      'Appointed Campus Partner at Lovely Professional University to lead student awareness and product adoption for Perplexity AI and Comet Browser.',
    highlights: [
      'Represented Perplexity AI across student tech communities at LPU.',
      'Facilitated peer demos and campus engagement campaigns.',
    ],
    source: 'GitHub bio & src/data/index.ts',
    verificationStatus: 'Verified',
  },
  {
    id: 'pioneers-vp-ach',
    title: 'Vice President — Pioneers Club, LPU',
    category: 'Leadership',
    organization: 'Pioneers Club, Lovely Professional University',
    date: 'Aug 2024 – Present',
    metric: '300–500+ Student Footfall',
    summary:
      'Led a student team of 15–20+ members to organize 5+ large-scale campus events, technical workshops, and inter-club competitions.',
    highlights: [
      'Spearheaded 5+ major campus events across technical and creative domains.',
      'Managed cross-department coordination, mentorship drives, and event operations.',
    ],
    source: 'HK_Resume.pdf & HK_Resume1.pdf',
    verificationStatus: 'Verified',
  },
  {
    id: 'campus-news-community',
    title: 'Building & Growing CAMPUS NEWS (LPU Student Community)',
    category: 'Community',
    organization: 'CAMPUS NEWS — Student Community',
    date: '2024 – Present',
    metric: '~10,000–15,000 Combined Followers',
    metricNote: 'Self-reported combined reach across related student channels; pending screenshot verification.',
    summary:
      'Built and managed CAMPUS NEWS, a student-focused community initiative sharing campus updates, opportunities, and student news at LPU.',
    highlights: [
      'Connects thousands of LPU students with timely academic, event, and placement updates.',
      'Maintained editorial consistency and student-first community engagement.',
    ],
    source: 'User brief (self-reported combined figure)',
    verificationStatus: 'Needs user confirmation',
  },
  {
    id: 'mongodb-18-badges',
    title: '18 Verified MongoDB Skill Badges Earned in Learning Sprint',
    category: 'Technical',
    organization: 'MongoDB University · Credly',
    date: 'Jun 2025',
    metric: '18 Credly Badges',
    summary:
      'Completed 18 verified MongoDB credentials covering document modeling, aggregation, sharding, Atlas security, Vector Search, RAG, and AI agents.',
    highlights: [
      'All 18 badges publicly verifiable via Credly JSON API.',
    ],
    link: 'https://www.credly.com/users/harsh-kumar.c66093ec',
    source: 'Credly Public JSON API',
    verificationStatus: 'Verified',
  },
  {
    id: 'social-outreach-mentorship',
    title: 'Community Development Project — Youth Literacy Outreach',
    category: 'Community',
    organization: 'Kabir Margdarshan Sansthan',
    date: 'Jun 2024 – Jul 2024',
    metric: '30+ Children Mentored',
    summary:
      'Mentored 30+ underprivileged children and delivered workshops on foundational education, health, hygiene, and civic rights.',
    highlights: [
      'Conducted interactive literacy and hygiene awareness workshops.',
    ],
    source: 'HK_Resume.pdf & HK_Resume1.pdf',
    verificationStatus: 'Verified',
  },
];

export const engineeringMetrics = {
  github: {
    username: 'harshkr0011',
    profileUrl: 'https://github.com/harshkr0011',
    publicRepos: 30,
    topLanguages: ['TypeScript', 'JavaScript', 'Python', 'PHP / Blade', 'Java', 'C++'],
    highlights: [
      '30 public repositories spanning full-stack MERN/Next.js, Django, FastAPI, Laravel, and Java.',
      'Multiple live cloud deployments across Vercel, Render, Netlify, and Firebase Hosting.',
    ],
    source: 'GitHub REST API (api.github.com/users/harshkr0011)',
    verificationStatus: 'Verified' as VerificationStatus,
  },
  leetcode: {
    username: 'Harshkr0011',
    profileUrl: 'https://leetcode.com/u/Harshkr0011/',
    totalSolved: 210,
    easySolved: 88,
    mediumSolved: 101,
    hardSolved: 21,
    ranking: 841148,
    source: 'LeetCode GraphQL API (leetcode.com/graphql)',
    verificationStatus: 'Verified' as VerificationStatus,
  },
};

export const linkedInActivity: LinkedInPostItem[] = [
  {
    id: 'li-accenture',
    title: 'Selected by Accenture through LPU Campus Recruitment',
    date: 'Dec 2026',
    category: 'Placement',
    organization: 'Accenture · Lovely Professional University',
    excerpt:
      "Hard work, consistency, and patience eventually lead to new opportunities. Grateful to share my selection by Accenture through LPU's campus recruitment process and acceptance of the Letter of Intent on 3 December 2026.",
    impact: '2027 Graduating Batch Campus Placement Milestone',
    postUrl: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'User brief (exact LinkedIn post permalink unavailable due to LinkedIn authwall)',
    verificationStatus: 'Needs user confirmation',
  },
  {
    id: 'li-nxtquantum',
    title: 'Selected as Ai+ Insider at Nxtquantum Shift Technologies',
    date: 'Oct 2025',
    category: 'Internship',
    organization: 'Nxtquantum Shift Technologies',
    excerpt:
      'Joined the 6-month Ai+ Insiders beta and ambassador cohort to stress-test the Ai+ Smartphone powered by NxtQuantum OS and contribute UI/UX and product innovation insights.',
    impact: '6-month Product Testing & UX Feedback Cohort',
    postUrl: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'HK_Resume.pdf & src/data/index.ts (exact post URL pending)',
    verificationStatus: 'Needs user confirmation',
  },
  {
    id: 'li-eazybyts',
    title: 'Web Development Internship at EazyByts.com',
    date: 'Sep – Oct 2025',
    category: 'Internship',
    organization: 'EazyByts.com',
    excerpt:
      'Completed my remote Web Developer Internship building modular, responsive React components and integrating Express + MongoDB REST APIs via Axios.',
    impact: 'Certificate of Internship Completion (Oct 2025)',
    postUrl: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'HK_Resume.pdf & GitHub bio (exact post URL pending)',
    verificationStatus: 'Needs user confirmation',
  },
  {
    id: 'li-perplexity',
    title: 'Appointed 2025 Perplexity Campus Partner at LPU',
    date: 'Aug 2025',
    category: 'Campus Partner',
    organization: 'Perplexity AI',
    excerpt:
      'Excited to represent Perplexity AI and the Comet Browser as a 2025 Campus Partner at Lovely Professional University, engaging student communities through AI workflows and campus outreach.',
    impact: 'Campus Technology & AI Adoption at LPU',
    postUrl: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'GitHub bio & src/data/index.ts (exact post URL pending)',
    verificationStatus: 'Needs user confirmation',
  },
  {
    id: 'li-mongodb-sprint',
    title: '18 Verified MongoDB Skill Badges — AI Agents, RAG & Vector Search',
    date: 'Jun 2025',
    category: 'Certification',
    organization: 'MongoDB University',
    excerpt:
      'Completed 18 verified MongoDB skill badges on Credly covering Document Schema Design, Aggregation Pipelines, Indexing, Sharding, Vector Search, RAG, and AI Agents.',
    impact: '18 Verified Credentials on Credly',
    postUrl: 'https://www.credly.com/users/harsh-kumar.c66093ec',
    source: 'Credly JSON API & HK_Resume1.pdf',
    verificationStatus: 'Verified',
  },
  {
    id: 'li-pioneers-vp',
    title: 'Leading Student Initiatives as Vice President — Pioneers Club, LPU',
    date: 'Aug 2024 – Present',
    category: 'Leadership',
    organization: 'Pioneers Club · LPU',
    excerpt:
      'Serving as Vice President at Pioneers Club, LPU—leading a 15–20+ member team to organize 5+ campus events, workshops, and inter-club competitions with 300–500+ student participation.',
    impact: '5+ Campus Events · 300–500+ Student Footfall',
    postUrl: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/',
    source: 'HK_Resume.pdf & HK_Resume1.pdf (exact post URL pending)',
    verificationStatus: 'Needs user confirmation',
  },
];

export const verificationGaps = [
  {
    area: 'LinkedIn Full Profile & Post History',
    status: 'Inaccessible source' as VerificationStatus,
    detail:
      'Direct HTTP fetch to linkedin.com/in/harsh-kumar-1b359b21a/ returned HTTP 999 (LinkedIn authwall). Full post-by-post history, exact post permalinks, and any unindexed certifications (e.g., Anthropic / Oracle if present on LinkedIn) could not be retrieved automatically.',
  },
  {
    area: 'Accenture Letter of Intent & Announcement Media',
    status: 'Needs image or document evidence' as VerificationStatus,
    detail:
      'Redacted LOI proof / selection graphic and exact LinkedIn announcement URL are awaiting upload.',
  },
  {
    area: 'CAMPUS NEWS Follower Metric (10,000–15,000 combined)',
    status: 'Needs user confirmation' as VerificationStatus,
    detail:
      'Included with explicit label as self-reported combined community reach across channels; screenshots or channel links needed for full verification.',
  },
  {
    area: '10th Grade Percentage Discrepancy',
    status: 'Needs user confirmation' as VerificationStatus,
    detail:
      'HK_Resume.pdf lists 86% for Matriculation (Apr 2020 – Mar 2021), while the previous education.tsx component displayed 64.2%. Currently displaying 86% per HK_Resume.pdf.',
  },
];
