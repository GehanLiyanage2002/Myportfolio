import React, { useState, useEffect, useMemo } from 'react';
import type {
  DetailedProject,
  ProjectArchitectureNode,
  ProjectTerminalSnippet,
  ProjectVisualMode,
} from '../types';
import {
  Box,
  Clock,
  Cloud,
  Database,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Server,
  Terminal,
  Workflow,
  X,
} from 'lucide-react';

interface ProjectVisualProps {
  project: DetailedProject;
}

const inferNodeRole = (label: string): NonNullable<ProjectArchitectureNode['role']> => {
  const lower = label.toLowerCase();
  if (lower.includes('github') || lower.includes('git') || lower.includes('react') || lower.includes('flask')) {
    return 'source';
  }
  if (lower.includes('action') || lower.includes('jenkins') || lower.includes('ci') || lower.includes('bash')) {
    return 'ci';
  }
  if (lower.includes('docker') || lower.includes('acr') || lower.includes('registry') || lower.includes('gzip')) {
    return 'container';
  }
  if (lower.includes('azure') || lower.includes('aks') || lower.includes('kubernetes') || lower.includes('cloud')) {
    return 'cloud';
  }
  if (lower.includes('mysql') || lower.includes('sql') || lower.includes('db')) {
    return 'database';
  }
  if (lower.includes('cron') || lower.includes('schedule')) {
    return 'automation';
  }
  return 'runtime';
};

const getRoleMeta = (role: NonNullable<ProjectArchitectureNode['role']>) => {
  switch (role) {
    case 'source':
      return {
        icon: GitBranch,
        badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
        dot: 'bg-indigo-500',
      };
    case 'ci':
      return {
        icon: Workflow,
        badge: 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
        dot: 'bg-sky-500',
      };
    case 'container':
      return {
        icon: Box,
        badge: 'bg-cyan-50 text-cyan-700 border-cyan-200/80 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/70',
        dot: 'bg-cyan-500',
      };
    case 'cloud':
      return {
        icon: Cloud,
        badge: 'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
        dot: 'bg-blue-500',
      };
    case 'database':
      return {
        icon: Database,
        badge: 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
        dot: 'bg-amber-500',
      };
    case 'automation':
      return {
        icon: Clock,
        badge: 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70',
        dot: 'bg-violet-500',
      };
    case 'runtime':
    default:
      return {
        icon: Server,
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
        dot: 'bg-emerald-500',
      };
  }
};

const getRepoSlug = (githubUrl: string, fallbackId: string): string => {
  try {
    const parsed = new URL(githubUrl);
    const cleaned = parsed.pathname.replace(/^\/+|\/+$/g, '');
    return cleaned || fallbackId;
  } catch {
    return fallbackId;
  }
};

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  const hasImage = Boolean(project.image && project.image.trim().length > 0);
  const initialMode: ProjectVisualMode =
    project.visualMode && (project.visualMode !== 'preview' || hasImage)
      ? project.visualMode
      : 'architecture';

  const [mode, setMode] = useState<ProjectVisualMode>(initialMode);
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setMode(
      project.visualMode && (project.visualMode !== 'preview' || hasImage)
        ? project.visualMode
        : 'architecture'
    );
    setActiveNodeIdx(0);
  }, [project.id, project.visualMode, hasImage]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  // Build architecture nodes (custom or dynamically derived from tags)
  const nodes: ProjectArchitectureNode[] = useMemo(() => {
    if (project.architectureNodes && project.architectureNodes.length > 0) {
      return project.architectureNodes;
    }
    const derived = (project.tags.length > 0 ? project.tags : [project.category]).slice(0, 5);
    return derived.map((tag, idx) => ({
      label: tag,
      sublabel: idx === 0 ? 'Entry Layer' : idx === derived.length - 1 ? 'Production Target' : 'Pipeline Stage',
      role: inferNodeRole(tag),
    }));
  }, [project.architectureNodes, project.tags, project.category]);

  // Build terminal snippet (custom or dynamically derived from project metadata)
  const terminal: ProjectTerminalSnippet = useMemo(() => {
    if (project.terminalSnippet) return project.terminalSnippet;
    const slug = project.id.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
    return {
      title: `${slug} · deploy`,
      badge: project.category,
      command: `./run-pipeline.sh --project ${slug}`,
      output:
        project.highlights.length > 0
          ? project.highlights.slice(0, 3).map((h) => `✔ ${h}`)
          : [`✔ Stack ready: ${project.tags.join(', ')}`],
    };
  }, [project.terminalSnippet, project.id, project.category, project.highlights, project.tags]);

  const repoSlug = getRepoSlug(project.githubUrl, project.id);
  const activeNode = nodes[activeNodeIdx] || nodes[0];

  const availableModes: { id: ProjectVisualMode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'architecture', label: 'Blueprint', icon: Layers },
    { id: 'terminal', label: 'Console', icon: Terminal },
    ...(hasImage ? [{ id: 'preview' as const, label: 'Preview', icon: ImageIcon }] : []),
  ];

  return (
    <>
      <div className="md:w-[44%] flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950/30">
        {/* Subtle Engineering Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-35 project-blueprint-grid"
        />

        {/* Top Control Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5 border-b border-slate-200/60 dark:border-slate-800/70 bg-white/75 dark:bg-slate-900/75 backdrop-blur-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
              {mode === 'architecture'
                ? 'system.architecture'
                : mode === 'terminal'
                ? terminal.title
                : repoSlug}
            </span>
          </div>

          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="Project visual mode"
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/70 flex-shrink-0"
          >
            {availableModes.map((m) => {
              const Icon = m.icon;
              const isSelected = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMode(m.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Stage */}
        <div className="relative z-10 flex-1 p-4 sm:p-5 flex flex-col justify-center min-h-[245px]">
          {/* MODE 1: INTERACTIVE ARCHITECTURE BLUEPRINT */}
          {mode === 'architecture' && (
            <div className="space-y-3">
              <div className="relative space-y-2">
                {/* Vertical Pipeline Spine */}
                <div
                  aria-hidden="true"
                  className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-sky-300 via-slate-300 to-emerald-300 dark:from-sky-700 dark:via-slate-700 dark:to-emerald-700"
                />

                {nodes.map((node, idx) => {
                  const role = node.role || inferNodeRole(node.label);
                  const meta = getRoleMeta(role);
                  const Icon = meta.icon;
                  const isActive = idx === activeNodeIdx;

                  return (
                    <button
                      key={`${node.label}-${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveNodeIdx(idx)}
                      onFocus={() => setActiveNodeIdx(idx)}
                      onClick={() => setActiveNodeIdx(idx)}
                      className={`relative w-full text-left flex items-center gap-3 px-2.5 py-2 rounded-xl border transition-all duration-150 ${
                        isActive
                          ? 'bg-white dark:bg-slate-900 border-sky-300 dark:border-sky-700/80 shadow-xs translate-x-0.5'
                          : 'bg-white/75 dark:bg-slate-900/55 border-slate-200/70 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900/80'
                      }`}
                    >
                      <div
                        className={`relative z-10 w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${meta.badge}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {node.label}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 flex-shrink-0">
                            0{idx + 1}
                          </span>
                        </div>
                        {node.sublabel && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {node.sublabel}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Blueprint Status Footer */}
              {activeNode && (
                <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                  <span className="truncate">
                    Stage 0{activeNodeIdx + 1}/{nodes.length}: <strong className="text-slate-900 dark:text-slate-100">{activeNode.label}</strong>
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 flex-shrink-0">● Active</span>
                </div>
              )}
            </div>
          )}

          {/* MODE 2: DEVOPS OPERATIONS CONSOLE */}
          {mode === 'terminal' && (
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117] text-slate-200 shadow-sm">
              {/* Terminal Chrome */}
              <div className="flex items-center justify-between px-3 py-2 bg-slate-900/95 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                {terminal.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {terminal.badge}
                  </span>
                )}
              </div>

              {/* Terminal Body */}
              <div className="p-3.5 font-mono text-[11px] leading-relaxed space-y-2.5">
                <div className="flex items-start gap-2">
                  <span className="text-sky-400 select-none flex-shrink-0">$</span>
                  <span className="text-slate-100 break-all">{terminal.command}</span>
                </div>

                <div className="space-y-1.5 border-t border-slate-800/80 pt-2.5">
                  {terminal.output.map((line, idx) => {
                    const isSuccess = line.startsWith('✔') || line.includes('passed') || line.includes('rolled out');
                    const isStage = line.startsWith('[');
                    return (
                      <p
                        key={idx}
                        className={
                          isSuccess
                            ? 'text-emerald-400'
                            : isStage
                            ? 'text-sky-300/90'
                            : 'text-slate-400'
                        }
                      >
                        {line}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: FRAMED MOCKUP PREVIEW */}
          {mode === 'preview' && hasImage && (
            <div className="group/frame rounded-xl overflow-hidden border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-xs">
              {/* Browser Window Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                  {repoSlug}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition-colors"
                  title="Expand visual preview"
                  aria-label="Expand visual preview"
                >
                  <Maximize2 className="w-3 h-3" />
                </button>
              </div>

              {/* Framed Visual */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className={`relative block w-full overflow-hidden focus:outline-none ${
                  project.imageFit === 'contain'
                    ? 'bg-white p-4'
                    : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full transition-transform duration-300 group-hover/frame:scale-[1.02] ${
                    project.imageFit === 'contain'
                      ? 'h-48 object-contain'
                      : 'h-48 object-cover object-top'
                  }`}
                  loading="lazy"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium bg-slate-900/75 text-white opacity-0 group-hover/frame:opacity-100 transition-opacity">
                  <Maximize2 className="w-2.5 h-2.5" />
                  <span>Inspect</span>
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Full-Screen Image Inspection */}
      {lightboxOpen && hasImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} visual preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <p className="text-xs font-mono text-sky-700 dark:text-sky-400">{project.category}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 flex items-center justify-center">
              <img
                src={project.image}
                alt={project.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectVisual;
