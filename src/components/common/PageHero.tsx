import React from 'react';
import { Container } from './Container';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden bg-brand-charcoal py-16 text-white sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 end-0 h-72 w-72 rounded-full bg-brand-red/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 start-0 h-64 w-64 rounded-full bg-brand-blue/20 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] uppercase text-red-300">
            <span className="h-2 w-2 bg-brand-red" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>

          <div className="mt-5 h-[3px] w-16 bg-brand-red" aria-hidden="true" />

          <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">{subtitle}</p>
        </div>
      </Container>
    </section>
  );
};
