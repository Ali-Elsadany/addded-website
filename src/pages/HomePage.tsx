import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { WhyAdddedSection } from '../components/home/WhyAdddedSection';
import { AboutPreviewSection } from '../components/home/AboutPreviewSection';
import { ApproachSection } from '../components/home/ApproachSection';
import { PartnersSection } from '../components/home/PartnersSection';
import { CtaBannerSection } from '../components/home/CtaBannerSection';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  usePageMeta(t.meta.home.title, t.meta.home.description);

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyAdddedSection />
      <AboutPreviewSection />
      <ApproachSection />
      <PartnersSection />
      <CtaBannerSection />
    </>
  );
};
