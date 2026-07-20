import Reveal from './Reveal';

export default function Statement() {
  return (
    <section className="relative border-y border-border-soft bg-paper-alt py-20 sm:py-28" aria-label="Personal statement">
      <div className="section-container">
        <Reveal>
          <p className="mx-auto max-w-4xl text-balance text-center font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
            I like taking a problem apart until it is simple, then building
            <span className="text-gradient"> something people can actually rely on.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
