import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { AdddedLogo } from '../common/AdddedLogo';
import { Container } from '../common/Container';
import { SocialLinks, WhatsAppIcon } from '../common/SocialIcons';
import { useLanguage } from '../../context/LanguageContext';
import { buildWhatsAppUrl, SITE_CONFIG } from '../../config/site';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="site-footer" className="border-t border-zinc-200 bg-white text-brand-charcoal">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="ADDDED Home">
              <AdddedLogo variant="color" size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600">
              {t.footer.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-brand-blue">
              <span className="inline-block h-2 w-2 bg-brand-red" aria-hidden="true" />
              <span>{SITE_CONFIG.domain}</span>
            </div>

            <SocialLinks className="mt-5" />
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider uppercase text-brand-charcoal">
              {t.footer.quickLinksTitle}
            </h3>
            <div className="mt-2 h-[2px] w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex py-0.5 text-zinc-600 transition-colors hover:text-brand-red"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex py-0.5 text-zinc-600 transition-colors hover:text-brand-red"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="inline-flex py-0.5 text-zinc-600 transition-colors hover:text-brand-red"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex py-0.5 text-zinc-600 transition-colors hover:text-brand-red"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider uppercase text-brand-charcoal">
              {t.footer.servicesTitle}
            </h3>
            <div className="mt-2 h-[2px] w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-sm">
              {t.services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex py-0.5 text-zinc-600 transition-colors hover:text-brand-red"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Cairo Location */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider uppercase text-brand-charcoal">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-2 h-[2px] w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-5 space-y-3.5 text-sm text-zinc-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-brand-charcoal"
                >
                  {language === 'ar' ? SITE_CONFIG.address.ar : SITE_CONFIG.address.en}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <div className="flex flex-col gap-1" dir="ltr">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors hover:text-brand-charcoal"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  {SITE_CONFIG.inquiryCcEmails.map((ccEmail) => (
                    <a
                      key={ccEmail}
                      href={`mailto:${ccEmail}`}
                      className="transition-colors hover:text-brand-charcoal"
                    >
                      {ccEmail}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <div className="flex flex-col gap-1" dir="ltr">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition-colors hover:text-brand-charcoal"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#15803D] px-4 py-2 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#166534]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.whatsapp.chatWithUs}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Legal & Signature Presentation Footer Rule */}
      <div className="border-t border-zinc-200 bg-zinc-50">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {currentYear} <strong className="font-semibold text-brand-charcoal">ADDDED</strong>.{' '}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-brand-blue">
              {language === 'ar' ? SITE_CONFIG.taglineAr : SITE_CONFIG.taglineEn}
            </span>
            <span className="text-zinc-300" aria-hidden="true">
              |
            </span>
            <span>{t.footer.cairoLabel}</span>
          </div>
        </Container>
        <div className="h-[4px] w-full bg-brand-red" aria-hidden="true" />
      </div>
    </footer>
  );
};
