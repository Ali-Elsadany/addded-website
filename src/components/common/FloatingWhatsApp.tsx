import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppUrl } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';

interface FloatingWhatsAppProps {
  message?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ message }) => {
  const { t } = useLanguage();
  const [hiddenNearFooter, setHiddenNearFooter] = useState(false);
  const href = buildWhatsAppUrl(message ?? t.whatsapp.defaultMessage);

  useEffect(() => {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHiddenNearFooter(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingLabel}
      aria-hidden={hiddenNearFooter}
      tabIndex={hiddenNearFooter ? -1 : 0}
      className={`group fixed bottom-5 end-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#15803D] px-3.5 text-white shadow-lg ring-1 ring-black/10 transition-all duration-200 hover:scale-[1.03] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:h-13 sm:px-4 ${
        hiddenNearFooter ? 'pointer-events-none translate-y-3 opacity-0' : 'opacity-100'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline">{t.whatsapp.floatingLabel}</span>
    </a>
  );
};
