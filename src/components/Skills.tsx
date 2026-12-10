import React, { useMemo, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { DetailedProject, SkillItem } from '../types';
import { Cloud, Terminal, Code, Database, FolderGit2, Layers } from 'lucide-react';

const getShortProjectLabel = (title: string): string => {
  const beforeDash = title.split(/\s*[—–-]\s*/)[0]?.trim();
  if (beforeDash && beforeDash.length <= 28) return beforeDash;
  const words = title.split(/\s+/).slice(0, 3).join(' ');
  return words.length < title.length ? `${words}…` : title;
};

const getMatchedProjectsForSkill = (
  skill: SkillItem,
  projects: DetailedProject[]
): DetailedProject[] => {
  const matched = new Map<string, DetailedProject>();

  for (const project of projects) {
    // 1. Explicit projectId link
    if (skill.projectIds?.includes(project.id)) {
      matched.set(project.id, project);
      continue;
    }

    // 2. Dynamic keyword / tag matching against project tags & highlights
    const haystack = [
      project.title,
      project.category,
      ...project.tags,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();

    const keywords =
      skill.matchKeywords && skill.matchKeywords.length > 0
        ? skill.matchKeywords
        : skill.name
            .toLowerCase()
            .split(/[\s,&/()+-]+/)
            .filter((token) => token.length >= 3);

    if (keywords.some((kw) => haystack.includes(kw.toLowerCase()))) {
      matched.set(project.id, project);
    }
  }

  return Array.from(matched.values());
};

export const Skills: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedProjectId, setSelectedProjectId] = useState<string>('all');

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

  // Enrich each skill with its linked projects
  const enrichedCategories = useMemo(() => {
    return data.skills.map((category) => ({
      ...category,
      skills: category.skills.map((skill) => ({
        ...skill,
        linkedProjects: getMatchedProjectsForSkill(skill, data.projects),
      })),
    }));
  }, [data.skills, data.projects]);

  // Count how many skills map to each project (for filter pills)
  const projectSkillCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const project of data.projects) {
      counts[project.id] = 0;
    }
    for (const category of enrichedCategories) {
      for (const skill of category.skills) {
        for (const p of skill.linkedProjects) {
          counts[p.id] = (counts[p.id] || 0) + 1;
        }
      }
    }
    return counts;
  }, [enrichedCategories, data.projects]);

  // Filter categories when a specific project filter is active
  const visibleCategories = useMemo(() => {
    if (selectedProjectId === 'all') return enrichedCategories;
    return enrichedCategories
      .map((category) => ({
        ...category,
        skills: category.skills.filter((skill) =>
          skill.linkedProjects.some((p) => p.id === selectedProjectId)
        ),
      }))
      .filter((category) => category.skills.length > 0);
  }, [enrichedCategories, selectedProjectId]);

  // Detect any custom project tags not yet listed explicitly in skill names/descriptions
  const unmappedProjectTags = useMemo(() => {
    const existingText = data.skills
      .flatMap((cat) => cat.skills.flatMap((s) => [s.name, s.description, ...(s.matchKeywords || [])]))
      .join(' ')
      .toLowerCase();

    const tagMap = new Map<string, DetailedProject[]>();
    const targetProjects =
      selectedProjectId === 'all'
        ? data.projects
        : data.projects.filter((p) => p.id === selectedProjectId);

    for (const project of targetProjects) {
      for (const tag of project.tags) {
        const cleanTag = tag.trim();
        if (!cleanTag) continue;
        if (!existingText.includes(cleanTag.toLowerCase())) {
          const existing = tagMap.get(cleanTag) || [];
          if (!existing.some((p) => p.id === project.id)) {
            tagMap.set(cleanTag, [...existing, project]);
          }
        }
      }
    }

    return Array.from(tagMap.entries()).map(([tag, projects]) => ({ tag, projects }));
  }, [data.skills, data.projects, selectedProjectId]);

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
          Project-Backed Stack
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Skills &amp; Technologies
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Platforms, container orchestration tools, CI/CD pipelines, and automation technologies
          applied across my hands-on engineering projects.
        </p>
      </div>

      {/* Filter Skills by Project */}
      {data.projects.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 mr-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Filter by project:</span>
          </span>

          <button
            type="button"
            onClick={() => setSelectedProjectId('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              selectedProjectId === 'all'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100'
                : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            All Skills
          </button>

          {data.projects.map((project) => {
            const isSelected = selectedProjectId === project.id;
            const count = projectSkillCounts[project.id] || 0;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProjectId(project.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                    : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <FolderGit2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{getShortProjectLabel(project.title)}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Skill Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleCategories.map((category, idx) => (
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
                  <div key={sIdx} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                    {skill.linkedProjects.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {skill.linkedProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() =>
                              setSelectedProjectId((prev) =>
                                prev === project.id ? 'all' : project.id
                              )
                            }
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-sky-50/80 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/50 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
                            title={`Filter skills used in ${project.title}`}
                          >
                            <FolderGit2 className="w-3 h-3" />
                            <span>{getShortProjectLabel(project.title)}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Auto-detected Technologies from Newly Added Projects */}
      {unmappedProjectTags.length > 0 && (
        <div className="bg-white dark:bg-slate-900/70 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              Additional Technologies from Projects
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {unmappedProjectTags.map(({ tag, projects }) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                title={`Used in: ${projects.map((p) => p.title).join(', ')}`}
              >
                <span>{tag}</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  · {getShortProjectLabel(projects[0].title)}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;
