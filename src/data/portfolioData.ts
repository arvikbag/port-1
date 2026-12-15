export interface ProjectItem {
  id: 'cinesage' | 'atm-cpp' | 'trustlens';
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  tech: string[];
  description: string;
  longDescription: string;
  features: string[];
  architectureNote: string;
  githubUrl: string;
  liveUrl?: string;
  accentLabel: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  items: {
    name: string;
    note: string;
  }[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
  pipelineSteps: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  tag: string;
  year: string;
  description: string;
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const PROFILE = {
  name: 'Arvik Bag',
  firstName: 'Arvik',
  lastName: 'Bag',
  monogram: 'AB',
  headline: 'Engineering scalable backends, sharp interfaces & practical systems.',
  subheadline:
    'Computer Science & Business Systems undergraduate at Ganpat University focused on Python development, DSA, and full-stack software.',
  roles: [
    'Full-Stack Developer',
    'Python Developer',
    'Software Development Enthusiast',
    'IIT KGP Hackathon #8 Rank',
  ],
  availability: 'Open to Internships & Entry-Level SDE Roles',
  location: 'Gujarat / Kharagpur, India',
  email: 'arvikbag.work@gmail.com',
  phone: '+91 8167059725',
  phoneHref: 'tel:+918167059725',
  github: 'https://github.com/arvikbag',
  linkedin: 'https://www.linkedin.com/in/arvikbag',
  resumeUrl: withBase('resume.pdf?v=2'),
  avatarUrl: withBase('profile.jpg'),
  cutoutAvatarUrl: withBase('profile-cutout.png'),
};

export const STATS = [
  { value: '01', label: 'SDE Intern', detail: 'Kanishk Services (ATS)' },
  { value: '03+', label: 'Projects Built', detail: 'Web, C++ & Trust Logic' },
  { value: '#8', label: 'IIT Kharagpur', detail: 'StratQuest National Rank' },
  { value: '4th', label: 'Year B.Tech', detail: 'CS & Business Systems' },
];

export const FOCUS_PILLARS = [
  {
    id: 'backend',
    label: 'Backend & Python',
    title: 'Clean Logic & Scalable Architecture',
    summary:
      'Building reliable backend workflows in Python and structured C++ systems with a strong emphasis on modularity, predictable state, and MySQL data modeling.',
    tags: ['Python', 'MySQL', 'ATS Workflows', 'Problem Solving'],
  },
  {
    id: 'algorithms',
    label: 'DSA & CS Core',
    title: 'Fundamentals First',
    summary:
      'Grounded in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks to write time- and memory-conscious code.',
    tags: ['DSA', 'C / C++', 'OOP', 'DBMS & Networks'],
  },
  {
    id: 'ui',
    label: 'Frontend Craft',
    title: 'Thoughtful User Experiences',
    summary:
      'Translating complex data and recommendation flows into responsive, fast, and intuitive interfaces using modern HTML, CSS, JavaScript, and React.',
    tags: ['HTML / CSS', 'JavaScript', 'Responsive UI', 'Interactive Flows'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    code: '01 // LANG',
    items: [
      { name: 'Python', note: 'Primary backend & scripting' },
      { name: 'C++', note: 'DSA & CLI systems' },
      { name: 'C', note: 'Low-level fundamentals' },
      { name: 'JavaScript', note: 'Interactive web logic' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: '02 // UI',
    items: [
      { name: 'HTML', note: 'Semantic structure' },
      { name: 'CSS', note: 'Responsive layouts' },
      { name: 'JavaScript', note: 'DOM & client flows' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    code: '03 // DATA',
    items: [{ name: 'MySQL', note: 'Relational schema & queries' }],
  },
  {
    id: 'tools',
    title: 'Softwares & Env',
    code: '04 // TOOLS',
    items: [
      { name: 'Git', note: 'Version control' },
      { name: 'GitHub', note: 'Collaboration & hosting' },
      { name: 'VS Code', note: 'Primary IDE' },
      { name: 'Linux', note: 'Shell & dev environment' },
      { name: 'Windows', note: 'Desktop environment' },
      { name: 'Google Workspace', note: 'Docs & team workflows' },
    ],
  },
  {
    id: 'core',
    title: 'Core CS & Soft Skills',
    code: '05 // CORE',
    items: [
      { name: 'DSA', note: 'Algorithms & complexity' },
      { name: 'OOP', note: 'Modular class design' },
      { name: 'DBMS', note: 'Normalization & ACID' },
      { name: 'OS', note: 'Processes & memory' },
      { name: 'Computer Networks', note: 'TCP/IP & HTTP' },
      { name: 'Communication', note: 'Team & technical clarity' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cinesage',
    number: '01',
    title: 'Personalized Movie Recommender Website',
    subtitle: 'CineSage — Preference-Driven Film Discovery',
    category: 'Web Application',
    year: '2025',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Developed a responsive movie recommendation website that suggests movies based on user preferences with improved UI/UX.',
    longDescription:
      'Designed and built an interactive film discovery experience where users filter by mood, genre, and pace to receive curated cinema picks without decision fatigue.',
    features: [
      'Responsive UI across desktop & mobile',
      'Interactive recommendation flow',
      'User-friendly experience with clean filtering',
    ],
    architectureNote:
      'Client-side preference matching engine paired with responsive card grid and low-friction discovery UX.',
    githubUrl: 'https://github.com/arvikbag/CINESAGE',
    accentLabel: 'Interactive Demo Inside',
  },
  {
    id: 'atm-cpp',
    number: '02',
    title: 'ATM Banking & Management System',
    subtitle: 'Command-Line Banking Engine in C++',
    category: 'Systems & OOP',
    year: '2024',
    tech: ['C++', 'OOP', 'CLI'],
    description:
      'Built a command-line ATM simulation system in a team of 3 with features like account balance tracking, deposits, withdrawals, and PIN verification.',
    longDescription:
      'Collaborative 3-member systems project modeling core retail banking operations through object-oriented C++ abstractions, strict input validation, and stateful transaction guards.',
    features: [
      'PIN verification & authentication gate',
      'Real-time account balance tracking',
      'Validated deposit & withdrawal system',
    ],
    architectureNote:
      'Encapsulated Account & Transaction modules with overdraft checks, PIN attempt limits, and deterministic CLI menus.',
    githubUrl: 'https://github.com/arvikbag',
    accentLabel: 'Try Live CLI Simulator',
  },
  {
    id: 'trustlens',
    number: '03',
    title: 'TrustLens — Review Trust & Risk Analysis',
    subtitle: 'Fake Review Detection & Trust Scoring Engine',
    category: 'Data & Risk Logic',
    year: '2026',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A review trust analysis system focused on detecting fake or risky reviews using data-driven logic and trust evaluation techniques.',
    longDescription:
      'Evaluates review authenticity by scoring linguistic signals, repetition anomalies, extreme sentiment spikes, and metadata patterns to surface a transparent trust score.',
    features: [
      'Fake review detection heuristics',
      'Multi-factor trust scoring engine',
      'Data-driven risk breakdown & analysis',
    ],
    architectureNote:
      'Rule-weighted trust evaluator producing interpretable risk flags and confidence scores in real time.',
    githubUrl: 'https://github.com/arvikbag/trustlens',
    liveUrl: 'https://trustlens-lemon.vercel.app',
    accentLabel: 'Test Scoring Engine',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2022 — 2026',
    degree: 'B.Tech in Computer Science and Business Systems',
    institution: 'U.V. Patel College of Engineering, Ganpat University',
    location: 'Gujarat, India',
    scoreLabel: 'CGPA',
    scoreValue: '6.78 / 10',
    current: true,
  },
  {
    period: '2022',
    degree: 'Class XII — Science (PCMB)',
    institution: 'Kharagpur Silver Jubilee High School',
    location: 'West Bengal, India (WBCHSE)',
    scoreLabel: 'Score',
    scoreValue: '85%',
  },
  {
    period: '2020',
    degree: 'Class X — Secondary Education',
    institution: 'Kharagpur Silver Jubilee High School',
    location: 'West Bengal, India (WBBSE)',
    scoreLabel: 'Score',
    scoreValue: '70%',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'July 2026 — October 2026',
    role: 'Full-Stack Developer Intern',
    company: 'Kanishk Services Private Limited',
    description:
      'Worked on Applicant Tracking System (ATS) development across candidate intake, tracking pipelines, and full-stack interface workflows.',
    tags: ['Full-Stack', 'ATS Development', 'Internship'],
    pipelineSteps: ['Candidate Intake', 'Resume Screening', 'Stage Tracking', 'Hiring Review'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'stratquest',
    title: 'StratQuest — IIT Kharagpur (8th Place)',
    tag: 'National Rank #8',
    year: '2025',
    description:
      'National-level hackathon at IIT Kharagpur achieving 8th Place overall in analytical and software problem-solving.',
  },
  {
    id: 'fedex',
    title: 'FedEx SMART Hackathon 2026',
    tag: 'National Hackathon',
    year: '2026',
    description:
      'National-level hackathon by FedEx focused on building smart, real-world logistics and software solutions.',
  },
  {
    id: 'encode',
    title: 'EnCode 2026: Code To Innovate',
    tag: 'Competitive Coding',
    year: '2026',
    description:
      'Competitive coding and innovation challenge showcasing algorithmic thinking and rapid product development.',
  },
  {
    id: 'equity',
    title: 'Equity Research Challenge 2025–26',
    tag: 'Finance & Analysis',
    year: '2025–26',
    description:
      'Finance and equity research competition demonstrating quantitative evaluation and business systems insight.',
  },
];
