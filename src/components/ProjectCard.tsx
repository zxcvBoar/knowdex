import { Check, Smartphone, Globe, GraduationCap, Sparkles } from 'lucide-react';
import type { Project, ProjectStatus } from '../data/types';

const accentMap = {
  blue: {
    text: 'text-accent-indigo',
    ring: 'group-hover:border-accent-indigo/30',
  },
  purple: {
    text: 'text-accent-violet',
    ring: 'group-hover:border-accent-violet/30',
  },
  teal: {
    text: 'text-accent-coral',
    ring: 'group-hover:border-accent-coral/30',
  },
} as const;

const statusMap: Record<ProjectStatus, { label: string; icon: typeof GraduationCap | null }> = {
  thesis: { label: 'Thesis Project', icon: GraduationCap },
  ongoing: { label: 'In Progress', icon: null },
  personal: { label: 'Personal Project', icon: Sparkles },
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = accentMap[project.accent];
  const isMobile = project.category === 'mobile';
  const status = project.status ? statusMap[project.status] : null;
  const StatusIcon = status?.icon;

  return (
    <div
      className={`card card-hover group flex h-full flex-col overflow-hidden shadow-soft ${accent.ring}`}
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-paper-alt">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full border border-border-soft bg-surface/80 px-2 py-0.5 font-mono text-xs text-ink-secondary backdrop-blur-md">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="absolute right-4 top-4 rounded-full border border-border-soft bg-surface/80 p-1.5 text-ink-secondary backdrop-blur-md">
          {isMobile ? <Smartphone size={14} /> : <Globe size={14} />}
        </div>

        {project.metric && (
          <span className="absolute bottom-3 right-3 rounded-full border border-border-strong bg-surface/90 px-3 py-1 font-mono text-[11px] text-ink-secondary shadow-soft backdrop-blur-md">
            {project.metric}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-medium leading-snug text-ink">
            {project.name}
          </h3>
          {status && (
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-paper-alt px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-secondary">
              {StatusIcon ? (
                <StatusIcon size={11} />
              ) : (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-green" />
                </span>
              )}
              {status.label}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.tagline}</p>

        <ul className="mt-4 flex-1 space-y-2.5">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-ink-secondary">
              <Check size={14} className={`mt-0.5 shrink-0 ${accent.text}`} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border-soft pt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-paper-alt px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
