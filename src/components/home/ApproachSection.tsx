import React from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export const ApproachSection: React.FC = () => {
  const { t } = useLanguage();
  const { approachSection } = t.home;

  return (
    <section
      id="approach"
      className="border-y border-zinc-200 bg-brand-mist py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={approachSection.eyebrow}
            title={approachSection.title}
            subtitle={approachSection.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approachSection.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 80} className="h-full">
              <div className="relative flex h-full flex-col border border-zinc-200 bg-white p-6 transition-all duration-300 hover:border-brand-red/50 hover:shadow-md sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-brand-red text-sm font-extrabold text-white">
                    {step.number}
                  </span>
                  <span className="h-[2px] flex-1 ms-4 bg-zinc-200" aria-hidden="true" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-brand-charcoal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
