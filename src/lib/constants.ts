export interface Skill {
  name: string;
  category: 'language' | 'tool' | 'cloud' | 'concept';
  level: number;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  gradient: string;
  challenges: string[];
  learnings: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
  color: string;
}

// ── Brand Identity ──
export const personalInfo = {
  name: 'Divyanshu Upadhyay',
  firstName: 'Divyanshu',
  lastName: 'Upadhyay',
  tagline: 'Transforming ideas into intelligent software systems.',
  roles: ['Software Engineer', 'Cloud Enthusiast', 'AI Builder', 'Problem Solver'],
  degree: 'B.Tech CSE · 2024–2028',
  cgpa: 8.58,
  bio: 'I engineer intelligent software systems at the intersection of algorithms, cloud infrastructure, and artificial intelligence. My work spans from building AI-powered code analyzers to designing scalable cloud-native applications — always with a focus on clean architecture and performance.',
  github: 'https://github.com/divyanshu238',
  githubUsername: 'divyanshu238',
  linkedin: 'https://linkedin.com/in/divyanshuupadhyay238',
  codolio: 'https://codolio.com/profile/divyanshuupadhyay',
  email: 'divyanshu238@gmail.com',
};

export const skills: Skill[] = [
  { name: 'Java', category: 'language', level: 92 },
  { name: 'C++', category: 'language', level: 85 },
  { name: 'TypeScript', category: 'language', level: 78 },
  { name: 'DSA', category: 'concept', level: 88 },
  { name: 'DBMS', category: 'concept', level: 82 },
  { name: 'MySQL', category: 'tool', level: 80 },
  { name: 'AWS', category: 'cloud', level: 78 },
  { name: 'Cloud Computing', category: 'cloud', level: 76 },
  { name: 'OOP', category: 'concept', level: 90 },
  { name: 'Multithreading', category: 'concept', level: 75 },
  { name: 'System Design', category: 'concept', level: 72 },
  { name: 'Git & GitHub', category: 'tool', level: 87 },
];

export const projects: Project[] = [
  {
    title: 'CodeFixer AI',
    tagline: 'Intelligent Code Analysis Engine',
    description:
      'A production-grade Java code analysis tool that performs static analysis to detect bugs, code smells, and optimization opportunities. Features a responsive Swing UI with real-time analysis feedback, multithreaded processing for large codebases, and persistent storage via JDBC/MySQL.',
    tech: ['Java', 'Swing UI', 'Multithreading', 'JDBC', 'MySQL', 'Static Analysis', 'Rules Engine'],
    github: 'https://github.com/divyanshu238/CodeFixerAI',
    gradient: 'from-blue-500 via-cyan-400 to-teal-400',
    challenges: [
      'Designing an extensible rules engine for code pattern detection',
      'Implementing concurrent file processing with thread-safe analysis',
      'Building responsive UI that updates in real-time during analysis',
    ],
    learnings: [
      'Deep understanding of static code analysis patterns',
      'Multithreaded architecture design in Java',
      'Database design for storing analysis history and metrics',
    ],
  },
  {
    title: 'MoodTunes',
    tagline: 'AI-Powered Music Recommender',
    description:
      'A Java-based music recommender that suggests songs based on mood analysis, integrating YouTube and Last.fm APIs. Features emotional history tracking, playlist generation, and intelligent mood-to-music mapping algorithms.',
    tech: ['Java', 'YouTube API', 'Last.fm API', 'Mood Analysis', 'Playlist Engine'],
    github: 'https://github.com/divyanshu238/MoodTunesver2',
    gradient: 'from-purple-500 via-pink-500 to-rose-400',
    challenges: [
      'Building accurate mood classification algorithms',
      'Integrating multiple music APIs with unified interface',
      'Designing emotional history tracking and analytics',
    ],
    learnings: [
      'API integration patterns and rate limiting strategies',
      'Algorithm design for recommendation systems',
      'User experience design for emotional interfaces',
    ],
  },
  {
    title: 'Canteen Connect',
    tagline: 'Full-Stack Food Ordering Platform',
    description:
      'A scalable food ordering web application with role-based access control, real-time order management, partner dashboards, and admin controls. Deployed on Vercel with production-grade authentication and security.',
    tech: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    github: 'https://github.com/divyanshu238/canteen-app',
    live: 'https://canteen-app-seven.vercel.app',
    gradient: 'from-amber-500 via-orange-500 to-red-400',
    challenges: [
      'Implementing role-based access control across student, partner, and admin flows',
      'Building real-time order tracking and notification system',
      'Designing scalable database schema for multi-canteen operations',
    ],
    learnings: [
      'Full-stack architecture with production deployment',
      'Authentication and authorization patterns',
      'Database modeling for complex business logic',
    ],
  },
];

export const certifications: Certification[] = [
  { title: 'AWS Cloud Foundations', issuer: 'Amazon Web Services', icon: 'aws', color: '#FF9900' },
  { title: 'AWS Cloud Architecting', issuer: 'Amazon Web Services', icon: 'aws', color: '#FF9900' },
  { title: 'AWS Machine Learning Foundations', issuer: 'Amazon Web Services', icon: 'aws', color: '#FF9900' },
  { title: 'Java Full Stack Development', issuer: 'Professional Certification', icon: 'java', color: '#007396' },
  { title: 'Android Development', issuer: 'Professional Certification', icon: 'android', color: '#3DDC84' },
  { title: 'IBM Software Engineering', issuer: 'IBM', icon: 'ibm', color: '#0F62FE' },
];

export const education = [
  {
    institution: 'University',
    degree: 'B.Tech in Computer Science Engineering',
    period: '2024 – 2028',
    cgpa: '8.58',
    description:
      'Pursuing Computer Science Engineering with focus on software development, cloud computing, and artificial intelligence. Building production-grade systems and contributing to open source.',
  },
];

export const dsaTopics = [
  { name: 'Arrays & Strings', icon: '⟦⟧', problems: 120, color: '#3b82f6' },
  { name: 'Linked Lists', icon: '→', problems: 45, color: '#06b6d4' },
  { name: 'Trees & Graphs', icon: '⊿', problems: 80, color: '#8b5cf6' },
  { name: 'Dynamic Programming', icon: '⊞', problems: 65, color: '#ec4899' },
  { name: 'Sorting & Searching', icon: '⇅', problems: 55, color: '#14b8a6' },
  { name: 'Stack & Queue', icon: '⊡', problems: 35, color: '#f59e0b' },
  { name: 'Hashing', icon: '#', problems: 40, color: '#ef4444' },
  { name: 'Recursion', icon: '∞', problems: 30, color: '#a855f7' },
];

export const complexityData = [
  { notation: 'O(1)', name: 'Constant', color: '#22c55e', example: 'Hash Table Lookup', description: 'Executes in the same time regardless of input size.' },
  { notation: 'O(log n)', name: 'Logarithmic', color: '#3b82f6', example: 'Binary Search', description: 'Halves the search space with each step.' },
  { notation: 'O(n)', name: 'Linear', color: '#eab308', example: 'Linear Search', description: 'Time grows proportionally with input size.' },
  { notation: 'O(n log n)', name: 'Linearithmic', color: '#f97316', example: 'Merge Sort', description: 'Optimal comparison-based sorting.' },
  { notation: 'O(n²)', name: 'Quadratic', color: '#ef4444', example: 'Bubble Sort', description: 'Nested iteration over the input.' },
];

export const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'DSA', href: '#dsa' },
  { label: 'Projects', href: '#projects' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
