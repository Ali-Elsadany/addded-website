import React from 'react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';

interface IconProps {
  className?: string;
}

export const FacebookIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.5 21v-7.5h2.52l.38-2.95H13.5V8.67c0-.85.24-1.43 1.46-1.43h1.56V4.6a21.2 21.2 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.89v2.18H7.92v2.95h2.54V21h3.04Z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3C4.14 3 3.25 3.89 3.25 5C3.25 6.1 4.14 7 5.25 7C6.35 7 7.25 6.1 7.25 5C7.25 3.89 6.35 3 5.25 3ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.08c-.24.69-1.42 1.32-1.97 1.4-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.41Z" />
  </svg>
);

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'light',
  className = '',
}) => {
  const { t, language } = useLanguage();
  const isDark = variant === 'dark';

  const baseClasses = isDark
    ? 'inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-zinc-200 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red'
    : 'inline-flex h-11 w-11 items-center justify-center border border-zinc-200 bg-zinc-50 text-brand-charcoal transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red';

  const items = [
    {
      name: 'Facebook',
      label: language === 'ar' ? 'صفحة ADDDED على فيسبوك' : 'ADDDED on Facebook',
      href: SITE_CONFIG.socials.facebook,
      icon: FacebookIcon,
      hoverClass: 'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white',
    },
    {
      name: 'LinkedIn',
      label: language === 'ar' ? 'صفحة ADDDED على لينكدإن' : 'ADDDED on LinkedIn',
      href: SITE_CONFIG.socials.linkedin,
      icon: LinkedInIcon,
      hoverClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white',
    },
    {
      name: 'WhatsApp',
      label: language === 'ar' ? 'تواصل مع ADDDED عبر واتساب' : 'Chat with ADDDED on WhatsApp',
      href: buildWhatsAppUrl(t.whatsapp.defaultMessage),
      icon: WhatsAppIcon,
      hoverClass: 'hover:border-[#15803D] hover:bg-[#15803D] hover:text-white',
    },
  ];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.name}
            className={`${baseClasses} ${item.hoverClass}`}
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      })}
    </div>
  );
};
