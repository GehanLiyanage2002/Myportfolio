import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Articles from './components/Articles';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import Toast from './components/Toast';
import { PortfolioProvider } from './context/PortfolioContext';
import type { SectionType } from './types';

const VALID_SECTIONS: SectionType[] = ['About', 'Projects', 'Skills', 'Articles', 'Contact', 'Admin'];

const getInitialSection = (): SectionType => {
  if (typeof window !== 'undefined' && window.location.hash) {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const match = VALID_SECTIONS.find((s) => s.toLowerCase() === hash);
    if (match) return match;
  }
  return 'About';
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(getInitialSection);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [theme, setTheme] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync active section with URL hash & browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const match = VALID_SECTIONS.find((s) => s.toLowerCase() === hash);
      if (match) {
        setActiveSection(match);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (section: SectionType) => {
    setActiveSection(section);
    if (typeof window !== 'undefined') {
      const targetHash = `#${section.toLowerCase()}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Properly clear toast timer without race conditions
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'About':
        return <Home onNavigate={handleNavigate} onShowToast={showToast} />;
      case 'Projects':
        return <Projects />;
      case 'Skills':
        return <Skills />;
      case 'Articles':
        return <Articles />;
      case 'Contact':
        return <Contact onShowToast={showToast} />;
      case 'Admin':
        return <AdminPanel onNavigate={handleNavigate} onShowToast={showToast} />;
      default:
        return <Home onNavigate={handleNavigate} onShowToast={showToast} />;
    }
  };

  return (
    <PortfolioProvider>
      <div className="flex flex-col min-h-screen bg-[#f8fafc] dark:bg-[#0b0f17] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <Header
          activeSection={activeSection}
          setActiveSection={handleNavigate}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
          {renderSection()}
        </main>

        <Footer activeSection={activeSection} setActiveSection={handleNavigate} />

        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      </div>
    </PortfolioProvider>
  );
};

export default App;
