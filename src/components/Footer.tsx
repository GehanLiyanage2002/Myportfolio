import React from 'react';
import { NAV_LINKS, getSocialIcon } from '../constants';
import { usePortfolio } from '../context/PortfolioContext';
import type { NavLink, SectionType } from '../types';
import { Lock } from 'lucide-react';

interface FooterProps {
  activeSection?: SectionType;
  setActiveSection: (section: SectionType) => void;
}

export const Footer: React.FC<FooterProps> = ({ activeSection, setActiveSection }) => {
  const { data, isAuthenticated } = usePortfolio();

  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/30 mt-16">
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright + Discreet Hidden Admin Button */}
        <div className="flex items-center gap-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {data.profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => setActiveSection(activeSection === 'Admin' ? 'About' : 'Admin')}
            className={`p-1 rounded transition-opacity ${
              isAuthenticated || activeSection === 'Admin'
                ? 'opacity-80 text-sky-600 dark:text-sky-400 hover:opacity-100'
                : 'opacity-20 hover:opacity-100 text-slate-400 dark:text-slate-600 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
            aria-label="Admin Panel"
            title={activeSection === 'Admin' ? 'Hide Admin Panel' : 'Admin Panel'}
          >
            <Lock className="w-3 h-3" />
          </button>
        </div>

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
          {data.socials.slice(0, 4).map((s) => (
            <a
              key={s.id || s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              aria-label={s.name}
            >
              {getSocialIcon(s.platform, 'h-4 w-4')}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
