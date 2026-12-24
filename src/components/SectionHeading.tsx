import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'left',
  className = 'mb-12 md:mb-14',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col gap-3 max-w-2xl ${className} ${alignClass}`}>
      <span
        className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em]"
        style={{ color: 'var(--accent-blue)' }}
      >
        <span
          className="inline-block w-6 h-px"
          style={{ background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-violet))' }}
          aria-hidden="true"
        />
        {eyebrow}
      </span>
      <h2
        id={id}
        className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]"
        style={{ color: 'var(--text)' }}
      >
        {title}
      </h2>
      {description ? (
        <p className="text-base sm:text-[1.05rem] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
