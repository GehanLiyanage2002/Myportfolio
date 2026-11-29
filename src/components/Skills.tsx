import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Cloud, Terminal, Code, Database } from 'lucide-react';

export const Skills: React.FC = () => {
  const { data } = usePortfolio();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cloud':
        return <Cloud className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'Code':
        return <Code className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'Database':
        return <Database className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      default:
        return <Terminal className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
    }
  };

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
          Technical Stack
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Skills &amp; Technologies
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          A clear overview of the platforms, container orchestration tools, programming languages,
          and development workflows I use.
        </p>
      </div>

      {/* All Skill Categories Visible at Once in a Calm 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.skills.map((category, idx) => (
          <div
            key={category.id || idx}
            className="bg-white dark:bg-slate-900/70 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200/60 dark:border-sky-800/60">
                  {getCategoryIcon(category.icon)}
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {category.title}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
                {category.summary}
              </p>

              {/* Skills List */}
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="py-3 first:pt-0 last:pb-0">
                    <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
