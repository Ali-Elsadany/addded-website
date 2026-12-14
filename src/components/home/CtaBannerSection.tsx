import React from 'react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { DirectionalArrow } from '../common/DirectionalArrow';
import { Reveal } from '../common/Reveal';
import { WhatsAppIcon } from '../common/SocialIcons';
import { useLanguage } from '../../context/LanguageContext';
import { buildWhatsAppUrl } from '../../config/site';

export const CtaBannerSection: React.FC = () => {
  const { t } = useLanguage();
  const { ctaBanner } = t.home;

  return (
    <section className="relative overflow-hidden bg-brand-red py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" aria-hidden="true" />
      <Container className="relative z-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-red-100">
                {ctaBanner.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {ctaBanner.title}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-red-50/95">
                {ctaBanner.subtitle}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>{ctaBanner.contactCta}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
              <Button
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
                size="lg"
                className="w-full border-white bg-white/10 hover:bg-white hover:text-brand-charcoal sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{ctaBanner.whatsappCta}</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
