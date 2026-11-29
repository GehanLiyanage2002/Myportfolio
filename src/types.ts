import type { ReactElement } from 'react';

export type SectionType = 'About' | 'Projects' | 'Skills' | 'Articles' | 'Contact';

export interface NavLink {
  name: SectionType;
  label: string;
}

export interface SocialLink {
  name: string;
  icon: ReactElement<{ className?: string }>;
  url: string;
  handle?: string;
}

export interface Article {
  image: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
  readTime: string;
}

export interface DetailedProject {
  id: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  summary: string;
  icon: string;
  skills: SkillItem[];
}

export interface ContactInfo {
  icon: ReactElement<{ className?: string }>;
  label: string;
  value: string;
  href: string;
}

export interface Education {
  icon: ReactElement<{ className?: string }>;
  institution: string;
  degree: string;
  period: string;
  details?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}
