import { Briefcase, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32" aria-label="Experience">
      <div className="section-container">
        <SectionHeading eyebrow="Experience" index="04" lines={["Where I've", 'put in the work.']} />

        <div className="mt-16 space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.org} delay={i * 0.1}>
              <div className="card p-6 shadow-soft sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-indigo">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium text-ink">{job.role}</h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {job.org} &middot; {job.place}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded-full border border-border bg-paper-alt px-3 py-1 font-mono text-xs text-ink-secondary sm:ml-4">
                    {job.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {job.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-border-soft pt-6 sm:grid-cols-2">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent-violet" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
