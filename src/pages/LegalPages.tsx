import React from 'react';
import { COMPANY } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

function formatTemplate(
  text: string,
  values: Record<string, string>
): React.ReactNode {
  const parts = text.split(/(\{phone\}|\{email\})/g);
  return parts.map((part, idx) => {
    const value = values[part];
    if (value) {
      if (part === '{email}') {
        return (
          <a
            key={idx}
            href={`mailto:${COMPANY.email}`}
            className="font-semibold text-safety underline ltr-keep"
          >
            {COMPANY.email}
          </a>
        );
      }
      return (
        <strong key={idx} className="ltr-keep">
          {COMPANY.phoneDisplay}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const PrivacyPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const l = t.legal;

  usePageMeta({
    titleEn: l.privacyTitle,
    titleUr: l.privacyTitle,
    descriptionEn: l.privacyDraftText,
    descriptionUr: l.privacyDraftText,
    lang,
  });

  return (
    <div className={`min-h-screen bg-steel-50 py-12 ${lang === 'en' ? 'ltr-keep' : ''}`}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-navy">{l.privacyTitle}</h1>
          <div className="mt-4 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
            <strong>{l.privacyDraftPrefix}</strong> {formatTemplate(l.privacyDraftText, {})}
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-steel-700">
            <section>
              <h2 className="font-bold text-navy">{l.privacyCollectTitle}</h2>
              <p className="mt-1">{l.privacyCollectText}</p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.privacyWhatsappTitle}</h2>
              <p className="mt-1">
                {formatTemplate(l.privacyWhatsappText, { phone: COMPANY.phoneDisplay })}
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.privacyOtherTitle}</h2>
              <p className="mt-1">{l.privacyOtherText}</p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.privacyQuestionsTitle}</h2>
              <p className="mt-1">
                {formatTemplate(l.privacyQuestionsText, {
                  email: COMPANY.email,
                  phone: COMPANY.phoneDisplay,
                })}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const l = t.legal;

  usePageMeta({
    titleEn: l.termsTitle,
    titleUr: l.termsTitle,
    descriptionEn: l.termsDraftText,
    descriptionUr: l.termsDraftText,
    lang,
  });

  return (
    <div className={`min-h-screen bg-steel-50 py-12 ${lang === 'en' ? 'ltr-keep' : ''}`}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-navy">{l.termsTitle}</h1>
          <div className="mt-4 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
            <strong>{l.termsDraftPrefix}</strong> {l.termsDraftText}
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-steel-700">
            <section>
              <h2 className="font-bold text-navy">{l.termsPricesTitle}</h2>
              <p className="mt-1">{l.termsPricesText}</p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.termsCustomTitle}</h2>
              <p className="mt-1">{l.termsCustomText}</p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.termsDeliveryTitle}</h2>
              <p className="mt-1">{l.termsDeliveryText}</p>
            </section>
            <section>
              <h2 className="font-bold text-navy">{l.termsSafeUseTitle}</h2>
              <p className="mt-1">{l.termsSafeUseText}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
