import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
} from 'lucide-react';
import {
  buildGeneralWhatsAppUrl,
  COMPANY,
  GALLERY_ITEMS,
  VERIFIED_REVIEW,
} from '../data/company';
import { createDefaultConfig, PRODUCTS } from '../data/products';
import { RackCategoryId, VisualizationMode } from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CatalogFilters, CatalogResults } from '../components/catalog/CatalogGrid';
import { ViewportErrorBoundary } from '../components/configurator/ViewportErrorBoundary';
import { Modal } from '../components/layout/Modal';

const RackViewport3D = lazy(() =>
  import('../components/configurator/RackViewport3D').then((m) => ({ default: m.RackViewport3D }))
);

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<RackCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewMode, setPreviewMode] = useState<VisualizationMode>('realistic');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const heroPreviewConfig = useMemo(() => createDefaultConfig(PRODUCTS[0]), []);

  usePageMeta({
    titleEn: '3D Rack Configurator & Industrial Shelving',
    titleUr: '3D ریک کنفیگریٹر اور صنعتی شیلفنگ',
    descriptionEn:
      'Custom steel and industrial storage racks manufactured in Gujranwala and delivered all over Pakistan. Configure racks in 3D and request a quotation on WhatsApp.',
    descriptionUr:
      'گوجرانوالہ میں تیار کردہ کسٹم اسٹیل اور صنعتی اسٹوریج ریک، پورے پاکستان میں ڈیلیوری۔ 3D میں ریک ترتیب دیں اور واٹس ایپ پر کوٹیشن مانگیں۔',
    lang,
  });

  return (
    <div>
      {/* 1. INDUSTRIAL HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/img/warehouse.webp"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-safety/15 px-3.5 py-1 text-xs font-bold text-safety ring-1 ring-safety/30">
              {t.hero.badge}
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel-200 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/configurator"
                className="inline-flex items-center gap-2 rounded-xl bg-safety px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-safety-dark"
              >
                <Box className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaConfigurator}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3.5 text-sm font-bold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"
              >
                <span>{t.hero.ctaShop}</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-bold text-white transition hover:bg-whatsapp-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[t.hero.statTypes, t.hero.statCustom, t.hero.statDelivery].map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs font-semibold text-steel-200 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
                  <span>{stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3D CONFIGURATOR SHOWCASE */}
      <section className="border-b border-steel-200 bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-safety">
              {t.home.techBadge}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {t.home.configuratorBannerTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-600 sm:text-base">
              {t.home.configuratorBannerSubtitle}
            </p>

            <div className="mt-5 flex items-center gap-2" role="group" aria-label={t.configurator.visibilityTitle}>
              <button
                type="button"
                aria-pressed={previewMode === 'realistic'}
                onClick={() => setPreviewMode('realistic')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  previewMode === 'realistic'
                    ? 'bg-navy text-white'
                    : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
                }`}
              >
                {t.configurator.modeRealistic}
              </button>
              <button
                type="button"
                aria-pressed={previewMode === 'engineering'}
                onClick={() => setPreviewMode('engineering')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  previewMode === 'engineering'
                    ? 'bg-navy text-white'
                    : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
                }`}
              >
                {t.configurator.modeEngineering}
              </button>
            </div>

            <div className="mt-6">
              <Link
                to="/configurator"
                className="inline-flex items-center gap-2 rounded-xl bg-safety px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-safety-dark"
              >
                <Box className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.openFullConfigurator}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-steel-200 bg-steel-100 shadow-industrial sm:h-[420px]">
              <ViewportErrorBoundary>
                <Suspense
                  fallback={
                    <div
                      role="status"
                      className="flex h-full items-center justify-center text-sm text-steel-500"
                    >
                      {t.configurator.loading3d}
                    </div>
                  }
                >
                  <RackViewport3D
                    config={heroPreviewConfig}
                    styleVariant="pallet"
                    mode={previewMode}
                    visibility={{
                      uprights: true,
                      beams: true,
                      bracing: true,
                      shelves: true,
                      basePlates: true,
                      dimensions: true,
                    }}
                    cameraPreset="isometric"
                    presetTrigger={0}
                    compact
                  />
                </Suspense>
              </ViewportErrorBoundary>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP CATALOG (14 PRODUCTS) */}
      <section id="shop" className="bg-steel-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CatalogFilters
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchId="home-catalog-search"
          />
          <CatalogResults selectedCategory={selectedCategory} searchQuery={searchQuery} />
        </div>
      </section>

      {/* 4. PROJECT GALLERY */}
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              {t.home.galleryHeading}
            </h2>
            <p className="mt-2 text-sm text-steel-300">{t.home.gallerySubtitle}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {GALLERY_ITEMS.map((item) => {
              const title = lang === 'ur' ? item.titleUr : item.titleEn;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxImage({ src: item.image, title })}
                  aria-label={`${t.home.gallerySubtitle} ${title}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-800 text-start transition hover:border-safety/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety"
                >
                  <div className="aspect-square overflow-hidden bg-navy-950">
                    <img
                      src={item.image}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 text-xs font-semibold text-steel-200">{title}</div>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-steel-400">{t.home.galleryNote}</p>
        </div>
      </section>

      {/* 5. VERIFIED CUSTOMER REVIEW (SYED ALI) */}
      <section className="bg-steel-100 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-safety">
            {t.home.reviewHeading}
          </span>
          <Quote className="mx-auto mt-4 h-8 w-8 text-navy/30" aria-hidden="true" />
          <blockquote className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-4xl ltr-keep">
            “{lang === 'ur' ? VERIFIED_REVIEW.quoteUr : VERIFIED_REVIEW.quote}”
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-steel-600">
            {lang === 'ur'
              ? `${VERIFIED_REVIEW.authorUr} — ${VERIFIED_REVIEW.sourceUr}`
              : `${VERIFIED_REVIEW.author}, ${VERIFIED_REVIEW.sourceEn}`}
          </p>
          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-navy bg-white px-5 py-2.5 text-xs font-bold text-navy shadow-sm transition hover:bg-navy hover:text-white"
          >
            {t.home.seeReview}
          </button>
        </div>
      </section>

      {/* 6. CONTACT & WHATSAPP BAND */}
      <section className="border-t border-steel-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-navy p-8 text-white shadow-industrial-lg sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                {t.home.contactHeading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-steel-300">
                {t.home.contactSubtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-safety px-5 py-3 text-sm font-bold text-white transition hover:bg-safety-dark ltr-keep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-whatsapp-dark"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.chatWhatsapp}</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 lg:col-span-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-safety" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-400">
                    {t.home.addressLabel}
                  </div>
                  <div className="mt-0.5 text-sm text-white ltr-keep">{COMPANY.addressFull}</div>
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
                    className="mt-0.5 block break-all text-sm text-white hover:text-safety ltr-keep"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <Modal
        open={Boolean(lightboxImage)}
        onClose={() => setLightboxImage(null)}
        title={lightboxImage?.title || t.home.galleryHeading}
        closeLabel={t.order.close}
        wide
      >
        {lightboxImage && (
          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-[75vh] w-full object-contain bg-navy-950"
            />
            <div className="p-4 text-sm font-bold text-navy">{lightboxImage.title}</div>
          </div>
        )}
      </Modal>

      {/* Verified Review Modal */}
      <Modal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title={t.home.reviewModalTitle}
        closeLabel={t.order.close}
      >
        <div className="rounded-2xl bg-white p-6 shadow-2xl">
          <h3 className="text-lg font-bold text-navy">{t.home.reviewModalTitle}</h3>
          <p className="mt-1 text-xs text-steel-500">
            {lang === 'ur' ? VERIFIED_REVIEW.introUr : VERIFIED_REVIEW.introEn}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-steel-700">
            {(lang === 'ur' ? VERIFIED_REVIEW.pointsUr : VERIFIED_REVIEW.pointsEn).map(
              (pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              )
            )}
          </ul>
        </div>
      </Modal>
    </div>
  );
};
