export type Language = 'en' | 'ar';

export type ServiceId =
  | 'rpo'
  | 'online-test-management'
  | 'hr-outsourcing'
  | 'hr-consultancy'
  | 'other-hr-services'
  | 'food-and-beverage-supplies';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  deliverablesTitle: string;
  deliverables: string[];
  whatsappInquiry: string;
}

export interface CoreValueItem {
  letter: string;
  title: string;
  motto: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  accentWord: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaTo: string;
  secondaryCtaLabel: string;
}

export interface TranslationDictionary {
  meta: {
    home: { title: string; description: string };
    about: { title: string; description: string };
    services: { title: string; description: string };
    contact: { title: string; description: string };
  };
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    cta: string;
    switchLangLabel: string;
    switchLangShort: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  whatsapp: {
    floatingLabel: string;
    defaultMessage: string;
    chatWithUs: string;
  };
  home: {
    heroSlides: HeroSlide[];
    heroSlideLabels: {
      previous: string;
      next: string;
      goToSlide: string;
    };
    brandBarTagline: string;
    servicesSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      learnMore: string;
      viewAllCta: string;
    };
    whySection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pillars: {
        title: string;
        description: string;
      }[];
      cta: string;
    };
    aboutPreview: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      visionLabel: string;
      visionText: string;
      objectiveLabel: string;
      objectiveText: string;
      aboutCta: string;
      servicesCta: string;
      pillarsTitle: string;
      pillars: { label: string; detail: string }[];
    };
    approachSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: {
        number: string;
        title: string;
        description: string;
      }[];
    };
    partnersSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    ctaBanner: {
      eyebrow: string;
      title: string;
      subtitle: string;
      contactCta: string;
      whatsappCta: string;
    };
  };
  services: ServiceItem[];
  coreValues: CoreValueItem[];
  aboutPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    backgroundEyebrow: string;
    backgroundTitle: string;
    backgroundParagraphs: string[];
    nameStoryEyebrow: string;
    nameStoryTitle: string;
    nameStoryBody: string;
    visionTitle: string;
    visionBody: string;
    statementTitle: string;
    statementBody: string;
    objectiveTitle: string;
    objectiveBody: string;
    valuesEyebrow: string;
    valuesTitle: string;
    valuesSubtitle: string;
    partnersEyebrow: string;
    partnersTitle: string;
  };
  servicesPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    quickNavLabel: string;
    inquireServiceCta: string;
    whatsappServiceCta: string;
    outsourcingModelsTitle: string;
    outsourcingModelsSubtitle: string;
    outsourcingModels: {
      badge: string;
      title: string;
      description: string;
    }[];
  };
  contactPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    infoTitle: string;
    infoSubtitle: string;
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    openInMaps: string;
    directWhatsappTitle: string;
    directWhatsappBody: string;
    directWhatsappBtn: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      serviceRequired: string;
      messageRequired: string;
    };
    submitBtn: string;
    submittingBtn: string;
    sendViaWhatsappBtn: string;
    sendViaEmailBtn: string;
    successTitle: string;
    successBody: string;
    errorFallback: string;
    sendAnotherBtn: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    cairoLabel: string;
  };
}
