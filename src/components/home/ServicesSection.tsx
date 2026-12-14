import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Layers,
  UserCheck,
} from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { DirectionalArrow } from '../common/DirectionalArrow';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import type { ServiceId } from '../../i18n/types';

const SERVICE_ICONS: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  rpo: UserCheck,
  'online-test-management': ClipboardCheck,
  'hr-outsourcing': Building2,
  'hr-consultancy': Briefcase,
  'other-hr-services': Layers,
};

export const ServicesSection: React.FC = () => {
  const { t } = useLanguage();
  const topRow = t.services.slice(0, 3);
  const bottomRow = t.services.slice(3, 5);

  const renderCard = (service: (typeof t.services)[number], idx: number) => {
    const Icon = SERVICE_ICONS[service.id];
    return (
      <Reveal key={service.id} delayMs={idx * 70} className="h-full">
        <article className="group relative flex h-full flex-col border border-zinc-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/50 hover:shadow-lg sm:p-8">
          {/* Top crimson accent strip on hover */}
          <div
            className="absolute inset-x-0 top-0 h-[3px] bg-brand-blue transition-colors duration-300 group-hover:bg-brand-red"
            aria-hidden="true"
          />

          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex h-12 w-12 items-center justify-center bg-brand-mist text-brand-blue transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-zinc-200 transition-colors duration-300 group-hover:text-brand-red/30">
              {service.number}
            </span>
          </div>

          <h3 className="mt-6 text-xl font-bold leading-snug text-brand-charcoal">
            {service.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
            {service.summary}
          </p>

          <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-700 sm:text-sm">
            {service.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand-red"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-2">
            <Link
              to={`/services#${service.id}`}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-brand-red transition-colors hover:text-brand-blue"
            >
              <span>{t.home.servicesSection.learnMore}</span>
              <DirectionalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <section
      id="services"
      className="relative border-b border-zinc-200 bg-brand-mist py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-70" aria-hidden="true" />
      <Container className="relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow={t.home.servicesSection.eyebrow}
            title={t.home.servicesSection.title}
            subtitle={t.home.servicesSection.subtitle}
          />
        </Reveal>

        {/* Balanced 3 + 2 desktop grid for the 5 services */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topRow.map((service, idx) => renderCard(service, idx))}
        </div>

        <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {bottomRow.map((service, idx) => renderCard(service, idx + 3))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button to="/services" variant="secondary" size="lg">
            <span>{t.home.servicesSection.viewAllCta}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
};
