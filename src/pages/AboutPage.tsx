import React from 'react';
import { Compass, Sparkles, Target } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/common/Reveal';
import { AdddedLogo } from '../components/common/AdddedLogo';
import { PartnersSection } from '../components/home/PartnersSection';
import { CtaBannerSection } from '../components/home/CtaBannerSection';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const { aboutPage } = t;
  usePageMeta(t.meta.about.title, t.meta.about.description);

  return (
    <>
      <PageHero
        eyebrow={aboutPage.heroEyebrow}
        title={aboutPage.heroTitle}
        subtitle={aboutPage.heroSubtitle}
      />

      {/* Background & Brief + Our Name Story (Slide 2 Verified Content) */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <div className="border-s-4 border-brand-blue ps-5">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-brand-red">
                  {aboutPage.backgroundEyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-brand-charcoal sm:text-3xl">
                  {aboutPage.backgroundTitle}
                </h2>
              </div>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600">
                {aboutPage.backgroundParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* The Triple "D" Brand Story Card */}
            <Reveal delayMs={100} className="lg:col-span-5">
              <div className="relative border border-zinc-200 bg-brand-mist p-7 sm:p-9">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-brand-red" aria-hidden="true" />
                <AdddedLogo variant="color" size="sm" />
                <p className="mt-6 text-xs font-bold tracking-[0.18em] uppercase text-brand-blue">
                  {aboutPage.nameStoryEyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold text-brand-charcoal">
                  {aboutPage.nameStoryTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  {aboutPage.nameStoryBody}
                </p>
                <div className="mt-6 flex items-center gap-2 border-t border-zinc-200 pt-4 text-xs font-bold tracking-[0.2em] uppercase text-brand-red">
                  <span className="h-2 w-2 bg-brand-blue" aria-hidden="true" />
                  <span>EST. 2019 • WE ADD VALUE</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Vision, Statement & Objective (Slides 2–3 Verified Content) */}
      <section className="border-y border-zinc-200 bg-brand-charcoal py-20 text-white sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Reveal className="h-full">
              <article className="flex h-full flex-col border border-white/15 bg-brand-graphite/80 p-7 sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-brand-red text-white">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">{aboutPage.visionTitle}</h2>
                <div className="mt-3 h-[2px] w-10 bg-brand-red" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {aboutPage.visionBody}
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={80} className="h-full">
              <article className="flex h-full flex-col border border-white/15 bg-brand-graphite/80 p-7 sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-brand-blue text-white">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">{aboutPage.statementTitle}</h2>
                <div className="mt-3 h-[2px] w-10 bg-brand-red" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {aboutPage.statementBody}
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={160} className="h-full">
              <article className="flex h-full flex-col border border-brand-red/50 bg-brand-graphite/95 p-7 sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-brand-red text-white">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">{aboutPage.objectiveTitle}</h2>
                <div className="mt-3 h-[2px] w-10 bg-brand-red" aria-hidden="true" />
                <p className="mt-4 text-lg font-bold leading-relaxed text-white">
                  {aboutPage.objectiveBody}
                </p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5 Core Values (Slide 3 Verified Content) */}
      <section className="border-b border-zinc-200 bg-brand-mist py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={aboutPage.valuesEyebrow}
              title={aboutPage.valuesTitle}
              subtitle={aboutPage.valuesSubtitle}
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.coreValues.map((value, idx) => (
              <Reveal key={value.title} delayMs={idx * 60} className="h-full">
                <article className="group flex h-full flex-col border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-red/50 hover:shadow-md">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-brand-blue text-sm font-extrabold text-white transition-colors group-hover:bg-brand-red">
                    {value.letter}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-charcoal">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{value.motto}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Verified Partners */}
      <PartnersSection
        eyebrow={aboutPage.partnersEyebrow}
        title={aboutPage.partnersTitle}
        compact
      />

      <CtaBannerSection />
    </>
  );
};
