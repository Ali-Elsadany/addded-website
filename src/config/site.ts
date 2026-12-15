/**
 * Central site configuration for ADDDED.
 * Update placeholder phone, WhatsApp, and email values here whenever final details are ready.
 */
export const SITE_CONFIG = {
  brandName: 'ADDDED',
  taglineEn: 'We Add Value',
  taglineAr: 'نضيف قيمة',
  domain: 'www.addded.net',
  websiteUrl: 'https://www.addded.net',
  foundedYear: 2019,

  // Official ADDDED contact details
  email: 'yasser.ossama@addded.net',
  // Additional recipient email(s) CC'd on every website inquiry
  inquiryCcEmails: ['abdelmoneim.effat@addded.net'] as string[],
  phones: [
    { display: '+20 128 890 3111', href: 'tel:+201288903111' },
    { display: '+20 122 398 7710', href: 'tel:+201223987710' },
  ],
  phoneDisplay: '+20 128 890 3111',
  phoneHref: 'tel:+201288903111',
  whatsappNumber: '201288903111',

  // Verified Cairo office address
  address: {
    en: '9 Saharig Al Miaah, Almazah, Heliopolis, Cairo Governorate 4461151, Egypt',
    ar: '٩ صهاريج المياه، ألماظة، مصر الجديدة، محافظة القاهرة ٤٤٦١١٥١، مصر',
    shortEn: 'Almazah, Heliopolis, Cairo, Egypt',
    shortAr: 'ألماظة، مصر الجديدة، القاهرة، مصر',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=9+Saharig+Al+Miaah,+Almazah,+Heliopolis,+Cairo+Governorate+4461151,+Egypt',
  },

  // Verified official social profiles
  socials: {
    facebook: 'https://www.facebook.com/Addded.value/',
    linkedin: 'https://www.linkedin.com/company/addded-for-hr-services/',
  },

  workingHours: {
    en: 'Sunday – Thursday: 9:00 AM – 5:00 PM (Cairo Time)',
    ar: 'الأحد – الخميس: ٩:٠٠ صباحاً – ٥:٠٠ مساءً (بتوقيت القاهرة)',
  },

  // Verified Success Journey Partners from ADDDED Company Presentation (Slide 19)
  partners: [
    { name: 'MAERSK', categoryEn: 'Global Logistics', categoryAr: 'اللوجستيات العالمية' },
    { name: 'DP WORLD', categoryEn: 'Ports & Logistics', categoryAr: 'الموانئ واللوجستيات' },
    {
      name: 'Red Sea Gateway Terminal',
      categoryEn: 'Terminal Operations',
      categoryAr: 'تشغيل المحطات',
    },
    {
      name: 'Egyptian Drilling Company (EDC)',
      categoryEn: 'Energy & Drilling',
      categoryAr: 'الطاقة والحفر',
    },
    {
      name: 'NOSPCO',
      categoryEn: 'Petroleum Sector',
      categoryAr: 'قطاع البترول',
    },
    {
      name: 'SDF Oilwell Technology',
      categoryEn: 'Oilfield Services',
      categoryAr: 'خدمات حقول النفط',
    },
    { name: 'DMG MORI', categoryEn: 'Industrial Manufacturing', categoryAr: 'التصنيع الصناعي' },
    { name: 'ACME SAICO', categoryEn: 'Industrial & Logistics', categoryAr: 'الصناعة واللوجستيات' },
    { name: 'PROBOX', categoryEn: 'Maritime Advisory', categoryAr: 'الاستشارات البحرية' },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
