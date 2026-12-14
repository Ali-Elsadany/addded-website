import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { AdddedLogo } from '../common/AdddedLogo';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { SocialLinks, WhatsAppIcon } from '../common/SocialIcons';
import { useLanguage } from '../../context/LanguageContext';
import { buildWhatsAppUrl, SITE_CONFIG } from '../../config/site';

export const Navbar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/services', label: t.nav.services, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 shadow-sm backdrop-blur-md border-b border-zinc-200/80'
          : 'bg-white border-b border-zinc-200/60'
      }`}
    >
      {/* Signature Slide 1 vibrant crimson top accent bar */}
      <div className="h-[3px] w-full bg-brand-red" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:bg-brand-charcoal focus:px-4 focus:py-2 focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Container>
        <div className="flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
          {/* Brand Logo */}
          <Link
            to="/"
            className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
            aria-label="ADDDED Home"
          >
            <AdddedLogo variant="color" size="responsive" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-brand-red'
                      : 'text-brand-charcoal hover:text-brand-red'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute inset-x-4 bottom-0 h-[2.5px] bg-brand-red"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLangLabel}
              className="inline-flex min-h-[42px] items-center gap-2 border border-zinc-300 bg-zinc-50 px-3.5 text-sm font-semibold text-brand-charcoal transition-colors duration-200 hover:border-brand-blue hover:bg-brand-blue-light hover:text-brand-blue cursor-pointer"
            >
              <Globe className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              <span>{t.nav.switchLangShort}</span>
            </button>

            <Button to="/contact" variant="primary" size="sm">
              {t.nav.cta}
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLangLabel}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-zinc-300 bg-zinc-50 px-3 text-xs font-bold text-brand-charcoal transition-colors hover:border-brand-blue hover:text-brand-blue cursor-pointer"
            >
              <Globe className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              <span>{t.nav.switchLangShort}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center border border-zinc-300 text-brand-charcoal transition-colors hover:border-brand-red hover:text-brand-red cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-zinc-200 bg-brand-charcoal text-white shadow-xl lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[52px] items-center justify-between text-base font-semibold transition-colors ${
                      isActive ? 'text-red-400' : 'text-white hover:text-red-300'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span
                    className="h-1.5 w-1.5 bg-brand-red"
                    aria-hidden="true"
                  />
                </NavLink>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/15 pt-5">
              <Button
                to="/contact"
                variant="primary"
                size="md"
                onClick={() => setMenuOpen(false)}
                className="w-full"
              >
                {t.nav.cta}
              </Button>
              <Button
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                className="w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.whatsapp.chatWithUs}</span>
              </Button>
              <SocialLinks variant="dark" className="justify-center pt-1" />
              <p className="pt-1 text-center text-xs text-zinc-400">
                {language === 'ar' ? SITE_CONFIG.address.shortAr : SITE_CONFIG.address.shortEn}
              </p>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};
