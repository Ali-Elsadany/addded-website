import React from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { SITE_CONFIG } from '../../config/site';

interface PartnersSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  eyebrow,
  title,
  subtitle,
  compact = false,
}) => {
  const { t, language } = useLanguage();

  return (
    <section
      id="partners"
      className={`bg-white ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-24 lg:py-28'}`}
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow ?? t.home.partnersSection.eyebrow}
            title={title ?? t.home.partnersSection.title}
            subtitle={subtitle ?? t.home.partnersSection.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.partners.map((partner, idx) => (
            <Reveal key={partner.name} delayMs={(idx % 3) * 60}>
              <div className="group flex flex-col justify-between border border-zinc-200 bg-zinc-50/70 px-6 py-5 transition-all duration-200 hover:border-brand-red/40 hover:bg-white hover:shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span
                    dir="ltr"
                    className="text-base font-extrabold tracking-wide text-brand-charcoal transition-colors group-hover:text-brand-blue sm:text-lg"
                  >
                    {partner.name}
                  </span>
                  <span
                    className="h-2 w-2 shrink-0 bg-zinc-300 transition-colors group-hover:bg-brand-red"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2 text-xs font-medium text-zinc-500">
                  {language === 'ar' ? partner.categoryAr : partner.categoryEn}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
