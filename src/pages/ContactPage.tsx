import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { SocialLinks, WhatsAppIcon } from '../components/common/SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { contactPage } = t;
  const [searchParams] = useSearchParams();
  usePageMeta(t.meta.contact.title, t.meta.contact.description);

  const initialServiceParam = searchParams.get('service') ?? '';

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: initialServiceParam,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    const param = searchParams.get('service');
    if (param && t.services.some((s) => s.id === param)) {
      setForm((prev) => ({ ...prev, service: param }));
    }
  }, [searchParams, t.services]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = contactPage.validation.nameRequired;
    if (!form.email.trim()) {
      next.email = contactPage.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = contactPage.validation.emailInvalid;
    }
    if (!form.service) next.service = contactPage.validation.serviceRequired;
    if (!form.message.trim()) next.message = contactPage.validation.messageRequired;
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Silent spam trap
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: selectedServiceLabel,
          message: form.message.trim(),
          language,
          _honey: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.code === 'MAIL_NOT_CONFIGURED' && data.error) {
          setSubmitError(data.error);
          return;
        }
        throw new Error(data?.error || `HTTP ${response.status}`);
      }

      setSubmitted(true);
    } catch {
      setSubmitError(contactPage.errorFallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedServiceLabel =
    t.services.find((s) => s.id === form.service)?.title ?? form.service;

  const formattedWhatsappSummary =
    language === 'ar'
      ? `مرحباً فريق ADDDED،\nالاسم: ${form.name}\nالشركة: ${form.company || '-'}\nالبريد الإلكتروني: ${form.email}\nالهاتف: ${form.phone || '-'}\nالخدمة المطلوبة: ${selectedServiceLabel}\nالتفاصيل: ${form.message}`
      : `Hello ADDDED team,\nName: ${form.name}\nCompany: ${form.company || '-'}\nEmail: ${form.email}\nPhone: ${form.phone || '-'}\nService: ${selectedServiceLabel}\nMessage: ${form.message}`;

  const mailtoCc =
    SITE_CONFIG.inquiryCcEmails.length > 0
      ? `&cc=${encodeURIComponent(SITE_CONFIG.inquiryCcEmails.join(','))}`
      : '';
  const formattedMailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `ADDDED Website Inquiry — ${selectedServiceLabel || 'General'}`
  )}${mailtoCc}&body=${encodeURIComponent(formattedWhatsappSummary)}`;

  const resetForm = () => {
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setHoneypot('');
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        eyebrow={contactPage.heroEyebrow}
        title={contactPage.heroTitle}
        subtitle={contactPage.heroSubtitle}
      />

      <section className="bg-brand-mist py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Start Column: Contact Information & Direct WhatsApp */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="border border-zinc-200 bg-white p-7 sm:p-8">
                <h2 className="text-2xl font-bold text-brand-charcoal">{contactPage.infoTitle}</h2>
                <div className="mt-3 h-[3px] w-12 bg-brand-red" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {contactPage.infoSubtitle}
                </p>

                <ul className="mt-7 space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-brand-mist text-brand-red">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-500">
                        {contactPage.addressLabel}
                      </h3>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-brand-charcoal">
                        {language === 'ar' ? SITE_CONFIG.address.ar : SITE_CONFIG.address.en}
                      </p>
                      <a
                        href={SITE_CONFIG.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-red"
                      >
                        <span>{contactPage.openInMaps}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-brand-mist text-brand-red">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-500">
                        {contactPage.emailLabel}
                      </h3>
                      <div className="mt-1 flex flex-col gap-1" dir="ltr">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="inline-block text-sm font-semibold text-brand-charcoal hover:text-brand-red"
                        >
                          {SITE_CONFIG.email}
                        </a>
                        {SITE_CONFIG.inquiryCcEmails.map((ccEmail) => (
                          <a
                            key={ccEmail}
                            href={`mailto:${ccEmail}`}
                            className="inline-block text-sm font-semibold text-brand-charcoal hover:text-brand-red"
                          >
                            {ccEmail}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-brand-mist text-brand-red">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-500">
                        {contactPage.phoneLabel}
                      </h3>
                      <div className="mt-1 flex flex-col gap-1" dir="ltr">
                        {SITE_CONFIG.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="inline-block text-sm font-semibold text-brand-charcoal hover:text-brand-red"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-brand-mist text-brand-red">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-500">
                        {contactPage.hoursLabel}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-brand-charcoal">
                        {language === 'ar'
                          ? SITE_CONFIG.workingHours.ar
                          : SITE_CONFIG.workingHours.en}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-zinc-200 pt-6">
                  <SocialLinks />
                </div>
              </div>

              {/* Instant WhatsApp Consultation Box */}
              <div className="relative border border-zinc-200 bg-brand-charcoal p-7 text-white sm:p-8">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#15803D]" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <WhatsAppIcon className="h-6 w-6 text-green-400" />
                  <h3 className="text-lg font-bold text-white">
                    {contactPage.directWhatsappTitle}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {contactPage.directWhatsappBody}
                </p>
                <div className="mt-5">
                  <Button
                    href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="md"
                    className="w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{contactPage.directWhatsappBtn}</span>
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* End Column: Inquiry Form */}
            <Reveal delayMs={100} className="lg:col-span-7">
              <div className="relative border border-zinc-200 bg-white p-7 sm:p-9 lg:p-10">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-brand-red" aria-hidden="true" />

                <h2 className="text-2xl font-bold text-brand-charcoal">{contactPage.formTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {contactPage.formSubtitle}
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-8 border border-green-200 bg-green-50 p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-green-800">
                      <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <h3 className="text-lg font-bold">{contactPage.successTitle}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-green-900/80 sm:text-base">
                      {contactPage.successBody}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button
                        href={buildWhatsAppUrl(formattedWhatsappSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="whatsapp"
                        size="md"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>{contactPage.sendViaWhatsappBtn}</span>
                      </Button>
                      <Button href={formattedMailtoHref} variant="primary" size="md">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{contactPage.sendViaEmailBtn}</span>
                      </Button>
                      <Button variant="outlineDark" size="md" onClick={resetForm}>
                        {contactPage.sendAnotherBtn}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {/* Honeypot field for spam bots */}
                    <input
                      type="text"
                      name="_honey"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {submitError && (
                      <div
                        role="alert"
                        className="border border-brand-red-border bg-brand-red-light p-4 text-sm text-brand-charcoal"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle
                            className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-medium">{submitError}</p>
                            <div className="mt-3 flex flex-wrap gap-2.5">
                              <Button href={formattedMailtoHref} variant="primary" size="sm">
                                <Mail className="h-4 w-4" aria-hidden="true" />
                                <span>{contactPage.sendViaEmailBtn}</span>
                              </Button>
                              <Button
                                href={buildWhatsAppUrl(formattedWhatsappSummary)}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="whatsapp"
                                size="sm"
                              >
                                <WhatsAppIcon className="h-4 w-4" />
                                <span>{contactPage.sendViaWhatsappBtn}</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-brand-charcoal"
                        >
                          {contactPage.fields.name} <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder={contactPage.fields.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 w-full min-h-[46px] border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-zinc-400 focus:border-brand-red focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-brand-red">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-sm font-semibold text-brand-charcoal"
                        >
                          {contactPage.fields.company}
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          value={form.company}
                          onChange={handleChange}
                          placeholder={contactPage.fields.companyPlaceholder}
                          className="mt-1.5 w-full min-h-[46px] border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-zinc-400 focus:border-brand-red focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-brand-charcoal"
                        >
                          {contactPage.fields.email} <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          dir="ltr"
                          value={form.email}
                          onChange={handleChange}
                          placeholder={contactPage.fields.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          className="mt-1.5 w-full min-h-[46px] border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-zinc-400 focus:border-brand-red focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-brand-red">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-brand-charcoal"
                        >
                          {contactPage.fields.phone}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          dir="ltr"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder={contactPage.fields.phonePlaceholder}
                          className="mt-1.5 w-full min-h-[46px] border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-zinc-400 focus:border-brand-red focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-brand-charcoal"
                      >
                        {contactPage.fields.service} <span className="text-brand-red">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        className="mt-1.5 w-full min-h-[46px] border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-brand-red focus:outline-none"
                      >
                        <option value="">{contactPage.fields.servicePlaceholder}</option>
                        {t.services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-brand-charcoal"
                      >
                        {contactPage.fields.message} <span className="text-brand-red">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder={contactPage.fields.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-zinc-400 focus:border-brand-red focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-brand-red">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                      >
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>
                          {isSubmitting ? contactPage.submittingBtn : contactPage.submitBtn}
                        </span>
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
};
