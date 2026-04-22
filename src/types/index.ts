export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number; // 0–100
  category: SkillCategory;
}

export type SkillCategory = 'mobile' | 'frontend' | 'backend' | 'tools';

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
