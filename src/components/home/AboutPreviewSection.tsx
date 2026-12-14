import React from 'react';
import { CheckCircle2, Compass, Target } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { DirectionalArrow } from '../common/DirectionalArrow';
import { AdddedLogo } from '../common/AdddedLogo';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export const AboutPreviewSection: React.FC = () => {
  const { t } = useLanguage();
  const { aboutPreview } = t.home;

  return (
    <section
      id="about-preview"
      className="relative overflow-hidden bg-brand-charcoal py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 start-1/3 h-80 w-80 rounded-full bg-brand-red/15 blur-[110px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Verified ADDDED Narrative */}
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow={aboutPreview.eyebrow}
              title={aboutPreview.title}
              align="start"
              theme="dark"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
              {aboutPreview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-red-400">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{aboutPreview.visionLabel}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                  {aboutPreview.visionText}
                </p>
              </div>

              <div className="border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-red-400">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>{aboutPreview.objectiveLabel}</span>
                </div>
                <p className="mt-2.5 text-sm font-semibold leading-relaxed text-white">
                  {aboutPreview.objectiveText}
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button to="/about" variant="primary" size="lg">
                <span>{aboutPreview.aboutCta}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
              <Button to="/services" variant="outlineLight" size="lg">
                <span>{aboutPreview.servicesCta}</span>
              </Button>
            </div>
          </Reveal>

          {/* Right: Structured Editorial Card */}
          <Reveal delayMs={120} className="lg:col-span-5">
            <div className="relative border border-white/15 bg-brand-graphite/90 p-7 sm:p-9">
              <div className="absolute inset-x-0 top-0 h-[3px] bg-brand-red" aria-hidden="true" />

              <div className="border-b border-white/10 pb-6">
                <AdddedLogo variant="white" size="sm" />
                <h3 className="mt-5 text-lg font-bold text-white">
                  {aboutPreview.pillarsTitle}
                </h3>
              </div>

              <ul className="mt-6 space-y-5">
                {aboutPreview.pillars.map((pillar) => (
                  <li key={pillar.label} className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-bold text-white">{pillar.label}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Core Values Chips */}
              <div className="mt-7 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {t.coreValues.map((val) => (
                    <span
                      key={val.title}
                      className="border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-200"
                    >
                      {val.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
