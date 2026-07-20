import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import type { Project } from '../data/types';

interface ProjectCarouselProps {
  projects: Project[];
}

const cubeVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    rotateY: direction > 0 ? -90 : 90,
    opacity: 0,
  }),
};

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [[current, direction], setSlide] = useState<[number, number]>([0, 0]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setSlide([0, 0]);
  }, [projects]);

  if (projects.length === 0) return null;

  const activeIndex = ((current % projects.length) + projects.length) % projects.length;
  const activeProject = projects[activeIndex];

  const goTo = (nextIndex: number, dir: number) => setSlide([nextIndex, dir]);
  const next = () => goTo(activeIndex + 1, 1);
  const prev = () => goTo(activeIndex - 1, -1);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  const transition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.6, ease: [0.65, 0, 0.35, 1] as const };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="outline-none"
    >
      <div className="mx-auto max-w-2xl">
        <div
          className="grid"
          style={{ perspective: prefersReducedMotion ? undefined : 1400 }}
        >
          <AnimatePresence mode="sync" custom={direction} initial={false}>
            <motion.div
              key={activeProject.id}
              custom={direction}
              variants={cubeVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              style={{
                gridArea: '1 / 1',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
              aria-live="polite"
            >
              <ProjectCard project={activeProject} index={activeIndex} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-ink-secondary shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:text-ink active:translate-y-0"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-muted">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              {projects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                  aria-label={`Go to ${project.name}`}
                  aria-current={i === activeIndex ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-ink' : 'w-1.5 bg-border-strong hover:bg-ink/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-ink-secondary shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:text-ink active:translate-y-0"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
