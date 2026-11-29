import React, { useState } from 'react';
import { NAV_LINKS, MoonIcon, SunIcon } from '../constants';
import { usePortfolio } from '../context/PortfolioContext';
import type { NavLink, SectionType } from '../types';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: SectionType;
  setActiveSection: (section: SectionType) => void;
  theme: string;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  theme,
  toggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data } = usePortfolio();

  const handleNavClick = (sectionName: SectionType) => {
    setActiveSection(sectionName);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#f8fafc]/90 dark:bg-[#0b0f17]/90 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('About')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <img
            src={data.profile.avatar}
            alt={data.profile.name}
            className="rounded-full w-9 h-9 object-cover border border-slate-300 dark:border-slate-700"
          />
          <div>
            <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors block leading-tight">
              {data.profile.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {data.profile.headerSubtitle}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-full border border-slate-200/90 dark:border-slate-800 shadow-2xs"
        >
          {NAV_LINKS.map((link: NavLink) => {
            const isActive = activeSection === link.name;
            return (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavClick(link.name)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Actions: Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/90 dark:border-slate-800 transition-colors"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <MoonIcon className="h-4 w-4 text-slate-700" />
            ) : (
              <SunIcon className="h-4 w-4 text-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-[#f8fafc] dark:bg-[#0b0f17] px-5 py-3 space-y-1">
          {NAV_LINKS.map((link: NavLink) => {
            const isActive = activeSection === link.name;
            return (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavClick(link.name)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;
