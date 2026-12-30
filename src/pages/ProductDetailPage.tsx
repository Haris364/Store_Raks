import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Box, Image as ImageIcon, MessageCircle, ShoppingCart } from 'lucide-react';
import {
  createDefaultConfig,
  formatMmWithFeet,
  getCategoryMeta,
  getProductById,
} from '../data/products';
import { VisualizationMode } from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { useOrder } from '../context/OrderContext';
import { buildSingleQuoteWhatsAppUrl } from '../utils/whatsapp';

const RackViewport3D = lazy(() =>
  import('../components/configurator/RackViewport3D').then((m) => ({ default: m.RackViewport3D }))
);

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { lang, t } = useLanguage();
  const { addItem, setDrawerOpen, showToast } = useOrder();

  const product = useMemo(() => getProductById(productId || ''), [productId]);
  const category = useMemo(() => getCategoryMeta(product.category), [product.category]);
  const defaultConfig = useMemo(() => createDefaultConfig(product), [product]);

  const [viewTab, setViewTab] = useState<'3d' | 'photo'>('3d');
  const [mode, setMode] = useState<VisualizationMode>('realistic');

  const handleAdd = () => {
    addItem(defaultConfig);
    showToast(t.configurator.addedToast);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-steel-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-steel-600 hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.nav.shop}</span>
        </Link>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive 3D / Photo Viewer */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-industrial">
              <div className="flex items-center justify-between border-b border-steel-200 bg-steel-50 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewTab('3d')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      viewTab === '3d' ? 'bg-navy text-white' : 'text-steel-600 hover:bg-steel-200'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>3D Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('photo')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      viewTab === 'photo'
                        ? 'bg-navy text-white'
                        : 'text-steel-600 hover:bg-steel-200'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Photo</span>
                  </button>
                </div>

                {viewTab === '3d' && (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setMode('realistic')}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${
                        mode === 'realistic'
                          ? 'bg-safety text-white'
                          : 'bg-white text-steel-600 ring-1 ring-steel-200'
                      }`}
                    >
                      {t.configurator.modeRealistic}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('engineering')}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${
                        mode === 'engineering'
                          ? 'bg-safety text-white'
                          : 'bg-white text-steel-600 ring-1 ring-steel-200'
                      }`}
                    >
                      {t.configurator.modeEngineering}
                    </button>
                  </div>
                )}
              </div>

              <div className="h-[420px] w-full bg-steel-100">
                {viewTab === '3d' ? (
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center text-sm text-steel-500">
                        Loading 3D Preview...
                      </div>
                    }
                  >
                    <RackViewport3D
                      config={defaultConfig}
                      styleVariant={product.styleVariant}
                      mode={mode}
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
                ) : (
                  <img
                    src={product.image}
                    alt={lang === 'ur' ? product.nameUr : product.name}
                    className="h-full w-full object-contain bg-white p-4"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right: Specifications & CTAs */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-industrial">
              <span className="inline-block rounded-md bg-safety-50 px-2.5 py-1 text-xs font-bold text-safety">
                {lang === 'ur' ? category.labelUr : category.labelEn}
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                {lang === 'ur' ? product.nameUr : product.name}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-steel-600">
                {lang === 'ur' ? product.descriptionUr : product.description}
              </p>

              <dl className="mt-6 divide-y divide-steel-100 border-y border-steel-100 text-xs">
                <div className="flex justify-between py-2.5">
                  <dt className="text-steel-500">{t.configurator.heightMm}</dt>
                  <dd className="font-semibold text-navy ltr-keep">
                    {product.dimensions.heightMm.min}–{product.dimensions.heightMm.max} mm (Default:{' '}
                    {formatMmWithFeet(product.dimensions.heightMm.defaultValue)})
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-steel-500">{t.configurator.widthMm}</dt>
                  <dd className="font-semibold text-navy ltr-keep">
                    {product.dimensions.widthMm.min}–{product.dimensions.widthMm.max} mm (Default:{' '}
                    {formatMmWithFeet(product.dimensions.widthMm.defaultValue)})
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-steel-500">{t.configurator.depthMm}</dt>
                  <dd className="font-semibold text-navy ltr-keep">
                    {product.dimensions.depthMm.min}–{product.dimensions.depthMm.max} mm (Default:{' '}
                    {formatMmWithFeet(product.dimensions.depthMm.defaultValue)})
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-steel-500">{t.configurator.shelfCount}</dt>
                  <dd className="font-semibold text-navy ltr-keep">
                    {product.shelves.min}–{product.shelves.max} levels
                  </dd>
                </div>
              </dl>

              <div className="mt-4 rounded-xl bg-navy-50/70 p-3.5">
                <div className="text-xs font-bold text-navy">{t.configurator.priceQuotation}</div>
                <p className="mt-1 text-[11px] text-steel-600">{t.configurator.loadDisclaimer}</p>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  to={`/configurator/${product.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-safety px-5 py-3.5 text-sm font-bold text-white shadow transition hover:bg-safety-dark"
                >
                  <Box className="h-4 w-4" />
                  <span>{t.home.customize3d}</span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-navy px-4 py-3 text-xs font-bold text-white transition hover:bg-navy-800"
                  >
                    <ShoppingCart className="h-4 w-4 text-safety" />
                    <span>{t.home.quickAdd}</span>
                  </button>
                  <a
                    href={buildSingleQuoteWhatsAppUrl(defaultConfig, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-4 py-3 text-xs font-bold text-white transition hover:bg-whatsapp-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.hero.ctaWhatsapp}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
