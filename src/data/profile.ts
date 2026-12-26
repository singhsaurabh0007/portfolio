export const SITE_META = {
  name: 'Saurabh Singh',
  initials: 'SS',
  title: 'Saurabh Singh — Software Engineer | Backend Developer',
  roleLine: 'Software Engineer | Backend Developer | CSE Student',
  headline: "Hi, I'm Saurabh Singh.",
  subHeadline: 'Building software. Solving problems. Exploring what’s next.',
  intro:
    'Computer Science Engineering student focused on backend development, problem-solving, and building real-world software applications.',
  location: 'Chitkara University, Himachal Pradesh',
  graduation: '2027',
  cgpa: '8.83 / 10',
  statusLabel: 'Open to Opportunities',
  statusDetail: 'Actively seeking Software Engineer, SDE-1, Backend & entry-level roles (2027)',
  email: 'saurabh1466.be23@chitkarauniversity.edu.in',
  resumeUrl:
    'https://drive.google.com/file/d/1oCl8PnSW3Whz0vtek4eo4DmikKhrQnJ8/view?usp=sharing',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1oCl8PnSW3Whz0vtek4eo4DmikKhrQnJ8',
  social: {
    github: 'https://github.com/singhsaurabh0007',
    linkedin: 'https://www.linkedin.com/in/singhsaurabh0007/',
    leetcode: 'https://leetcode.com/u/coding_singh/',
    gfg: 'https://www.geeksforgeeks.org/profile/codingsingh?tab=activity',
  },
  githubUsername: 'singhsaurabh0007',
  leetcodeUsername: 'coding_singh',
  gfgUsername: 'codingsingh',
};

export const ABOUT_PARAGRAPHS = [
  'I am a final-year B.E. Computer Science Engineering student at Chitkara University, Himachal Pradesh (2023–2027), maintaining a CGPA of 8.83/10. I enjoy taking a messy real-world requirement, breaking it down into clean data structures and API contracts, and turning it into dependable software.',
  'My core foundation sits in C++, Data Structures and Algorithms, Object-Oriented Programming, DBMS, and backend engineering with Node.js, Express, MongoDB, and Spring Boot. Whether it is bridging a persistent C++ routing engine with a Node.js API over JSON-RPC or designing an LLM-backed career analyzer with fallback models, I like understanding how the layers actually fit together.',
  'Alongside backend engineering and competitive problem solving, I am actively exploring Generative AI, Python for AI, and microservices architecture—focused on practical, maintainable applications rather than hype.',
];

export const ABOUT_FACTS = [
  { label: 'Degree', value: 'B.E. Computer Science', sub: 'Chitkara University, HP' },
  { label: 'Academic Standing', value: '8.83 / 10 CGPA', sub: 'Graduating Class of 2027' },
  { label: 'Primary Focus', value: 'Backend & Systems', sub: 'C++, Node.js, SQL, Java' },
  { label: 'Competition Highlight', value: 'CodeWars 3.0 Winner', sub: 'Coding Ninjas · Chitkara' },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems, backend & scripting',
    icon: 'Code2',
    items: ['C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational engineering theory',
    icon: 'Cpu',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'SQL',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, persistence & services',
    icon: 'Server',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Mongoose', 'MongoDB'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interactive web interfaces',
    icon: 'Layout',
    items: ['React.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Tech',
    subtitle: 'Applied exploration',
    icon: 'Sparkles',
    items: [
      'Generative AI fundamentals',
      'AI API integration',
      'Prompt engineering fundamentals',
      'Python for AI',
      'NumPy',
      'Pandas',
      'LLM fundamentals',
    ],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Tools',
    subtitle: 'Deployment & workflow',
    icon: 'Cloud',
    items: ['AWS EC2', 'AWS S3', 'Git', 'GitHub', 'VS Code'],
  },
];

/**
 * Verified coding platform statistics snapshot.
 * Update these values periodically whenever live CORS-free APIs are unavailable.
 * Snapshot verified on: 2026-12-26 directly from public profile endpoints.
 */
export const VERIFIED_CODING_STATS = {
  lastVerified: 'Dec 26, 2026',
  leetcode: {
    username: 'coding_singh',
    profileUrl: 'https://leetcode.com/u/coding_singh/',
    totalSolved: 238,
    easy: 96,
    medium: 122,
    hard: 20,
    acceptedSubmissions: 303,
    globalRanking: 726894,
    activeDays: 62,
    currentStreak: 5,
    contestRating: null as number | null,
    badges: ['50 Days Badge 2026', '50 Days Badge 2025'],
  },
  gfg: {
    username: 'codingsingh',
    profileUrl: 'https://www.geeksforgeeks.org/profile/codingsingh?tab=activity',
    totalSolved: 153,
    codingScore: 432,
    instituteRank: 261,
    longestPotdStreak: 3,
    institute: 'Chitkara University, Solan',
  },
  githubFallback: {
    username: 'singhsaurabh0007',
    publicRepos: 6,
    contributionsLastYear: 15,
    languages: [
      { name: 'JavaScript', bytes: 277808, color: '#F59E0B' },
      { name: 'HTML', bytes: 284391, color: '#F97316' },
      { name: 'CSS', bytes: 89897, color: '#6366F1' },
      { name: 'C++', bytes: 62854, color: '#3B82F6' },
      { name: 'Jupyter Notebook', bytes: 38692, color: '#EC4899' },
      { name: 'PowerShell', bytes: 8409, color: '#14B8A6' },
      { name: 'Java', bytes: 3822, color: '#EF4444' },
      { name: 'Python', bytes: 3527, color: '#10B981' },
    ],
  },
};

export const EDUCATION = [
  {
    degree: 'B.E. Computer Science Engineering',
    institution: 'Chitkara University, Himachal Pradesh',
    period: '2023 – 2027',
    metric: 'CGPA: 8.83 / 10',
    details:
      'Focused on Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, backend engineering, and practical full-stack systems.',
    current: true,
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'L.N.D College, Motihari, Bihar',
    period: '2023',
    metric: 'Completed',
    details: 'Higher secondary education with a strong foundation in mathematics and science.',
    current: false,
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'Lal Niketan High School, Bihar',
    period: '2021',
    metric: 'Completed',
    details: 'Secondary schooling establishing analytical thinking and academic discipline.',
    current: false,
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Winner — CodeWars 3.0',
    organizer: 'Coding Ninjas · Chitkara University',
    category: 'Competitive Programming',
    summary:
      'Secured first place in CodeWars 3.0, a competitive programming contest organized by Coding Ninjas at Chitkara University, solving algorithmic problems under time pressure.',
    highlights: [
      'Algorithmic problem solving under strict contest timing',
      'Organized by Coding Ninjas campus chapter at Chitkara University',
      'Validated core C++ / DSA fluency against peer cohorts',
    ],
  },
];

export const CURRENTLY_LEARNING = [
  {
    title: 'Generative AI Engineering',
    note: 'Building reliable LLM workflows, structured outputs, and resilient fallback pipelines.',
    tag: 'AI Engineering',
  },
  {
    title: 'Python for AI Development',
    note: 'Strengthening data handling and scripting fluency for AI/ML backends.',
    tag: 'Language',
  },
  {
    title: 'NumPy & Pandas',
    note: 'Vectorized numerical computing, tabular transformations, and dataset exploration.',
    tag: 'Data Stack',
  },
  {
    title: 'LLMs & Prompt Engineering',
    note: 'Token economics, grounding strategies, evaluation mindset, and deterministic JSON prompts.',
    tag: 'Applied AI',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    note: 'Core concepts behind search, classical ML pipelines, and modern transformer systems.',
    tag: 'Foundations',
  },
  {
    title: 'Microservices Architecture',
    note: 'Service boundaries, async event patterns, API contracts, and fault isolation.',
    tag: 'System Design',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'coding', label: 'Coding' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
