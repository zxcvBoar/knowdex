import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  lines: string[];
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  lines,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <Reveal className={isCenter ? 'text-center' : ''}>
      <p className={`eyebrow ${isCenter ? 'justify-center' : ''}`}>{eyebrow}</p>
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
