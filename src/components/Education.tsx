import { GraduationCap, Award, BadgeCheck } from 'lucide-react';
import { education, certifications } from '../data/profile';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32" aria-label="Education and certifications">
      <div className="section-container">
        <Reveal>
          <p className="eyebrow">// 05 — Education</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Education &amp; Certifications
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Education */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="card h-full p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-blue">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {education[0].degree}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {education[0].school} &middot; {education[0].period}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border-soft pt-6 sm:grid-cols-2">
                {education[0].achievements.map((a) => (
                  <div key={a} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Award size={15} className="mt-0.5 shrink-0 text-accent-purple" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-teal">
                  <BadgeCheck size={20} />
                </div>
                <h3 className="font-display text-xl font-medium text-ink">Certifications</h3>
              </div>

              <ul className="mt-6 space-y-3 border-t border-border-soft pt-6">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-center gap-2.5 rounded-lg border border-border-soft bg-surface/50 px-4 py-3 text-sm text-ink-secondary"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                    {cert.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
