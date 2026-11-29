import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Article } from '../types';
import { ArrowUpRight } from 'lucide-react';

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
  <a
    href={article.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group block bg-white dark:bg-slate-900/70 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700"
  >
    <div className="flex flex-col md:flex-row">
      {/* Thumbnail */}
      <div className="md:w-1/3 flex-shrink-0 bg-slate-100 dark:bg-slate-800/60 border-b md:border-b-0 md:border-r border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 md:h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div className="space-y-2.5">
          {/* Date & Read Time */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <time>{article.date}</time>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          {/* Title */}
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors flex items-start justify-between gap-2">
            <span>{article.title}</span>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 flex-shrink-0 mt-1 transition-colors" />
          </h2>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {article.description}
          </p>
        </div>

        {/* Tags & Read Link */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="text-xs font-medium text-sky-700 dark:text-sky-400 group-hover:underline">
            Read on Medium &rarr;
          </span>
        </div>
      </div>
    </div>
  </a>
);

export const Articles: React.FC = () => {
  const { data } = usePortfolio();
  const mediumLink =
    data.socials.find((s) => s.platform === 'Medium')?.url || 'https://medium.com/@gehanliyanage';

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
            Writing
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Articles &amp; Guides
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Technical articles on Kubernetes architecture, Linux database administration, and cloud computing.
          </p>
        </div>

        <a
          href={mediumLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start sm:self-auto flex-shrink-0"
        >
          <span>Medium Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Articles List */}
      <div className="space-y-5">
        {data.articles.map((article, index) => (
          <ArticleCard key={article.id || index} article={article} />
        ))}
      </div>
    </section>
  );
};

export default Articles;
