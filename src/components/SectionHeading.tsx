import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  index?: string;
  lines: string[];
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  index,
  lines,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <Reveal className={`relative ${isCenter ? 'text-center' : ''}`}>
      {index && isCenter && (
        <span
          aria-hidden="true"
          className="index-number mb-2 block select-none text-6xl leading-none sm:text-7xl lg:text-8xl"
        >
          {index}
        </span>
      )}
      {index && !isCenter && (
        <span
          aria-hidden="true"
          className="index-number pointer-events-none absolute -top-6 right-0 select-none text-7xl leading-none sm:text-8xl lg:-top-10 lg:right-2 lg:text-9xl"
        >
          {index}
        </span>
      )}
      <p className={`eyebrow ${isCenter ? 'justify-center' : ''}`}>
        <span className="h-px w-6 bg-accent-indigo/50" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base text-ink-secondary sm:text-lg ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
