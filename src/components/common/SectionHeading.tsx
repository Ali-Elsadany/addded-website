import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-start'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase ${
          isDark ? 'text-red-400' : 'text-brand-red'
        }`}
      >
        <span className="inline-block h-2 w-2 bg-brand-red" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          isDark ? 'text-white' : 'text-brand-charcoal'
        }`}
      >
        {title}
      </h2>

      {/* Slide 1 signature crisp crimson accent bar */}
      <div
        className={`mt-4 h-[3px] w-16 bg-brand-red ${isCenter ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />

      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
