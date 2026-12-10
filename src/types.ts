import type { ReactElement } from 'react';

export type SectionType = 'About' | 'Projects' | 'Skills' | 'Articles' | 'Contact' | 'Admin';

export interface NavLink {
  name: Exclude<SectionType, 'Admin'>;
  label: string;
}

export type SocialPlatform = 'LinkedIn' | 'GitHub' | 'Medium' | 'YouTube' | 'Facebook' | 'Instagram' | 'Email' | 'Other';

export interface SocialLinkItem {
  id: string;
  name: string;
  platform: SocialPlatform;
  url: string;
  handle?: string;
}

export interface SocialLink {
  name: string;
  icon: ReactElement<{ className?: string }>;
  url: string;
  handle?: string;
}

export interface ProfileData {
  name: string;
  fullName: string;
  headerSubtitle: string;
  heroSubtitle: string;
  bio: string;
  avatar: string;
  cvUrl: string;
  email: string;
  location: string;
  coreStack: string[];
}

export interface Article {
  id?: string;
  image: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
  readTime: string;
}

export type ProjectVisualMode = 'architecture' | 'terminal' | 'preview';

export interface ProjectArchitectureNode {
  label: string;
  sublabel?: string;
  role?: 'source' | 'ci' | 'container' | 'cloud' | 'runtime' | 'database' | 'automation';
}

export interface ProjectTerminalSnippet {
  title: string;
  command: string;
  output: string[];
  badge?: string;
}

export interface DetailedProject {
  id: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  visualMode?: ProjectVisualMode;
  architectureNodes?: ProjectArchitectureNode[];
  terminalSnippet?: ProjectTerminalSnippet;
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
  projectIds?: string[];
  matchKeywords?: string[];
}

export interface SkillCategory {
  id?: string;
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
  id?: string;
  icon?: ReactElement<{ className?: string }>;
  logoUrl?: string;
  institution: string;
  degree: string;
  period: string;
  startDate?: string;
  endDate?: string;
  details?: string[];
}

export interface ExperienceItem {
  id?: string;
  role: string;
  organization: string;
  period: string;
  startDate?: string;
  endDate?: string;
  description: string;
}

export interface PortfolioData {
  profile: ProfileData;
  socials: SocialLinkItem[];
  gallery: string[];
  education: Education[];
  experience: ExperienceItem[];
  projects: DetailedProject[];
  skills: SkillCategory[];
  articles: Article[];
}
