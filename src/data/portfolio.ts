import type { NavItem, Skill, Project, Experience, SocialLink } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: 'Rimsha Naheed',
  title: 'Flutter & Full Stack Developer',
  tagline: 'I build clean, cross-platform mobile apps and scalable web applications.',
  bio: "Flutter developer with 1+ year of hands-on experience building cross-platform mobile apps using clean architecture, BLoC, and GetX. Currently expanding into full-stack web development at Abacus, where I'm building a production-grade flight booking platform with React, Java Spring Boot, and MySQL.",
  email: 'ramshanaheed7264@gmail.com',
  location: 'Rawalpindi, Pakistan',
  available: true,
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub',   url: 'https://github.com/ramshanaheed7464',          icon: 'github'   },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rimshanaheed',     icon: 'linkedin' },
];

export const SKILLS: Skill[] = [
  // Mobile
  { name: 'Flutter',              level: 85, category: 'mobile' },
  { name: 'Dart',                 level: 82, category: 'mobile' },
  { name: 'GetX',                 level: 80, category: 'mobile' },
  { name: 'BLoC',                 level: 74, category: 'mobile' },
  { name: 'Android Studio',       level: 75, category: 'mobile' },
  // Frontend
  { name: 'React',                level: 62, category: 'frontend' },
  { name: 'HTML / CSS',           level: 70, category: 'frontend' },
  // Backend
  { name: 'Java Spring Boot',     level: 58, category: 'backend' },
  { name: 'REST APIs',            level: 80, category: 'backend' },
  { name: 'MySQL',                level: 62, category: 'backend' },
  // Tools & Architecture
  { name: 'Clean Architecture',   level: 82, category: 'tools' },
  { name: 'MVVM / MVC',           level: 80, category: 'tools' },
  { name: 'SOLID Principles',     level: 78, category: 'tools' },
  { name: 'Git / GitHub',         level: 82, category: 'tools' },
  { name: 'VS Code',              level: 88, category: 'tools' },
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Flight Booking Platform',
    description:
      'Full-stack role-based flight booking web app. Searches and books real flights via the Duffel API, handles transactional email through Brevo, with a Java Spring Boot + MySQL backend deployed on Railway and a React frontend on Vercel.',
    tags: ['React', 'Java Spring Boot', 'MySQL', 'Duffel API', 'Brevo', 'Vercel', 'Railway'],
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'Flutter E-Commerce App',
    description:
      'Cross-platform mobile shopping app built with Flutter and GetX for state management. Features product listings, cart management, order tracking, and REST API integration with a clean MVVM architecture.',
    tags: ['Flutter', 'Dart', 'GetX', 'REST API', 'MVVM'],
    githubUrl: 'https://github.com/ramshanaheed7464',
    featured: true,
  },
  {
    id: 'proj-3',
    title: 'Flutter Task Manager',
    description:
      'A productivity mobile app using BLoC pattern and clean architecture. Supports local persistence, real-time state updates, and offline-first functionality with a structured layered codebase.',
    tags: ['Flutter', 'Dart', 'BLoC', 'Clean Architecture', 'SQLite'],
    githubUrl: 'https://github.com/ramshanaheed7464',
    featured: true,
  },
  {
    id: 'proj-4',
    title: 'Chat App — Firebase',
    description:
      'Real-time Flutter chat application using Firebase Firestore and Firebase Auth. Implements MVVM structure with stream-based UI updates and GetX for dependency injection.',
    tags: ['Flutter', 'Firebase', 'GetX', 'Firestore'],
    githubUrl: 'https://github.com/ramshanaheed7464',
    featured: false,
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer',
    company: 'Abacus',
    period: 'Feb 2026 – Present',
    description: [
      'Building a production-grade role-based flight booking web app as part of a cross-functional team.',
      'Developed the React frontend integrating the Duffel API for real-time flight search and booking.',
      'Contributed to the Java Spring Boot REST backend with MySQL, deployed on Railway.',
      'Set up transactional email flows via Brevo and handled Vercel deployment and CI configuration.',
    ],
    technologies: ['React', 'Java Spring Boot', 'MySQL', 'Duffel API', 'Brevo', 'Vercel', 'Railway'],
  },
  {
    id: 'exp-2',
    role: 'Flutter Developer',
    company: 'Remote (Undisclosed)',
    period: 'Feb 2025 – Present',
    description: [
      'Delivered cross-platform Flutter features for a client-facing mobile application.',
      'Implemented and maintained BLoC and GetX state management patterns across feature modules.',
      'Applied clean architecture (data / domain / presentation layers) ensuring testable, scalable code.',
      'Collaborated asynchronously with a remote team using Git, GitHub, and structured PR reviews.',
    ],
    technologies: ['Flutter', 'Dart', 'BLoC', 'GetX', 'REST API', 'Git'],
  },
  {
    id: 'exp-3',
    role: 'Professional Flutter Training',
    company: 'Systems Limited',
    period: 'Dec 2024 – Jan 2025 · 8 weeks',
    description: [
      'Completed an intensive 8-week professional training programme in Flutter app development.',
      'Gained experience working in a structured, enterprise-grade team environment.',
      'Practised industry workflows including sprint planning, code reviews, and technical documentation.',
      'Built training projects applying SOLID principles, MVVM, and clean architecture patterns.',
    ],
    technologies: ['Flutter', 'Dart', 'MVVM', 'Clean Architecture', 'SOLID'],
  },
  {
    id: 'exp-4',
    role: 'Junior Flutter Developer',
    company: 'Digital Code',
    period: 'Mar 2024 – Nov 2024 · 9 months',
    description: [
      'Developed and maintained cross-platform mobile features for client projects using Flutter.',
      'Integrated REST APIs and handled JSON serialisation across multiple production app modules.',
      'Worked with GetX for state management and navigation in a structured codebase.',
    ],
    technologies: ['Flutter', 'Dart', 'GetX', 'REST API', 'Android Studio'],
  },
];
