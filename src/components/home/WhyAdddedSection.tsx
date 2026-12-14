import React from 'react';
import { Handshake, Layers3, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { DirectionalArrow } from '../common/DirectionalArrow';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

const PILLAR_ICONS = [SlidersHorizontal, ShieldCheck, Layers3, Handshake];

export const WhyAdddedSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="why-addded" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t.home.whySection.eyebrow}
            title={t.home.whySection.title}
            subtitle={t.home.whySection.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {t.home.whySection.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delayMs={idx * 75} className="h-full">
                <article className="group flex h-full flex-col border border-zinc-200 border-s-4 border-s-brand-blue bg-white p-7 transition-all duration-300 hover:border-s-brand-red hover:shadow-md sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-brand-blue-light text-brand-blue transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-brand-charcoal">{pillar.title}</h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Button to="/about" variant="outlineDark" size="lg">
            <span>{t.home.whySection.cta}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
};
