import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { DirectionalArrow } from '../common/DirectionalArrow';
import { AdddedLogo } from '../common/AdddedLogo';
import { WhatsAppIcon } from '../common/SocialIcons';
import { useLanguage } from '../../context/LanguageContext';
import { buildWhatsAppUrl } from '../../config/site';

export const HeroSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const slides = t.home.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[activeIndex];
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.defaultMessage);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ADDDED Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-brand-charcoal text-white"
    >
      {/* Subtle architectural grid & Slide 1 inspired crimson/royal atmospheric depth */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 end-0 h-[460px] w-[460px] rounded-full bg-brand-red/18 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 start-0 h-[360px] w-[360px] rounded-full bg-brand-blue/25 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-24 xl:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left (Start) Editorial Headline & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-[0.16em] uppercase text-zinc-200">
              <span className="h-2 w-2 bg-brand-red" aria-hidden="true" />
              <span>{currentSlide.eyebrow}</span>
            </div>

            <div key={currentSlide.id} className="mt-6 transition-opacity duration-500">
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                {currentSlide.title}{' '}
                <span className="text-brand-red">{currentSlide.accentWord}</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {currentSlide.subtitle}
              </p>
            </div>

            {/* Action CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button to={currentSlide.primaryCtaTo} variant="primary" size="lg">
                <span>{currentSlide.primaryCtaLabel}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>

              {activeIndex === 0 ? (
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineLight"
                  size="lg"
                >
                  <WhatsAppIcon className="h-4 w-4 text-green-400" />
                  <span>{currentSlide.secondaryCtaLabel}</span>
                </Button>
              ) : (
                <Button to="/contact" variant="outlineLight" size="lg">
                  <span>{currentSlide.secondaryCtaLabel}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Carousel Controls — zero overflow, accessible 44px touch targets */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t.home.heroSlideLabels.previous}
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t.home.heroSlideLabels.next}
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${t.home.heroSlideLabels.goToSlide} ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className="flex h-11 items-center px-1 cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 transition-all duration-300 ${
                          isActive ? 'w-10 bg-brand-red' : 'w-5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right (End) Executive Brand Panel echoing Slide 1 progressive growth visual & Slide 4 white logo */}
          <div className="lg:col-span-5">
            <div className="relative border border-white/15 bg-brand-graphite/80 p-7 backdrop-blur-sm sm:p-9">
              {/* Top crimson corner rule */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-brand-red" aria-hidden="true" />

              {/* White Monochrome ADDDED Logo */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                <AdddedLogo variant="white" size="md" />
                <span className="border border-brand-red/50 bg-brand-red/15 px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-red-300">
                  EST. 2019
                </span>
              </div>

              {/* Progressive Value Meter inspired by Slide 1's 4-stage monochrome-to-crimson tree progression */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-zinc-400">
                  <span>{t.nav.services}</span>
                  <span className="text-brand-red">01 — 0{t.services.length}</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {t.services.map((service, index) => (
                    <li key={service.id}>
                      <Link
                        to={`/services#${service.id}`}
                        className="group flex items-center justify-between gap-3 border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm transition-all duration-200 hover:border-brand-red/60 hover:bg-white/[0.07]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-xs font-bold text-brand-red">
                            {service.number}
                          </span>
                          <span className="font-medium text-zinc-100 group-hover:text-white">
                            {service.shortTitle}
                          </span>
                        </span>
                        {/* Slide 1 progressive red fill bar */}
                        <span
                          className="hidden h-1.5 w-12 overflow-hidden bg-white/15 sm:block"
                          aria-hidden="true"
                        >
                          <span
                            className="block h-full bg-brand-red transition-all duration-300 group-hover:w-full"
                            style={{ width: `${Math.round(((index + 1) / t.services.length) * 100)}%` }}
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Signature Slide 1 Smoke-Gray Bottom Band with Centered "WE ADD VALUE" + Crimson Underline */}
      <div className="relative z-10 border-t border-white/10 bg-zinc-700/65 backdrop-blur-sm">
        <Container className="flex flex-col items-center justify-center py-3.5 text-center">
          <span className="text-xs font-bold tracking-[0.26em] uppercase text-white sm:text-sm">
            {t.home.brandBarTagline}
          </span>
          <span className="mt-1.5 block h-[3px] w-24 bg-brand-red" aria-hidden="true" />
        </Container>
      </div>
    </section>
  );
};
