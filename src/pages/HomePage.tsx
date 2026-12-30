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
  Search,
  X,
} from 'lucide-react';
import {
  buildGeneralWhatsAppUrl,
  COMPANY,
  GALLERY_ITEMS,
  VERIFIED_REVIEW,
} from '../data/company';
import { createDefaultConfig, PRODUCTS, RACK_CATEGORIES } from '../data/products';
import { RackCategoryId, VisualizationMode } from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from '../components/catalog/ProductCard';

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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.nameUr.includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.descriptionUr.includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* 1. INDUSTRIAL HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <img
            src="/img/warehouse.webp"
            alt="Warehouse aisle with industrial pallet racks"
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
                <Box className="h-4 w-4" />
                <span>{t.hero.ctaConfigurator}</span>
                <ArrowRight className="h-4 w-4" />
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
                <MessageCircle className="h-4 w-4" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[t.hero.statTypes, t.hero.statCustom, t.hero.statDelivery].map((stat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-steel-200 sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-safety" />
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
              Three.js • WebGL • CAD Mode
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {t.home.configuratorBannerTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-600 sm:text-base">
              {t.home.configuratorBannerSubtitle}
            </p>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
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
                <Box className="h-4 w-4" />
                <span>{t.home.openFullConfigurator}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-steel-200 bg-steel-100 shadow-industrial sm:h-[420px]">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-sm text-steel-500">
                    Loading 3D Preview...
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
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP CATALOG (14 PRODUCTS) */}
      <section id="shop" className="bg-steel-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                {t.home.shopHeading}
              </h2>
              <p className="mt-1.5 text-sm text-steel-600">{t.home.shopSubtitle}</p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="w-full rounded-xl border border-steel-200 bg-white py-2.5 pe-4 ps-9 text-sm text-navy shadow-xs outline-none focus:border-safety focus:ring-1 focus:ring-safety"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                selectedCategory === 'all'
                  ? 'bg-navy text-white shadow-sm'
                  : 'bg-white text-steel-700 ring-1 ring-steel-200 hover:bg-steel-100'
              }`}
            >
              {t.home.allCategories}
            </button>
            {RACK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat.id
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white text-steel-700 ring-1 ring-steel-200 hover:bg-steel-100'
                }`}
              >
                {lang === 'ur' ? cat.labelUr : cat.labelEn}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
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
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: item.image,
                    title: lang === 'ur' ? item.titleUr : item.titleEn,
                  })
                }
                className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-800 text-start transition hover:border-safety/60"
              >
                <div className="aspect-square overflow-hidden bg-navy-950">
                  <img
                    src={item.image}
                    alt={lang === 'ur' ? item.titleUr : item.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-xs font-semibold text-steel-200">
                  {lang === 'ur' ? item.titleUr : item.titleEn}
                </div>
              </button>
            ))}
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
          <Quote className="mx-auto mt-4 h-8 w-8 text-navy/30" />
          <blockquote className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-4xl ltr-keep">
            “{VERIFIED_REVIEW.quote}”
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-steel-600">
            {lang === 'ur'
              ? `${VERIFIED_REVIEW.authorUr}، ${VERIFIED_REVIEW.sourceUr}`
              : `${VERIFIED_REVIEW.author}, ${VERIFIED_REVIEW.sourceEn}`}
          </p>
          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-navy bg-white px-5 py-2.5 text-xs font-bold text-navy shadow-xs transition hover:bg-navy hover:text-white"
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
                  <Phone className="h-4 w-4" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-whatsapp-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.home.chatWhatsapp}</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 lg:col-span-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-safety" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-400">
                    {t.home.addressLabel}
                  </div>
                  <div className="mt-0.5 text-sm text-white ltr-keep">{COMPANY.addressFull}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-safety" />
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
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute end-3 top-3 rounded-full bg-navy/80 p-2 text-white hover:bg-navy"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-[75vh] w-full object-contain bg-navy-950"
            />
            <div className="p-4 text-sm font-bold text-navy">{lightboxImage.title}</div>
          </div>
        </div>
      )}

      {/* Verified Review Modal */}
      {reviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 p-4 backdrop-blur-xs"
          onClick={() => setReviewModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-navy">
                  {lang === 'ur' ? 'سید علی نے کیا کہا' : 'What Syed Ali Said'}
                </h3>
                <p className="mt-1 text-xs text-steel-500">
                  {lang === 'ur' ? VERIFIED_REVIEW.introUr : VERIFIED_REVIEW.introEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="rounded-lg p-1.5 text-steel-500 hover:bg-steel-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-steel-700">
              {(lang === 'ur' ? VERIFIED_REVIEW.pointsUr : VERIFIED_REVIEW.pointsEn).map(
                (pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-safety" />
                    <span>{pt}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
