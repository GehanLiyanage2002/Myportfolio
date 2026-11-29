import React from 'react';
import type {
  NavLink,
  SocialLink,
  SocialLinkItem,
  SocialPlatform,
  Article,
  Education,
  ExperienceItem,
  DetailedProject,
  ContactInfo,
  SkillCategory,
  ProfileData,
  PortfolioData,
} from './types';

import mainImage from './images/main.png';
import cvFile from './images/Cv.pdf';
import aquinasLogo from './images/aquinas.png';
import sclLogo from './images/scl.png';
import uwuLogo from './images/uwu.jpg';
import at1 from './images/at1.png';
import at2 from './images/at2.png';
import at3 from './images/at3.png';
import project1 from './images/project1.png';
import pj1 from './images/pj1.png';
import img1 from './images/img1.jpg';
import img2 from './images/img2.jpg';
import img3 from './images/img3.jpg';
import img4 from './images/img4.jpg';
import img6 from './images/img6.jpg';
import img7 from './images/img7.jpg';

interface IconProps {
  className?: string;
}

export const GithubIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const LinkedinIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.675 0h-21.35C.59 0 0 .59 0 1.325v21.351C0 23.41.59 24 1.325 24H12.82V14.706h-3.34V11.01h3.34V8.41c0-3.309 1.984-5.158 5.022-5.158 1.42 0 2.934.264 2.934.264v3.106h-1.583c-1.636 0-2.144.996-2.144 2.068v2.453h3.59l-.587 3.696h-3.003V24h5.633c.734 0 1.325-.59 1.325-1.325V1.325C24 .59 23.409 0 22.675 0z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" />
  </svg>
);

export const YoutubeIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const MediumIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
  </svg>
);

export const BriefcaseIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ className = 'h-4 w-4 ml-1.5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export const getSocialIcon = (platform: SocialPlatform | string, className = 'h-5 w-5') => {
  switch (platform) {
    case 'LinkedIn':
      return <LinkedinIcon className={className} />;
    case 'GitHub':
      return <GithubIcon className={className} />;
    case 'Medium':
      return <MediumIcon className={className} />;
    case 'YouTube':
      return <YoutubeIcon className={className} />;
    case 'Facebook':
      return <FacebookIcon className={className} />;
    case 'Instagram':
      return <InstagramIcon className={className} />;
    case 'Email':
      return <MailIcon className={className} />;
    default:
      return <ExternalLinkIcon className={className} />;
  }
};

// Navigation Links
export const NAV_LINKS: NavLink[] = [
  { name: 'About', label: 'About' },
  { name: 'Projects', label: 'Projects' },
  { name: 'Skills', label: 'Skills' },
  { name: 'Articles', label: 'Articles' },
  { name: 'Contact', label: 'Contact' },
];

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Gehan Liyanage',
  fullName: 'Gehan Chamikara Liyanage',
  headerSubtitle: 'DevOps & Cloud',
  heroSubtitle: 'DevOps & Cloud Enthusiast · CS Undergraduate',
  bio: 'I’m Gehan Chamikara Liyanage, a Computer Science undergraduate at Uva Wellassa University of Sri Lanka pursuing a B.Sc. (Hons) in Industrial Information Technology. I focus on DevOps practices, Kubernetes container orchestration, Linux administration, and cloud automation on Microsoft Azure. Alongside my studies, I serve as Webmaster of the Microsoft Student Club, participate in the Microsoft Learn Student Ambassador program, and write technical guides on Medium.',
  avatar: mainImage,
  cvUrl: cvFile,
  email: 'gahenliyanage@gmail.com',
  location: 'Sri Lanka (GMT+5:30)',
  coreStack: [
    'Docker',
    'Kubernetes (AKS)',
    'Microsoft Azure',
    'GitHub Actions',
    'Jenkins',
    'Ubuntu Linux',
    'Nginx',
    'Bash',
    'Python (Flask)',
    'React & TypeScript',
    'MySQL',
    'Git',
  ],
};

export const DEFAULT_SOCIAL_ITEMS: SocialLinkItem[] = [
  { id: 'linkedin', name: 'LinkedIn', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/gehan-liyanage', handle: 'in/gehan-liyanage' },
  { id: 'github', name: 'GitHub', platform: 'GitHub', url: 'https://github.com/GehanLiyanage2002', handle: 'GehanLiyanage2002' },
  { id: 'medium', name: 'Medium', platform: 'Medium', url: 'https://medium.com/@gehanliyanage', handle: '@gehanliyanage' },
  { id: 'youtube', name: 'YouTube', platform: 'YouTube', url: 'https://www.youtube.com/@CloudGen0815', handle: '@CloudGen0815' },
  { id: 'facebook', name: 'Facebook', platform: 'Facebook', url: 'https://www.facebook.com/luwisnickman', handle: 'luwisnickman' },
  { id: 'instagram', name: 'Instagram', platform: 'Instagram', url: 'https://www.instagram.com/gehan_liyanage', handle: '@gehan_liyanage' },
];

// Social Links (legacy export compatibility)
export const SOCIAL_LINKS: SocialLink[] = DEFAULT_SOCIAL_ITEMS.map((item) => ({
  name: item.name,
  icon: getSocialIcon(item.platform),
  url: item.url,
  handle: item.handle,
}));

export const CONTACT_PAGE_LINKS: SocialLink[] = [
  { name: 'Email', icon: <MailIcon />, url: 'mailto:gahenliyanage@gmail.com', handle: 'gahenliyanage@gmail.com' },
  ...SOCIAL_LINKS.slice(0, 5),
];

// Gallery Images
export const GALLERY_IMAGES: string[] = [
  img7,
  img1,
  img2,
  img3,
  img4,
  img6,
];

// Published Articles Data
export const ARTICLES_DATA: Article[] = [
  {
    id: 'k8s-control-plane',
    image: at1,
    title: 'Understanding Kubernetes Control Plane: A Clear Guide for Beginners',
    description:
      'A clear, beginner-friendly walkthrough of the Kubernetes Control Plane—covering kube-apiserver, etcd, kube-scheduler, and kube-controller-manager—and how they coordinate cluster operations.',
    url: 'https://medium.com/@gehanliyanage/understanding-kubernetes-control-plane-a-clear-guide-for-beginners-457b535ed1ed',
    tags: ['Kubernetes', 'Docker', 'Cloud Computing'],
    date: 'Oct 26, 2025',
    readTime: '5 min read',
  },
  {
    id: 'exploring-microsoft',
    image: at2,
    title: 'Exploring Microsoft: Empowering People and Organizations with Technology',
    description:
      'A closer look at how Microsoft supports developers and enterprises worldwide through Azure cloud services, developer tooling, and digital transformation initiatives.',
    url: 'https://medium.com/@gehanliyanage/exploring-microsoft-empowering-people-and-organizations-with-technology-16aedd64799f',
    tags: ['Microsoft Azure', 'Cloud Services', 'Technology'],
    date: 'Oct 18, 2024',
    readTime: '4 min read',
  },
  {
    id: 'sql-backup-ubuntu',
    image: at3,
    title: 'Backup and Restore the SQL Database (Using Ubuntu)',
    description:
      'A practical guide to backing up and restoring SQL databases on Ubuntu Linux, ensuring data reliability, clean scheduling, and straightforward recovery workflows.',
    url: 'https://medium.com/@gehanliyanage/backup-and-restore-the-sql-database-using-ubuntu-8d5aef32db71',
    tags: ['MySQL', 'Ubuntu Linux', 'Database Administration'],
    date: 'Jul 24, 2024',
    readTime: '6 min read',
  },
];

// Education Data
export const EDUCATION_DATA: Education[] = [
  {
    id: 'edu-uwu',
    logoUrl: uwuLogo,
    icon: <img src={uwuLogo} alt="Uva Wellassa University logo" className="h-8 w-8 object-contain rounded" />,
    institution: 'Uva Wellassa University of Sri Lanka',
    degree: 'B.Sc. (Hons) in Industrial Information Technology',
    period: '2023 – Present',
    details: [
      'Coursework in software engineering, cloud infrastructure, networking, and database systems.',
    ],
  },
  {
    id: 'edu-aquinas',
    logoUrl: aquinasLogo,
    icon: <img src={aquinasLogo} alt="Aquinas College logo" className="h-8 w-8 object-contain rounded" />,
    institution: 'Aquinas College of Higher Education',
    degree: 'Diploma in English Language & Literature',
    period: '2018 – 2023',
    details: [
      'Focused on professional communication, technical writing, and presentation.',
    ],
  },
  {
    id: 'edu-nalanda',
    logoUrl: sclLogo,
    icon: <img src={sclLogo} alt="Nalanda College logo" className="h-8 w-8 object-contain rounded" />,
    institution: 'Nalanda College, Colombo',
    degree: 'G.C.E. Advanced Level — Technology Stream',
    period: '2018 – 2022',
    details: [
      'Information & Communication Technology, Engineering Technology, and Science for Technology.',
    ],
  },
];

// Leadership & Community Experience
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-msc',
    role: 'Webmaster',
    organization: 'Microsoft Student Club — Uva Wellassa University',
    period: '2024 – Present',
    description:
      'Managing web initiatives, supporting cloud and Azure workshops, and collaborating on technical events for the university developer community.',
  },
  {
    id: 'exp-msa',
    role: 'Student Ambassador',
    organization: 'Microsoft Learn Student Ambassador (MSA)',
    period: '2024 – Present',
    description:
      'Sharing cloud computing knowledge with peers, facilitating hands-on technical sessions, and participating in student developer programs.',
  },
  {
    id: 'exp-writer',
    role: 'Technical Writer',
    organization: 'Medium (@gehanliyanage)',
    period: '2024 – Present',
    description:
      'Writing accessible guides on Kubernetes concepts, Linux database administration, and cloud platforms.',
  },
];

// Projects Data
export const DETAILED_PROJECTS_DATA: DetailedProject[] = [
  {
    id: 'taskflow-devops',
    image: pj1,
    imageFit: 'cover',
    title: 'TaskFlow — Todo Application with Full DevOps Pipeline',
    category: 'DevOps & Full-Stack',
    description:
      'A full-stack task management web application built with React and Flask, containerized with Docker, automated through GitHub Actions CI/CD, and deployed on Azure Kubernetes Service (AKS).',
    highlights: [
      'Containerized React frontend and Flask REST backend using multi-stage Dockerfiles.',
      'Configured GitHub Actions pipelines for automated builds and container image publishing.',
      'Deployed workloads on Azure Kubernetes Service (AKS) with Nginx reverse proxy routing.',
    ],
    tags: ['React', 'Flask', 'Docker', 'Kubernetes (AKS)', 'GitHub Actions', 'Nginx'],
    githubUrl: 'https://github.com/GehanLiyanage2002/TodoApp',
  },
  {
    id: 'azure-cicd-pipeline',
    image: project1,
    imageFit: 'contain',
    title: 'Cloud CI/CD & Container Delivery Workflow on Azure',
    category: 'Cloud & CI/CD',
    description:
      'Automated continuous integration and deployment workflow connecting GitHub source repositories with Jenkins build automation, Azure Container Registry (ACR), and Azure App Services.',
    highlights: [
      'Automated build triggers from GitHub commits through Jenkins pipeline stages.',
      'Versioned container image storage and distribution via Azure Container Registry.',
      'Streamlined deployment targets across Azure Container Apps and Azure App Service.',
    ],
    tags: ['Azure', 'Jenkins', 'Azure Container Registry', 'Azure Container Apps', 'GitHub'],
    githubUrl: 'https://github.com/GehanLiyanage2002/TodoApp',
  },
  {
    id: 'ubuntu-sql-backup',
    image: at3,
    imageFit: 'cover',
    title: 'Ubuntu SQL Database Backup & Recovery Workflow',
    category: 'Linux & Automation',
    description:
      'Practical Linux administration scripts and operational procedures for scheduled MySQL database backups, archive compression, and reliable restoration on Ubuntu servers.',
    highlights: [
      'Automated mysqldump execution and archive handling on Ubuntu Linux.',
      'Scheduled recurring backup jobs and structured restoration verification steps.',
      'Documented the end-to-end process as a step-by-step engineering guide.',
    ],
    tags: ['Ubuntu Linux', 'MySQL', 'Bash', 'Cron', 'Database Administration'],
    githubUrl: 'https://github.com/GehanLiyanage2002',
  },
];

// Categorized Skills Data
export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    id: 'cat-cloud',
    title: 'Cloud & Infrastructure',
    summary: 'Deploying and managing cloud resources and Linux server environments.',
    icon: 'Cloud',
    skills: [
      { name: 'Microsoft Azure', description: 'AKS, Container Registry, App Services, Virtual Machines, Resource Groups' },
      { name: 'Linux (Ubuntu Server)', description: 'System administration, SSH, permissions, process and service management' },
      { name: 'Cloud Networking', description: 'Load balancing, reverse proxying, DNS, and virtual network fundamentals' },
      { name: 'AWS Fundamentals', description: 'Core compute and storage concepts (EC2, S3, IAM)' },
    ],
  },
  {
    id: 'cat-devops',
    title: 'DevOps & Containers',
    summary: 'Containerizing applications and automating build, test, and deployment pipelines.',
    icon: 'Terminal',
    skills: [
      { name: 'Docker & Docker Compose', description: 'Multi-stage builds, container networking, volume management' },
      { name: 'Kubernetes (K8s)', description: 'Pods, Deployments, Services, ConfigMaps, and Control Plane architecture' },
      { name: 'CI/CD (GitHub Actions & Jenkins)', description: 'Automated build pipelines, image publishing, and deployment workflows' },
      { name: 'Nginx & Bash Scripting', description: 'Reverse proxy configuration, cron jobs, and server automation scripts' },
    ],
  },
  {
    id: 'cat-dev',
    title: 'Software & Web Development',
    summary: 'Building clean web interfaces and lightweight backend services.',
    icon: 'Code',
    skills: [
      { name: 'Python & Flask', description: 'REST APIs, backend routing, and automation scripting' },
      { name: 'React & TypeScript', description: 'Component-driven frontend interfaces with type-safe state management' },
      { name: 'JavaScript (ES6+)', description: 'Asynchronous web programming and DOM interactivity' },
      { name: 'Tailwind CSS, HTML5 & CSS3', description: 'Responsive layouts, clean typography, and accessible styling' },
    ],
  },
  {
    id: 'cat-db',
    title: 'Databases & Developer Tooling',
    summary: 'Managing relational data, version control, and daily engineering workflows.',
    icon: 'Database',
    skills: [
      { name: 'MySQL', description: 'Schema design, SQL queries, and backup/restore administration' },
      { name: 'Git & GitHub', description: 'Branching workflows, pull requests, and repository collaboration' },
      { name: 'Postman', description: 'REST API endpoint testing and request inspection' },
      { name: 'VS Code & CLI Tools', description: 'Remote SSH, Docker extensions, and terminal-based workflows' },
    ],
  },
];

// Default complete portfolio data bundle (serializable to localStorage)
export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: DEFAULT_PROFILE,
  socials: DEFAULT_SOCIAL_ITEMS,
  gallery: GALLERY_IMAGES,
  education: EDUCATION_DATA.map(({ icon: _icon, ...rest }) => rest),
  experience: EXPERIENCE_DATA,
  projects: DETAILED_PROJECTS_DATA,
  skills: SKILLS_CATEGORIES,
  articles: ARTICLES_DATA,
};

// Contact Info
export const CONTACT_INFO: ContactInfo[] = [
  { icon: <MailIcon />, label: 'Email', value: 'gahenliyanage@gmail.com', href: 'mailto:gahenliyanage@gmail.com' },
];
