import React from 'react';
import { NAV_LINKS, SOCIAL_LINKS } from '../constants';
import type { NavLink, SectionType } from '../types';

interface FooterProps {
  setActiveSection: (section: SectionType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveSection }) => {
  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/30 mt-16">
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Gehan Liyanage. All rights reserved.
        </p>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
          {NAV_LINKS.map((link: NavLink) => (
            <button
              key={link.name}
              type="button"
              onClick={() => setActiveSection(link.name)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
          {SOCIAL_LINKS.slice(0, 4).map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              aria-label={s.name}
            >
              {React.cloneElement(s.icon, { className: 'h-4 w-4' })}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
