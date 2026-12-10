import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type {
  SectionType,
  SocialPlatform,
  DetailedProject,
  ProjectVisualMode,
  Article,
  Education,
  ExperienceItem,
  SkillCategory,
} from '../types';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  RotateCcw,
  Check,
  ArrowLeft,
  Upload,
  ArrowUp,
  ArrowDown,
  Download,
} from 'lucide-react';

interface AdminPanelProps {
  onNavigate: (section: SectionType) => void;
  onShowToast: (message: string) => void;
}

type AdminTab =
  | 'profile'
  | 'gallery'
  | 'projects'
  | 'skills'
  | 'articles'
  | 'background'
  | 'settings';

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  'LinkedIn',
  'GitHub',
  'Medium',
  'YouTube',
  'Facebook',
  'Instagram',
  'Email',
  'Other',
];

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const AdminPanel: React.FC<AdminPanelProps> = ({ onNavigate, onShowToast }) => {
  const {
    data,
    updateData,
    resetToDefaults,
    isAuthenticated,
    login,
    logout,
    adminUsername,
    updateCredentials,
  } = usePortfolio();

  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');

  // Gallery new image URL state
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  // Credentials update state
  const [newAdminUser, setNewAdminUser] = useState(adminUsername);
  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(usernameInput, passwordInput);
    if (ok) {
      setLoginError('');
      setPasswordInput('');
      onShowToast('Logged in to Admin Panel');
    } else {
      setLoginError('Invalid username or password.');
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="max-w-md mx-auto py-12 animate-[var(--animate-fade-in)]">
        <div className="bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Admin Login
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sign in to update portfolio content
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('About')}
              className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-username"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="admin"
                className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs sm:text-sm transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Helpers for updating sections
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onResult(dataUrl);
      onShowToast('File uploaded & saved');
    } catch {
      onShowToast('Failed to read file');
    }
    e.target.value = '';
  };

  const exportPortfolioJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Exported portfolio-data.json');
  };

  const importPortfolioJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        updateData((prev) => ({
          profile: { ...prev.profile, ...(parsed.profile || {}) },
          socials: Array.isArray(parsed.socials) ? parsed.socials : prev.socials,
          gallery: Array.isArray(parsed.gallery) ? parsed.gallery : prev.gallery,
          education: Array.isArray(parsed.education) ? parsed.education : prev.education,
          experience: Array.isArray(parsed.experience) ? parsed.experience : prev.experience,
          projects: Array.isArray(parsed.projects) ? parsed.projects : prev.projects,
          skills: Array.isArray(parsed.skills) ? parsed.skills : prev.skills,
          articles: Array.isArray(parsed.articles) ? parsed.articles : prev.articles,
        }));
        onShowToast('Imported portfolio data');
      } catch {
        onShowToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'profile', label: 'Profile & Socials' },
    { id: 'gallery', label: `Gallery (${data.gallery.length})` },
    { id: 'projects', label: `Projects (${data.projects.length})` },
    { id: 'skills', label: `Skills (${data.skills.length})` },
    { id: 'articles', label: `Articles (${data.articles.length})` },
    { id: 'background', label: 'Education & Roles' },
    { id: 'settings', label: 'Settings & Backup' },
  ];

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
            Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            Portfolio Admin Panel
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            All changes are saved automatically and reflected immediately across your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('About')}
            className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </button>

          <button
            type="button"
            onClick={() => {
              logout();
              onShowToast('Logged out of Admin Panel');
              onNavigate('About');
            }}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium transition-colors inline-flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PROFILE & SOCIALS */}
      {activeTab === 'profile' && (
        <div className="space-y-8">
          {/* Basic Profile Card */}
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Hero &amp; Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Display Name
                </label>
                <input
                  type="text"
                  value={data.profile.name}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, name: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Header Subtitle
                </label>
                <input
                  type="text"
                  value={data.profile.headerSubtitle}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, headerSubtitle: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Hero Role / Tagline
                </label>
                <input
                  type="text"
                  value={data.profile.heroSubtitle}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, heroSubtitle: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  About Bio
                </label>
                <textarea
                  rows={4}
                  value={data.profile.bio}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, bio: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Direct Email
                </label>
                <input
                  type="email"
                  value={data.profile.email}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Location &amp; Timezone
                </label>
                <input
                  type="text"
                  value={data.profile.location}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, location: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              {/* Profile Photo URL or Upload */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Profile Photo (URL or Upload)
                </label>
                <div className="flex items-center gap-2">
                  <img
                    src={data.profile.avatar}
                    alt="Preview"
                    className="w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                  />
                  <input
                    type="text"
                    value={data.profile.avatar}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, avatar: e.target.value },
                      }))
                    }
                    placeholder="Image URL"
                    className="flex-1 px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                  <label className="cursor-pointer px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 flex-shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, (dataUrl) =>
                          updateData((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, avatar: dataUrl },
                          }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              {/* CV File URL or Upload */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  CV / Resume Link or PDF Upload
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={data.profile.cvUrl}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, cvUrl: e.target.value },
                      }))
                    }
                    placeholder="CV URL or path"
                    className="flex-1 px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                  <label className="cursor-pointer px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 flex-shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>PDF</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, (dataUrl) =>
                          updateData((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, cvUrl: dataUrl },
                          }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              {/* Core Stack Tags */}
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Core Technologies Snapshot (comma-separated)
                </label>
                <input
                  type="text"
                  value={data.profile.coreStack.join(', ')}
                  onChange={(e) => {
                    const tags = e.target.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean);
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, coreStack: tags },
                    }));
                  }}
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Social Links Editor */}
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Social Profiles
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    socials: [
                      ...prev.socials,
                      {
                        id: `soc-${Date.now()}`,
                        name: 'GitHub',
                        platform: 'GitHub',
                        url: 'https://',
                        handle: '',
                      },
                    ],
                  }))
                }
                className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Social</span>
              </button>
            </div>

            <div className="space-y-3">
              {data.socials.map((soc, idx) => (
                <div
                  key={soc.id || idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 items-center"
                >
                  <select
                    value={soc.platform}
                    onChange={(e) => {
                      const platform = e.target.value as SocialPlatform;
                      updateData((prev) => {
                        const socials = [...prev.socials];
                        socials[idx] = { ...socials[idx], platform, name: platform };
                        return { ...prev, socials };
                      });
                    }}
                    className="sm:col-span-3 px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {SOCIAL_PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={soc.handle || ''}
                    placeholder="Handle (e.g. @gehan)"
                    onChange={(e) =>
                      updateData((prev) => {
                        const socials = [...prev.socials];
                        socials[idx] = { ...socials[idx], handle: e.target.value };
                        return { ...prev, socials };
                      })
                    }
                    className="sm:col-span-3 px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />

                  <input
                    type="text"
                    value={soc.url}
                    placeholder="https://..."
                    onChange={(e) =>
                      updateData((prev) => {
                        const socials = [...prev.socials];
                        socials[idx] = { ...socials[idx], url: e.target.value };
                        return { ...prev, socials };
                      })
                    }
                    className="sm:col-span-5 px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />

                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          socials: prev.socials.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      title="Remove social link"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GALLERY (COMMUNITY & CAMPUS MOMENTS) */}
      {activeTab === 'gallery' && (
        <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Community &amp; Campus Moments Photos
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add new photos via upload or image URL, reorder slides, or remove photos.
              </p>
            </div>

            <label className="cursor-pointer px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-auto">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleFileUpload(e, (dataUrl) =>
                    updateData((prev) => ({
                      ...prev,
                      gallery: [dataUrl, ...prev.gallery],
                    }))
                  )
                }
              />
            </label>
          </div>

          {/* Add by URL */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newGalleryUrl}
              onChange={(e) => setNewGalleryUrl(e.target.value)}
              placeholder="Or paste an image URL here..."
              className="flex-1 px-3.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            />
            <button
              type="button"
              onClick={() => {
                if (!newGalleryUrl.trim()) return;
                updateData((prev) => ({
                  ...prev,
                  gallery: [...prev.gallery, newGalleryUrl.trim()],
                }));
                setNewGalleryUrl('');
                onShowToast('Added photo to gallery');
              }}
              className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium"
            >
              Add URL
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {data.gallery.map((src, idx) => (
              <div
                key={idx}
                className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
              >
                <img
                  src={src}
                  alt={`Slide ${idx + 1}`}
                  className="w-full h-44 object-cover"
                />
                <div className="p-2 bg-white dark:bg-slate-900 flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800">
                  <span className="text-[11px] font-mono text-slate-500">#{idx + 1}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        updateData((prev) => {
                          const gallery = [...prev.gallery];
                          [gallery[idx - 1], gallery[idx]] = [gallery[idx], gallery[idx - 1]];
                          return { ...prev, gallery };
                        })
                      }
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                      title="Move earlier"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.gallery.length - 1}
                      onClick={() =>
                        updateData((prev) => {
                          const gallery = [...prev.gallery];
                          [gallery[idx + 1], gallery[idx]] = [gallery[idx], gallery[idx + 1]];
                          return { ...prev, gallery };
                        })
                      }
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                      title="Move later"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          gallery: prev.gallery.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      title="Delete photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTS */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Projects
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add, edit, or reorder your engineering projects.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const newProj: DetailedProject = {
                  id: `proj-${Date.now()}`,
                  image: '',
                  imageFit: 'cover',
                  visualMode: 'architecture',
                  title: 'New Project Title',
                  category: 'DevOps & Cloud',
                  description: 'Describe your project and its technical implementation.',
                  highlights: ['Key implementation highlight 1', 'Key implementation highlight 2'],
                  tags: ['Docker', 'Kubernetes', 'Azure'],
                  githubUrl: 'https://github.com/GehanLiyanage2002',
                };
                updateData((prev) => ({
                  ...prev,
                  projects: [newProj, ...prev.projects],
                }));
                onShowToast('Added new project');
              }}
              className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="space-y-6">
            {data.projects.map((project, idx) => (
              <div
                key={project.id || idx}
                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-xs font-mono text-slate-500">
                    Project #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        projects: prev.projects.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Project</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Project Title
                    </label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = { ...projects[idx], title: e.target.value };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Category
                    </label>
                    <input
                      type="text"
                      value={project.category}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = { ...projects[idx], category: e.target.value };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={project.description}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = { ...projects[idx], description: e.target.value };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Key Highlights (one bullet point per line)
                    </label>
                    <textarea
                      rows={3}
                      value={project.highlights.join('\n')}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = {
                            ...projects[idx],
                            highlights: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                          };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Tech Stack Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={project.tags.join(', ')}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = {
                            ...projects[idx],
                            tags: e.target.value
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean),
                          };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      GitHub Repository URL
                    </label>
                    <input
                      type="text"
                      value={project.githubUrl}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = { ...projects[idx], githubUrl: e.target.value };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Live Demo URL (optional)
                    </label>
                    <input
                      type="text"
                      value={project.liveUrl || ''}
                      placeholder="https://..."
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = {
                            ...projects[idx],
                            liveUrl: e.target.value.trim() || undefined,
                          };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  {/* Image & Fit */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Preview Image (Optional URL or Upload)
                    </label>
                    <div className="flex items-center gap-2">
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-10 h-10 rounded object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0 bg-white"
                        />
                      )}
                      <input
                        type="text"
                        value={project.image}
                        placeholder="Optional image URL (Blueprint & Console work without one)"
                        onChange={(e) =>
                          updateData((prev) => {
                            const projects = [...prev.projects];
                            projects[idx] = { ...projects[idx], image: e.target.value };
                            return { ...prev, projects };
                          })
                        }
                        className="flex-1 px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      />
                      <label className="cursor-pointer px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 flex-shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (dataUrl) =>
                              updateData((prev) => {
                                const projects = [...prev.projects];
                                projects[idx] = { ...projects[idx], image: dataUrl };
                                return { ...prev, projects };
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Default Visual Style
                    </label>
                    <select
                      value={project.visualMode || 'architecture'}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = {
                            ...projects[idx],
                            visualMode: e.target.value as ProjectVisualMode,
                          };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <option value="architecture">Interactive Architecture Blueprint</option>
                      <option value="terminal">DevOps Operations Console</option>
                      <option value="preview">Framed Screenshot / Diagram Preview</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Preview Image Fit (when viewing Preview tab)
                    </label>
                    <select
                      value={project.imageFit || 'cover'}
                      onChange={(e) =>
                        updateData((prev) => {
                          const projects = [...prev.projects];
                          projects[idx] = {
                            ...projects[idx],
                            imageFit: e.target.value as 'cover' | 'contain',
                          };
                          return { ...prev, projects };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <option value="cover">Cover (Full Bleed Screenshot)</option>
                      <option value="contain">Contain on Light Canvas (Architecture Diagram)</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SKILLS */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Skills &amp; Categories
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Update your skill categories and individual technologies.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const newCat: SkillCategory = {
                  id: `cat-${Date.now()}`,
                  title: 'New Skill Category',
                  summary: 'Short summary of this technical area.',
                  icon: 'Terminal',
                  skills: [{ name: 'Example Skill', description: 'Tools and capabilities' }],
                };
                updateData((prev) => ({
                  ...prev,
                  skills: [...prev.skills, newCat],
                }));
                onShowToast('Added skill category');
              }}
              className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {data.skills.map((category, cIdx) => (
              <div
                key={category.id || cIdx}
                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-xs font-mono text-slate-500">
                    Category #{cIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((_, i) => i !== cIdx),
                      }))
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Category</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Category Title
                    </label>
                    <input
                      type="text"
                      value={category.title}
                      onChange={(e) =>
                        updateData((prev) => {
                          const skills = [...prev.skills];
                          skills[cIdx] = { ...skills[cIdx], title: e.target.value };
                          return { ...prev, skills };
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Summary
                    </label>
                    <input
                      type="text"
                      value={category.summary}
                      onChange={(e) =>
                        updateData((prev) => {
                          const skills = [...prev.skills];
                          skills[cIdx] = { ...skills[cIdx], summary: e.target.value };
                          return { ...prev, skills };
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Icon
                    </label>
                    <select
                      value={category.icon}
                      onChange={(e) =>
                        updateData((prev) => {
                          const skills = [...prev.skills];
                          skills[cIdx] = { ...skills[cIdx], icon: e.target.value };
                          return { ...prev, skills };
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <option value="Cloud">Cloud</option>
                      <option value="Terminal">Terminal</option>
                      <option value="Code">Code</option>
                      <option value="Database">Database</option>
                    </select>
                  </div>
                </div>

                {/* Individual Skills */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Skills in this category
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => {
                          const skills = [...prev.skills];
                          skills[cIdx] = {
                            ...skills[cIdx],
                            skills: [
                              ...skills[cIdx].skills,
                              { name: 'New Skill', description: 'Details' },
                            ],
                          };
                          return { ...prev, skills };
                        })
                      }
                      className="text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Skill Item</span>
                    </button>
                  </div>

                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 items-center"
                    >
                      <input
                        type="text"
                        value={skill.name}
                        placeholder="Skill Name"
                        onChange={(e) =>
                          updateData((prev) => {
                            const skills = [...prev.skills];
                            const catSkills = [...skills[cIdx].skills];
                            catSkills[sIdx] = { ...catSkills[sIdx], name: e.target.value };
                            skills[cIdx] = { ...skills[cIdx], skills: catSkills };
                            return { ...prev, skills };
                          })
                        }
                        className="sm:col-span-4 px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                      />
                      <input
                        type="text"
                        value={skill.description}
                        placeholder="Description / tools"
                        onChange={(e) =>
                          updateData((prev) => {
                            const skills = [...prev.skills];
                            const catSkills = [...skills[cIdx].skills];
                            catSkills[sIdx] = { ...catSkills[sIdx], description: e.target.value };
                            skills[cIdx] = { ...skills[cIdx], skills: catSkills };
                            return { ...prev, skills };
                          })
                        }
                        className="sm:col-span-7 px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                      />
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateData((prev) => {
                              const skills = [...prev.skills];
                              skills[cIdx] = {
                                ...skills[cIdx],
                                skills: skills[cIdx].skills.filter((_, i) => i !== sIdx),
                              };
                              return { ...prev, skills };
                            })
                          }
                          className="p-1 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ARTICLES */}
      {activeTab === 'articles' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Articles &amp; Writing
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add or update your published Medium articles and blog posts.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const newArticle: Article = {
                  id: `art-${Date.now()}`,
                  image: data.articles[0]?.image || '',
                  title: 'New Article Title',
                  description: 'Brief summary of what this article covers.',
                  url: 'https://medium.com/@gehanliyanage',
                  tags: ['Kubernetes', 'Cloud'],
                  date: 'Nov 2026',
                  readTime: '5 min read',
                };
                updateData((prev) => ({
                  ...prev,
                  articles: [newArticle, ...prev.articles],
                }));
                onShowToast('Added new article');
              }}
              className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Article</span>
            </button>
          </div>

          <div className="space-y-5">
            {data.articles.map((article, idx) => (
              <div
                key={article.id || idx}
                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-xs font-mono text-slate-500">
                    Article #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        articles: prev.articles.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Article</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Title
                    </label>
                    <input
                      type="text"
                      value={article.title}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = { ...articles[idx], title: e.target.value };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Published Date
                    </label>
                    <input
                      type="text"
                      value={article.date}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = { ...articles[idx], date: e.target.value };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Read Time
                    </label>
                    <input
                      type="text"
                      value={article.readTime}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = { ...articles[idx], readTime: e.target.value };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={article.description}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = { ...articles[idx], description: e.target.value };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Article URL
                    </label>
                    <input
                      type="text"
                      value={article.url}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = { ...articles[idx], url: e.target.value };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={article.tags.join(', ')}
                      onChange={(e) =>
                        updateData((prev) => {
                          const articles = [...prev.articles];
                          articles[idx] = {
                            ...articles[idx],
                            tags: e.target.value
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean),
                          };
                          return { ...prev, articles };
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Thumbnail Image (URL or Upload)
                    </label>
                    <div className="flex items-center gap-2">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-12 h-9 rounded object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                      />
                      <input
                        type="text"
                        value={article.image}
                        onChange={(e) =>
                          updateData((prev) => {
                            const articles = [...prev.articles];
                            articles[idx] = { ...articles[idx], image: e.target.value };
                            return { ...prev, articles };
                          })
                        }
                        className="flex-1 px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      />
                      <label className="cursor-pointer px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 flex-shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (dataUrl) =>
                              updateData((prev) => {
                                const articles = [...prev.articles];
                                articles[idx] = { ...articles[idx], image: dataUrl };
                                return { ...prev, articles };
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: EDUCATION & ROLES */}
      {activeTab === 'background' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Editor */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Education
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newEdu: Education = {
                    id: `edu-${Date.now()}`,
                    institution: 'Institution Name',
                    degree: 'Degree / Qualification',
                    period: '2024 – Present',
                    logoUrl: data.education[0]?.logoUrl || '',
                  };
                  updateData((prev) => ({
                    ...prev,
                    education: [newEdu, ...prev.education],
                  }));
                  onShowToast('Added education entry');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Education</span>
              </button>
            </div>

            {data.education.map((edu, idx) => (
              <div
                key={edu.id || idx}
                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500">Education #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        education: prev.education.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={edu.institution}
                    placeholder="Institution"
                    onChange={(e) =>
                      updateData((prev) => {
                        const education = [...prev.education];
                        education[idx] = { ...education[idx], institution: e.target.value };
                        return { ...prev, education };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <input
                    type="text"
                    value={edu.degree}
                    placeholder="Degree"
                    onChange={(e) =>
                      updateData((prev) => {
                        const education = [...prev.education];
                        education[idx] = { ...education[idx], degree: e.target.value };
                        return { ...prev, education };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <input
                    type="text"
                    value={edu.period}
                    placeholder="Period (e.g. Nov 2023 – Present)"
                    onChange={(e) =>
                      updateData((prev) => {
                        const education = [...prev.education];
                        education[idx] = {
                          ...education[idx],
                          period: e.target.value,
                          startDate: undefined,
                          endDate: undefined,
                        };
                        return { ...prev, education };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <div className="flex items-center gap-2">
                    {edu.logoUrl && (
                      <img
                        src={edu.logoUrl}
                        alt=""
                        className="w-8 h-8 rounded object-contain border border-slate-200 dark:border-slate-700 bg-white p-0.5"
                      />
                    )}
                    <input
                      type="text"
                      value={edu.logoUrl || ''}
                      placeholder="Logo URL"
                      onChange={(e) =>
                        updateData((prev) => {
                          const education = [...prev.education];
                          education[idx] = { ...education[idx], logoUrl: e.target.value };
                          return { ...prev, education };
                        })
                      }
                      className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    />
                    <label className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e, (dataUrl) =>
                            updateData((prev) => {
                              const education = [...prev.education];
                              education[idx] = { ...education[idx], logoUrl: dataUrl };
                              return { ...prev, education };
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Leadership & Community Editor */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Leadership &amp; Community
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newExp: ExperienceItem = {
                    id: `exp-${Date.now()}`,
                    role: 'Role / Position',
                    organization: 'Organization Name',
                    period: '2024 – Present',
                    description: 'Summary of responsibilities and impact.',
                  };
                  updateData((prev) => ({
                    ...prev,
                    experience: [newExp, ...prev.experience],
                  }));
                  onShowToast('Added leadership role');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Role</span>
              </button>
            </div>

            {data.experience.map((exp, idx) => (
              <div
                key={exp.id || idx}
                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500">Role #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        experience: prev.experience.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={exp.role}
                    placeholder="Role Title"
                    onChange={(e) =>
                      updateData((prev) => {
                        const experience = [...prev.experience];
                        experience[idx] = { ...experience[idx], role: e.target.value };
                        return { ...prev, experience };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <input
                    type="text"
                    value={exp.organization}
                    placeholder="Organization"
                    onChange={(e) =>
                      updateData((prev) => {
                        const experience = [...prev.experience];
                        experience[idx] = { ...experience[idx], organization: e.target.value };
                        return { ...prev, experience };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <input
                    type="text"
                    value={exp.period}
                    placeholder="Period (e.g. Nov 2025 – Present · auto-sorted by date)"
                    onChange={(e) =>
                      updateData((prev) => {
                        const experience = [...prev.experience];
                        experience[idx] = {
                          ...experience[idx],
                          period: e.target.value,
                          startDate: undefined,
                          endDate: undefined,
                        };
                        return { ...prev, experience };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />

                  <textarea
                    rows={2}
                    value={exp.description}
                    placeholder="Description"
                    onChange={(e) =>
                      updateData((prev) => {
                        const experience = [...prev.experience];
                        experience[idx] = { ...experience[idx], description: e.target.value };
                        return { ...prev, experience };
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: SETTINGS, CREDENTIALS & BACKUP */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Credentials */}
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Admin Credentials
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Default credentials are <code className="font-mono">admin</code> /{' '}
                <code className="font-mono">admin123</code>.
              </p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Admin Username
                </label>
                <input
                  type="text"
                  value={newAdminUser}
                  onChange={(e) => setNewAdminUser(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  New Password
                </label>
                <input
                  type="password"
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!newAdminUser.trim() || !newAdminPass) {
                    onShowToast('Please provide both username and new password');
                    return;
                  }
                  updateCredentials(newAdminUser, newAdminPass);
                  setNewAdminPass('');
                  onShowToast('Updated admin credentials');
                }}
                className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Update Credentials</span>
              </button>
            </div>
          </div>

          {/* Backup & Reset */}
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Backup &amp; Restore
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Export your portfolio data as a JSON backup, import an existing JSON file, or reset to factory defaults.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={exportPortfolioJson}
                className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>

              <label className="cursor-pointer px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Import JSON</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={importPortfolioJson}
                />
              </label>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="px-3.5 py-2 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Data to Defaults</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetToDefaults();
                      setConfirmReset(false);
                      onShowToast('Portfolio reset to default content');
                    }}
                    className="px-3.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-medium"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminPanel;
