import { Check, Smartphone, Globe, GraduationCap, Sparkles } from 'lucide-react';
import type { Project, ProjectStatus } from '../data/types';

const accentMap = {
  blue: {
    from: '#4C7CFF',
    to: '#7BA2FF',
    text: 'text-accent-blue',
    ring: 'group-hover:border-accent-blue/40',
  },
  purple: {
    from: '#9B6BFF',
    to: '#C7A9FF',
    text: 'text-accent-purple',
    ring: 'group-hover:border-accent-purple/40',
  },
  teal: {
    from: '#34D8C3',
    to: '#7FE9DB',
    text: 'text-accent-teal',
    ring: 'group-hover:border-accent-teal/40',
  },
} as const;

const statusMap: Record<ProjectStatus, { label: string; icon: typeof GraduationCap | null }> = {
  thesis: { label: 'Thesis Project', icon: GraduationCap },
  ongoing: { label: 'In Progress', icon: null },
  personal: { label: 'Personal Project', icon: Sparkles },
};

function initials(name: string) {
  return name
    .split(' ')
    .filter((w) => w.length > 0)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function ProjectCard({ project }: { project: Project }) {
  const accent = accentMap[project.accent];
  const isMobile = project.category === 'mobile';
  const status = project.status ? statusMap[project.status] : null;
  const StatusIcon = status?.icon;

  return (
    <div className={`card card-hover group flex h-full flex-col overflow-hidden ${accent.ring}`}>
      <div
        className="relative flex h-40 items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${accent.from}22, ${accent.to}11)` }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute left-4 top-4 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/30" />
        </div>
        <div className="absolute right-4 top-4 text-ink-muted/60">
          {isMobile ? <Smartphone size={16} /> : <Globe size={16} />}
        </div>

        <span
          className="font-display text-4xl font-semibold tracking-tight"
          style={{
            backgroundImage: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {initials(project.name)}
        </span>

        {project.metric && (
          <span className="absolute bottom-3 right-3 rounded-full border border-border-soft bg-base/70 px-3 py-1 font-mono text-[11px] text-ink-secondary backdrop-blur-md">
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
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border-soft bg-surface/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-secondary">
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
              className="rounded-md bg-surface/70 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
