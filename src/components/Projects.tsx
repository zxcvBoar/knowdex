import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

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
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="// Projects"
            lines={["Things I've", 'actually built.']}
            description="Six systems built for real people and real use cases — a clinic, a school, a stockroom, and a couple of personal experiments along the way."
          />

          <Reveal
            delay={0.15}
            className="flex w-fit shrink-0 gap-1 rounded-full border border-border-soft bg-surface-glass p-1 backdrop-blur-md"
          >
            <div role="tablist" aria-label="Filter projects by category" className="flex gap-1">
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
        </div>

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
