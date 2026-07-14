import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile' },
] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32" aria-label="Featured projects">
      <div className="section-container">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">// 03 — Projects</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-2xl text-ink-secondary">
              Six systems built for real organizations — from clinics to schools to job seekers.
            </p>
          </div>

          <div
            className="flex w-fit gap-1 rounded-full border border-border-soft bg-surface-glass p-1 backdrop-blur-md"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  filter === f.id
                    ? 'bg-accent-gradient text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
