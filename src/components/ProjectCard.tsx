import { Check, Smartphone, Globe } from 'lucide-react';
import type { Project } from '../data/types';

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

  return (
    <div className={`card card-hover group flex h-full flex-col overflow-hidden ${accent.ring}`}>
      {/* Visual placeholder header */}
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
        {/* Mock window chrome */}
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
          <span className="absolute bottom-3 right-3 rounded-full border border-border-soft bg-base/70 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur-md">
            {project.metric}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-medium text-white">{project.name}</h3>
        <p className="mt-1.5 text-sm text-white/80">{project.tagline}</p>

        <ul className="mt-4 flex-1 space-y-2">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-white/80">
              <Check size={14} className={`mt-0.5 shrink-0 ${accent.text}`} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border-soft pt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-surface/70 px-2.5 py-1 font-mono text-[11px] text-white/80"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
