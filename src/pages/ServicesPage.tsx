import React from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  UserCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { DirectionalArrow } from '../components/common/DirectionalArrow';
import { Reveal } from '../components/common/Reveal';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { CtaBannerSection } from '../components/home/CtaBannerSection';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppUrl } from '../config/site';
import type { ServiceId } from '../i18n/types';

const SERVICE_ICONS: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  rpo: UserCheck,
  'online-test-management': ClipboardCheck,
  'hr-outsourcing': Building2,
  'hr-consultancy': Briefcase,
  'other-hr-services': Layers,
  'food-and-beverage-supplies': UtensilsCrossed,
};

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  const { servicesPage } = t;
  usePageMeta(t.meta.services.title, t.meta.services.description);

  return (
    <>
      <PageHero
        eyebrow={servicesPage.heroEyebrow}
        title={servicesPage.heroTitle}
        subtitle={servicesPage.heroSubtitle}
      />

      {/* Quick Anchor Bar for All 5 Services */}
      <nav
        aria-label={servicesPage.quickNavLabel}
        className="border-b border-zinc-200 bg-brand-mist py-4"
      >
        <Container>
          <div className="flex flex-wrap items-center gap-2.5">
            {t.services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-[40px] items-center gap-2 border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-red hover:text-brand-red sm:text-sm"
              >
                <span className="font-bold text-brand-red">{service.number}</span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </div>
        </Container>
      </nav>

      {/* Detailed 5 Services Sections */}
      <div>
        {t.services.map((service, index) => {
          const Icon = SERVICE_ICONS[service.id];
          const isAlternate = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border-b border-zinc-200 py-16 sm:py-20 lg:py-24 ${
                isAlternate ? 'bg-brand-mist' : 'bg-white'
              }`}
            >
              <Container>
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                    {/* Left: Overview & Actions */}
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-4">
                        <div className="inline-flex h-13 w-13 items-center justify-center bg-brand-charcoal text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-red">
                            {service.number}
                          </span>
                          <h2 className="text-2xl font-bold text-brand-charcoal sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <div className="mt-5 h-[3px] w-14 bg-brand-red" aria-hidden="true" />

                      <p className="mt-5 text-base leading-relaxed text-zinc-700">
                        {service.description}
                      </p>

                      {/* Highlight Chips */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-brand-charcoal"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Button to={`/contact?service=${service.id}`} variant="primary" size="md">
                          <span>{servicesPage.inquireServiceCta}</span>
                          <DirectionalArrow className="h-4 w-4" />
                        </Button>

                        <Button
                          href={buildWhatsAppUrl(service.whatsappInquiry)}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="whatsapp"
                          size="md"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>{servicesPage.whatsappServiceCta}</span>
                        </Button>
                      </div>
                    </div>

                    {/* Right: Structured Deliverables Card */}
                    <div className="lg:col-span-6">
                      <div className="relative border border-zinc-200 border-s-4 border-s-brand-blue bg-white p-7 shadow-xs sm:p-8">
                        <h3 className="text-base font-bold tracking-wide uppercase text-brand-blue">
                          {service.deliverablesTitle}
                        </h3>
                        <ul className="mt-5 space-y-4">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <CheckCircle2
                                className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                                aria-hidden="true"
                              />
                              <span className="text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Verified Commercial Outsourcing Models Callout (Slide 18) under HR Outsourcing */}
                  {service.id === 'hr-outsourcing' && (
                    <div className="mt-12 border border-zinc-200 bg-brand-charcoal p-7 text-white sm:p-9">
                      <div className="max-w-3xl">
                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                          {servicesPage.outsourcingModelsTitle}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {servicesPage.outsourcingModelsSubtitle}
                        </p>
                      </div>

                      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                        {servicesPage.outsourcingModels.map((model) => (
                          <div
                            key={model.title}
                            className="border border-white/15 bg-white/[0.04] p-6"
                          >
                            <span className="inline-block bg-brand-red/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase text-red-300">
                              {model.badge}
                            </span>
                            <h4 className="mt-3 text-lg font-bold text-white">{model.title}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                              {model.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Reveal>
              </Container>
            </section>
          );
        })}
      </div>

      <CtaBannerSection />
    </>
  );
};
