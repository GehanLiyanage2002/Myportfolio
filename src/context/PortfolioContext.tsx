import React, { createContext, useContext, useState, useEffect } from 'react';
import type { PortfolioData } from '../types';
import { DEFAULT_PORTFOLIO_DATA } from '../constants';

const STORAGE_KEY = 'gehan_portfolio_data_v1';
const AUTH_SESSION_KEY = 'gehan_portfolio_admin_session';
const CREDENTIALS_KEY = 'gehan_portfolio_admin_creds';

interface AdminCredentials {
  username: string;
  password: string;
}

const DEFAULT_CREDENTIALS: AdminCredentials = {
  username: 'admin',
  password: 'admin123',
};

interface PortfolioContextType {
  data: PortfolioData;
  updateData: (updater: PortfolioData | ((prev: PortfolioData) => PortfolioData)) => void;
  resetToDefaults: () => void;
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  adminUsername: string;
  updateCredentials: (newUsername: string, newPassword: string) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const loadStoredPortfolioData = (): PortfolioData => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_PORTFOLIO_DATA;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      socials: Array.isArray(parsed.socials) ? parsed.socials : DEFAULT_PORTFOLIO_DATA.socials,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_PORTFOLIO_DATA.gallery,
      education: Array.isArray(parsed.education) ? parsed.education : DEFAULT_PORTFOLIO_DATA.education,
      experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_PORTFOLIO_DATA.experience,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
      articles: Array.isArray(parsed.articles) ? parsed.articles : DEFAULT_PORTFOLIO_DATA.articles,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
};

const loadStoredCredentials = (): AdminCredentials => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_CREDENTIALS;
  }
  try {
    const raw = window.localStorage.getItem(CREDENTIALS_KEY);
    if (!raw) return DEFAULT_CREDENTIALS;
    const parsed = JSON.parse(raw) as Partial<AdminCredentials>;
    if (parsed.username && parsed.password) {
      return { username: parsed.username, password: parsed.password };
    }
    return DEFAULT_CREDENTIALS;
  } catch {
    return DEFAULT_CREDENTIALS;
  }
};

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(loadStoredPortfolioData);
  const [credentials, setCredentials] = useState<AdminCredentials>(loadStoredCredentials);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    }
    return false;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const updateData = (updater: PortfolioData | ((prev: PortfolioData) => PortfolioData)) => {
    setData((prev) => (typeof updater === 'function' ? updater(prev) : updater));
  };

  const resetToDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors
    }
  };

  const login = (username: string, password: string): boolean => {
    if (username.trim() === credentials.username && password === credentials.password) {
      setIsAuthenticated(true);
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } catch {
        // Ignore
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const updateCredentials = (newUsername: string, newPassword: string) => {
    const updated = {
      username: newUsername.trim() || DEFAULT_CREDENTIALS.username,
      password: newPassword || DEFAULT_CREDENTIALS.password,
    };
    setCredentials(updated);
    try {
      window.localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateData,
        resetToDefaults,
        isAuthenticated,
        login,
        logout,
        adminUsername: credentials.username,
        updateCredentials,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioContextType => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
};
