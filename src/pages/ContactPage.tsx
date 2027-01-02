import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildGeneralWhatsAppUrl, COMPANY } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();

  usePageMeta({
    titleEn: t.contact.heading,
    titleUr: t.contact.heading,
    descriptionEn: `${t.contact.subheading} ${COMPANY.addressFull}`,
    descriptionUr: `${t.contact.subheading} ${COMPANY.addressFull}`,
    lang,
  });

  return (
    <div className="min-h-screen bg-steel-50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="rounded-3xl bg-navy p-8 text-white shadow-industrial-lg lg:col-span-7 sm:p-10">
            <h1 className="font-display text-3xl font-extrabold">{t.contact.heading}</h1>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">{t.contact.subheading}</p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-safety" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-400">
                    {t.home.phoneLabel}
                  </div>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-1 block text-2xl font-extrabold text-white hover:text-safety ltr-keep"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-safety" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-400">
                    {t.home.emailLabel}
                  </div>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-white hover:text-safety ltr-keep"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-safety" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-400">
                    {t.home.addressLabel}
                  </div>
                  <p className="mt-1 text-sm text-steel-200 ltr-keep">{COMPANY.addressFull}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-whatsapp-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.chatWhatsapp}</span>
              </a>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/20 hover:bg-white/20"
              >
                <span>{t.contact.seeRacks}</span>
              </Link>
            </div>
          </div>

          {/* Quick Quotation Checklist */}
          <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-navy">
              {t.contact.quickPriceTitle}
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-steel-700">
              {t.contact.quickPriceItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-steel-100 pt-5">
              <Link
                to="/configurator"
                className="flex w-full items-center justify-center rounded-xl bg-safety px-4 py-3 text-sm font-bold text-white shadow transition hover:bg-safety-dark"
              >
                {t.hero.ctaConfigurator}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
