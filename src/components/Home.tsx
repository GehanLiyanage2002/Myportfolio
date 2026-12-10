import React, { useMemo, useState } from 'react';
import { DownloadIcon, getSocialIcon } from '../constants';
import { usePortfolio } from '../context/PortfolioContext';
import type { Article, Education, ExperienceItem, SectionType } from '../types';
import { parsePeriodRange, sortEducationByDate, sortRolesByDate } from '../utils/dateSort';
import { ArrowUpRight, Copy, Check, ArrowRight, GraduationCap } from 'lucide-react';

interface HomeProps {
  onNavigate?: (section: SectionType) => void;
  onShowToast?: (message: string) => void;
}

const ArticlePreviewItem: React.FC<{ item: Article }> = ({ item }) => (
  <article className="py-5 first:pt-0 last:pb-0 group">
    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono mb-1.5">
      <time>{item.date}</time>
      <span>·</span>
      <span>{item.readTime}</span>
    </div>
    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1"
      >
        <span>{item.title}</span>
        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors flex-shrink-0" />
      </a>
    </h3>
    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
      {item.description}
    </p>
  </article>
);

const EducationRow: React.FC<{ item: Education }> = ({ item }) => (
  <div className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800/80 rounded-lg flex items-center justify-center p-1.5 border border-slate-200/80 dark:border-slate-700/80 flex-shrink-0">
      {item.logoUrl ? (
        <img
          src={item.logoUrl}
          alt={`${item.institution} logo`}
          className="h-8 w-8 object-contain rounded"
        />
      ) : item.icon ? (
        item.icon
      ) : (
        <GraduationCap className="w-5 h-5 text-slate-500" />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-snug">
          {item.institution}
        </h4>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex-shrink-0">
          {item.period}
        </span>
      </div>
      <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-0.5">
        {item.degree}
      </p>
    </div>
  </div>
);

const ExperienceRow: React.FC<{ item: ExperienceItem; isLast: boolean }> = ({ item, isLast }) => {
  const { isCurrent } = parsePeriodRange(item.period, item.startDate, item.endDate);

  return (
    <div className={`relative pl-6 ${isLast ? 'pb-0' : 'pb-6'}`}>
      {/* Timeline Vertical Rail */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-3 bottom-0 w-px bg-slate-200 dark:bg-slate-800"
        />
      )}

      {/* Timeline Node */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full border-2 ${
          isCurrent
            ? 'bg-sky-500 border-sky-200 dark:border-sky-900'
            : 'bg-slate-300 dark:bg-slate-600 border-white dark:border-slate-900'
        }`}
      />

      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <div className="flex items-center flex-wrap gap-2">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
            {item.role}
          </h4>
          {isCurrent && (
            <span className="text-[10px] font-mono uppercase tracking-wide px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60">
              Current
            </span>
          )}
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex-shrink-0">
          {item.period}
        </span>
      </div>
      <p className="text-xs font-medium text-sky-700 dark:text-sky-400 mt-0.5">
        {item.organization}
      </p>
      <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
};

export const Home: React.FC<HomeProps> = ({ onNavigate, onShowToast }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { data } = usePortfolio();
  const { profile, socials, gallery, education, experience, articles } = data;

  const sortedEducation = useMemo(() => sortEducationByDate(education), [education]);
  const sortedExperience = useMemo(() => sortRolesByDate(experience), [experience]);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    onShowToast?.(`Copied ${profile.email} to clipboard`);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="space-y-16 animate-[var(--animate-fade-in)]">
      {/* Hero Section */}
      <section className="pt-2">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
          {/* Portrait */}
          <div className="flex-shrink-0">
            <img
              src={profile.avatar}
              alt={profile.fullName || profile.name}
              className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900"
              loading="eager"
            />
          </div>

          {/* Bio & Actions */}
          <div className="text-center md:text-left flex-1 space-y-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
                {profile.heroSubtitle}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mt-1">
                {profile.name}
              </h1>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {profile.bio}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate?.('Projects')}
                className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download="Gehan_Liyanage_CV.pdf"
                  className="px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-sm border border-slate-200 dark:border-slate-800 transition-colors inline-flex items-center gap-2"
                >
                  <span>Download CV</span>
                  <DownloadIcon className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={copyEmail}
                className="px-3.5 py-2.5 rounded-lg bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium border border-slate-200/80 dark:border-slate-800 transition-colors inline-flex items-center gap-1.5"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedEmail ? 'Email copied' : 'Copy email'}</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
              {socials.map((link) => (
                <a
                  key={link.id || link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  {getSocialIcon(link.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Moments Gallery */}
      {gallery.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Community &amp; Campus Moments
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Events, workshops, and university developer activities
              </p>
            </div>
          </div>

          <div
            className="group w-full overflow-hidden rounded-2xl py-1"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
            }}
          >
            <div className="flex w-max animate-infinite-scroll group-hover:[animation-play-state:paused] infinite-scroll-track">
              {[...gallery, ...gallery].map((src, index) => (
                <div key={index} className="flex-shrink-0 px-2">
                  <img
                    src={src}
                    alt={`Community activity ${(index % gallery.length) + 1}`}
                    className="rounded-xl w-44 sm:w-52 h-56 sm:h-64 object-cover border border-slate-200/80 dark:border-slate-800/80"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core Tech Stack Snapshot */}
      <section className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Core Technologies &amp; Tools
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Technologies I work with across cloud infrastructure, CI/CD automation, and full-stack development
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.('Skills')}
            className="text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Full skills overview</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {profile.coreStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Education & Community Leadership */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Education */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Education
            </h2>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
              By date
            </span>
          </div>
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 divide-y divide-slate-100 dark:divide-slate-800">
            {sortedEducation.map((edu, index) => (
              <EducationRow key={edu.id || index} item={edu} />
            ))}
          </div>
        </div>

        {/* Community & Leadership */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Leadership &amp; Community
            </h2>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
              Newest first
            </span>
          </div>
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6">
            {sortedExperience.map((exp, index) => (
              <ExperienceRow
                key={exp.id || index}
                item={exp}
                isLast={index === sortedExperience.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Writing */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Recent Writing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Technical guides published on Medium
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.('Articles')}
            className="text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            <span>View all articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 divide-y divide-slate-100 dark:divide-slate-800">
          {articles.map((article, index) => (
            <ArticlePreviewItem key={article.id || index} item={article} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
