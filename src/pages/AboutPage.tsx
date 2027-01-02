import React from 'react';
import { Link } from 'react-router-dom';
import { Box, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLanguage();

  usePageMeta({
    titleEn: t.about.heading,
    titleUr: t.about.heading,
    descriptionEn: `${t.about.p1} ${t.about.p2}`,
    descriptionUr: `${t.about.p1} ${t.about.p2}`,
    lang,
  });

  return (
    <div className="min-h-screen bg-steel-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial sm:p-12">
          <h1 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
            {t.about.heading}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-steel-700">{t.about.p1}</p>
          <p className="mt-3 text-base leading-relaxed text-steel-700">{t.about.p2}</p>

          <h2 className="mt-8 font-display text-xl font-bold text-navy">{t.about.whatWeMake}</h2>
          <ul className="mt-4 space-y-3">
            {t.about.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-safety" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-steel-100 pt-6">
            <Link
              to="/configurator"
              className="inline-flex items-center gap-2 rounded-xl bg-safety px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-safety-dark"
            >
              <Box className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.ctaConfigurator}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-steel-300 bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-steel-50"
            >
              <span>{t.nav.contact}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
