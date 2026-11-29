import React from 'react';
import { GithubIcon, ExternalLinkIcon } from '../constants';
import { usePortfolio } from '../context/PortfolioContext';
import type { DetailedProject } from '../types';

const ProjectCard: React.FC<{ project: DetailedProject }> = ({ project }) => {
  const isDiagram = project.imageFit === 'contain';

  return (
    <article className="bg-white dark:bg-slate-900/70 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <div className="flex flex-col md:flex-row">
        {/* Project Visual */}
        <div
          className={`md:w-2/5 flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-200/70 dark:border-slate-800/70 flex items-center justify-center overflow-hidden ${
            isDiagram ? 'bg-white p-6' : 'bg-slate-100 dark:bg-slate-800/50'
          }`}
        >
          <img
            src={project.image}
            alt={project.title}
            className={`w-full ${
              isDiagram
                ? 'h-52 sm:h-60 object-contain'
                : 'h-56 md:h-full object-cover object-top'
            }`}
            loading="lazy"
          />
        </div>

        {/* Project Details */}
        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
          <div className="space-y-3">
            <span className="text-xs font-mono text-sky-700 dark:text-sky-400 font-medium">
              {project.category}
            </span>

            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {project.title}
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {project.description}
            </p>

            {project.highlights.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-sky-400 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLinkIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const Projects: React.FC = () => {
  const { data } = usePortfolio();

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
          Engineering Work
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Projects
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Selected hands-on work in containerization, CI/CD pipeline automation, Kubernetes deployment,
          and Linux system administration.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {data.projects.map((project, idx) => (
          <ProjectCard key={project.id || idx} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
