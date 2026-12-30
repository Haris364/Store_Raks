import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Box,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Layers,
  MessageCircle,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  Ruler,
  ShoppingCart,
  Sliders,
} from 'lucide-react';
import {
  BASE_PLATE_OPTIONS,
  BEAM_PROFILES,
  BRACING_OPTIONS,
  calculatePriceEstimate,
  computeUniformShelfPositions,
  createDefaultConfig,
  formatMmWithFeet,
  getCategoryMeta,
  getProductById,
  PRODUCTS,
  RACK_CATEGORIES,
  RACK_COLORS,
  SHELF_MATERIALS,
  UPRIGHT_PROFILES,
  validateConfiguration,
} from '../data/products';
import {
  CameraPreset,
  ComponentVisibility,
  RackCategoryId,
  RackConfiguration,
  VisualizationMode,
} from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { useOrder } from '../context/OrderContext';
import { buildSingleQuoteWhatsAppUrl } from '../utils/whatsapp';
import type { RackViewportHandle } from '../components/configurator/RackViewport3D';

const RackViewport3D = lazy(() =>
  import('../components/configurator/RackViewport3D').then((m) => ({ default: m.RackViewport3D }))
);

const CONFIG_STORAGE_KEY = 'rss_active_config_v2';

type ControlTab = 'category' | 'dimensions' | 'structure' | 'appearance';

export const ConfiguratorPage: React.FC = () => {
  const { productId } = useParams<{ productId?: string }>();
  const { lang, t } = useLanguage();
  const { addItem, setDrawerOpen, showToast } = useOrder();
  const viewportRef = useRef<RackViewportHandle>(null);

  const [config, setConfig] = useState<RackConfiguration>(() => {
    if (productId) {
      return createDefaultConfig(getProductById(productId));
    }
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RackConfiguration;
        if (parsed && parsed.productId && parsed.heightMm) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return createDefaultConfig(PRODUCTS[0]);
  });

  // Sync if navigated to /configurator/:productId
  useEffect(() => {
    if (productId && productId !== config.productId) {
      setConfig(createDefaultConfig(getProductById(productId)));
    }
  }, [productId]);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  const product = useMemo(() => getProductById(config.productId), [config.productId]);
  const categoryMeta = useMemo(() => getCategoryMeta(product.category), [product.category]);

  const [selectedCategory, setSelectedCategory] = useState<RackCategoryId>(product.category);
  useEffect(() => {
    setSelectedCategory(product.category);
  }, [product.category]);

  const [activeTab, setActiveTab] = useState<ControlTab>('dimensions');
  const [mobileControlsOpen, setMobileControlsOpen] = useState(true);
  const [mode, setMode] = useState<VisualizationMode>('realistic');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [presetTrigger, setPresetTrigger] = useState(0);
  const [visibility, setVisibility] = useState<ComponentVisibility>({
    uprights: true,
    beams: true,
    bracing: true,
    shelves: true,
    basePlates: true,
    dimensions: true,
  });

  const issues = useMemo(() => validateConfiguration(config, product), [config, product]);
  const hasErrors = issues.some((i) => i.severity === 'error');
  const priceEstimate = useMemo(() => calculatePriceEstimate(config, product), [config, product]);

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const handleSelectCategory = (catId: RackCategoryId) => {
    setSelectedCategory(catId);
    const firstInCat = PRODUCTS.find((p) => p.category === catId);
    if (firstInCat) {
      setConfig(createDefaultConfig(firstInCat));
      setCameraPreset('isometric');
      setPresetTrigger((n) => n + 1);
    }
  };

  const handleSelectProduct = (prodId: string) => {
    const next = getProductById(prodId);
    setConfig(createDefaultConfig(next));
    setCameraPreset('isometric');
    setPresetTrigger((n) => n + 1);
  };

  const updateDimension = (field: 'heightMm' | 'widthMm' | 'depthMm', value: number) => {
    setConfig((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'heightMm') {
        if (prev.spacingMode === 'uniform') {
          next.shelfPositionsMm = computeUniformShelfPositions(value, prev.shelfCount);
        } else {
          // Clamp custom shelf heights within new rack height
          next.shelfPositionsMm = prev.shelfPositionsMm.map((pos) =>
            Math.max(100, Math.min(value - 100, pos))
          );
        }
      }
      return next;
    });
  };

  const updateShelfCount = (nextCount: number) => {
    const clamped = Math.max(product.shelves.min, Math.min(product.shelves.max, nextCount));
    setConfig((prev) => ({
      ...prev,
      shelfCount: clamped,
      shelfPositionsMm: computeUniformShelfPositions(prev.heightMm, clamped),
    }));
  };

  const updateCustomShelfPos = (index: number, mm: number) => {
    setConfig((prev) => {
      const positions = [...prev.shelfPositionsMm];
      positions[index] = mm;
      return {
        ...prev,
        spacingMode: 'custom',
        shelfPositionsMm: positions,
      };
    });
  };

  const handleSpacingMode = (nextMode: 'uniform' | 'custom') => {
    setConfig((prev) => ({
      ...prev,
      spacingMode: nextMode,
      shelfPositionsMm:
        nextMode === 'uniform'
          ? computeUniformShelfPositions(prev.heightMm, prev.shelfCount)
          : prev.shelfPositionsMm,
    }));
  };

  const handleCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setPresetTrigger((n) => n + 1);
  };

  const handleReset = () => {
    setConfig(createDefaultConfig(product));
    setMode('realistic');
    setVisibility({
      uprights: true,
      beams: true,
      bracing: true,
      shelves: true,
      basePlates: true,
      dimensions: true,
    });
    handleCameraPreset('reset');
  };

  const handleCaptureSnapshot = () => {
    const dataUrl = viewportRef.current?.captureSnapshot();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `rack-${product.id}-${config.heightMm}x${config.widthMm}x${config.depthMm}.png`;
    link.click();
    showToast(t.configurator.snapshotSaved);
  };

  const handleAddToOrder = () => {
    if (hasErrors) return;
    const snapshot = viewportRef.current?.captureSnapshot() || undefined;
    addItem(config, snapshot);
    showToast(t.configurator.addedToast);
    setDrawerOpen(true);
  };

  const handleDirectQuote = () => {
    const url = buildSingleQuoteWhatsAppUrl(config, lang);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toggleVis = (key: keyof ComponentVisibility) => {
    setVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const findLabel = <T extends { id: string; labelEn: string; labelUr: string }>(
    list: T[],
    id: string
  ) => {
    const found = list.find((i) => i.id === id);
    return found ? (lang === 'ur' ? found.labelUr : found.labelEn) : id;
  };

  const tabButtons: { id: ControlTab; label: string; icon: React.ReactNode }[] = [
    { id: 'category', label: t.configurator.tabCategory, icon: <Box className="h-4 w-4" /> },
    { id: 'dimensions', label: t.configurator.tabDimensions, icon: <Ruler className="h-4 w-4" /> },
    { id: 'structure', label: t.configurator.tabStructure, icon: <Layers className="h-4 w-4" /> },
    { id: 'appearance', label: t.configurator.tabAppearance, icon: <Palette className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-steel-100 pb-24 lg:pb-8">
      {/* Top Industrial Subheader */}
      <div className="border-b border-steel-200 bg-navy text-white">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-safety">
              <Sliders className="h-3.5 w-3.5" />
              <span>{t.configurator.title}</span>
            </div>
            <h1 className="text-lg font-bold sm:text-xl">
              {lang === 'ur' ? product.nameUr : product.name}{' '}
              <span className="text-sm font-normal text-steel-300">
                — {lang === 'ur' ? categoryMeta.labelUr : categoryMeta.labelEn}
              </span>
            </h1>
          </div>

          {/* Visualization Mode Switcher */}
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg bg-navy-800 p-1 ring-1 ring-white/10">
              <button
                type="button"
                onClick={() => setMode('realistic')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  mode === 'realistic'
                    ? 'bg-safety text-white shadow'
                    : 'text-steel-300 hover:text-white'
                }`}
              >
                {t.configurator.modeRealistic}
              </button>
              <button
                type="button"
                onClick={() => setMode('engineering')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  mode === 'engineering'
                    ? 'bg-safety text-white shadow'
                    : 'text-steel-300 hover:text-white'
                }`}
              >
                {t.configurator.modeEngineering}
              </button>
            </div>
            <button
              type="button"
              onClick={handleCaptureSnapshot}
              className="hidden items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 sm:inline-flex"
              title={t.configurator.captureSnapshot}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{t.configurator.captureSnapshot}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Column Desktop / Stacked Mobile Workspace */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-12">
        {/* CENTER VIEWPORT (Placed first on mobile, center 6 cols on desktop) */}
        <div className="order-1 flex flex-col gap-3 lg:order-2 lg:col-span-6">
          <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-industrial sm:h-[480px] lg:h-[600px]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center bg-steel-100 text-sm font-medium text-steel-500">
                  Loading 3D Engine...
                </div>
              }
            >
              <RackViewport3D
                ref={viewportRef}
                config={config}
                styleVariant={product.styleVariant}
                mode={mode}
                visibility={visibility}
                cameraPreset={cameraPreset}
                presetTrigger={presetTrigger}
              />
            </Suspense>

            {/* Live Dimension Pill Overlay (Top-Start) */}
            <div className="pointer-events-none absolute start-3 top-3 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-navy/90 px-2.5 py-1 text-xs font-semibold text-white shadow backdrop-blur ltr-keep">
                {config.heightMm} × {config.widthMm} × {config.depthMm} mm
              </span>
              <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy shadow ring-1 ring-steel-200 backdrop-blur">
                {config.shelfCount} {t.order.shelves}
              </span>
            </div>
          </div>

          {/* Camera Preset Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-steel-200 bg-white px-3 py-2.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              <Compass className="me-1 h-4 w-4 text-steel-500" />
              {(
                [
                  ['isometric', t.configurator.camIsometric],
                  ['front', t.configurator.camFront],
                  ['side', t.configurator.camSide],
                  ['top', t.configurator.camTop],
                  ['reset', t.configurator.camReset],
                ] as [CameraPreset, string][]
              ).map(([preset, label]) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleCameraPreset(preset)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    cameraPreset === preset
                      ? 'bg-navy text-white'
                      : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Engineering Mode Component Visibility Toggles */}
            {mode === 'engineering' && (
              <div className="flex flex-wrap items-center gap-1.5 border-t border-steel-100 pt-2 sm:border-t-0 sm:pt-0">
                <Eye className="h-3.5 w-3.5 text-safety" />
                {(
                  [
                    ['uprights', t.configurator.visUprights],
                    ['beams', t.configurator.visBeams],
                    ['bracing', t.configurator.visBracing],
                    ['shelves', t.configurator.visShelves],
                    ['basePlates', t.configurator.visBasePlates],
                    ['dimensions', t.configurator.visDimensions],
                  ] as [keyof ComponentVisibility, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleVis(key)}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                      visibility[key]
                        ? 'bg-safety/15 text-safety-dark ring-1 ring-safety/40'
                        : 'bg-steel-100 text-steel-400 line-through'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* LEFT PANEL: Configuration Controls (Order 2 on mobile, Order 1 / 3 cols on desktop) */}
        <div className="order-2 lg:order-1 lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-industrial">
            {/* Mobile Collapsible Header */}
            <button
              type="button"
              onClick={() => setMobileControlsOpen((o) => !o)}
              className="flex w-full items-center justify-between border-b border-steel-200 bg-steel-50 px-4 py-3 text-start lg:hidden"
            >
              <span className="text-sm font-bold text-navy">{t.configurator.title}</span>
              {mobileControlsOpen ? (
                <ChevronUp className="h-4 w-4 text-steel-600" />
              ) : (
                <ChevronDown className="h-4 w-4 text-steel-600" />
              )}
            </button>

            <div className={`${mobileControlsOpen ? 'block' : 'hidden'} lg:block`}>
              {/* 4-Tab Bar */}
              <div className="grid grid-cols-4 border-b border-steel-200 bg-steel-50">
                {tabButtons.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 px-1 py-2.5 text-[11px] font-semibold transition ${
                      activeTab === tab.id
                        ? 'border-b-2 border-safety bg-white text-navy'
                        : 'text-steel-500 hover:text-navy'
                    }`}
                  >
                    {tab.icon}
                    <span className="truncate">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content Area */}
              <div className="panel-scroll max-h-[540px] space-y-5 overflow-y-auto p-4">
                {/* TAB 1: CATEGORY & PRODUCT */}
                {activeTab === 'category' && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.categoryLabel}
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {RACK_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleSelectCategory(cat.id)}
                            className={`rounded-lg border px-2.5 py-2 text-start text-xs font-semibold transition ${
                              selectedCategory === cat.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:border-steel-300'
                            }`}
                          >
                            {lang === 'ur' ? cat.labelUr : cat.labelEn}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.productLabel}
                      </label>
                      <div className="space-y-2">
                        {categoryProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleSelectProduct(p.id)}
                            className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-start transition ${
                              p.id === product.id
                                ? 'border-navy bg-navy-50/70 ring-1 ring-navy'
                                : 'border-steel-200 bg-white hover:border-steel-300'
                            }`}
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-12 w-12 rounded-lg object-cover bg-steel-100"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-bold text-navy">
                                {lang === 'ur' ? p.nameUr : p.name}
                              </div>
                              <div className="truncate text-xs text-steel-500">
                                {lang === 'ur' ? p.descriptionUr : p.description}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: DIMENSIONS */}
                {activeTab === 'dimensions' && (
                  <div className="space-y-5">
                    {(
                      [
                        ['heightMm', t.configurator.heightMm, product.dimensions.heightMm],
                        ['widthMm', t.configurator.widthMm, product.dimensions.widthMm],
                        ['depthMm', t.configurator.depthMm, product.dimensions.depthMm],
                      ] as const
                    ).map(([field, label, bounds]) => (
                      <div key={field}>
                        <div className="mb-1.5 flex items-center justify-between">
                          <label className="text-xs font-bold uppercase tracking-wider text-steel-600">
                            {label}
                          </label>
                          <span className="rounded bg-steel-100 px-2 py-0.5 text-xs font-bold text-navy ltr-keep">
                            {formatMmWithFeet(config[field])}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={bounds.min}
                          max={bounds.max}
                          step={bounds.step}
                          value={config[field]}
                          onChange={(e) => updateDimension(field, Number(e.target.value))}
                          className="industrial-slider w-full"
                        />
                        <div className="mt-1 flex justify-between text-[11px] text-steel-400 ltr-keep">
                          <span>{bounds.min} mm</span>
                          <span>{bounds.max} mm</span>
                        </div>
                      </div>
                    ))}

                    {/* Shelf Count Control */}
                    <div className="border-t border-steel-200 pt-4">
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-bold uppercase tracking-wider text-steel-600">
                          {t.configurator.shelfCount}
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateShelfCount(config.shelfCount - 1)}
                            disabled={config.shelfCount <= product.shelves.min}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-steel-300 bg-white text-navy transition hover:bg-steel-100 disabled:opacity-40"
                            aria-label="Remove shelf"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-navy ltr-keep">
                            {config.shelfCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateShelfCount(config.shelfCount + 1)}
                            disabled={config.shelfCount >= product.shelves.max}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-steel-300 bg-white text-navy transition hover:bg-steel-100 disabled:opacity-40"
                            aria-label="Add shelf"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Shelf Spacing Mode */}
                      <div className="mt-3">
                        <label className="mb-1.5 block text-xs font-semibold text-steel-600">
                          {t.configurator.spacingMode}
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSpacingMode('uniform')}
                            className={`rounded-lg border py-1.5 text-xs font-semibold transition ${
                              config.spacingMode === 'uniform'
                                ? 'border-navy bg-navy text-white'
                                : 'border-steel-200 bg-white text-steel-600 hover:bg-steel-50'
                            }`}
                          >
                            {t.configurator.spacingUniform}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpacingMode('custom')}
                            className={`rounded-lg border py-1.5 text-xs font-semibold transition ${
                              config.spacingMode === 'custom'
                                ? 'border-navy bg-navy text-white'
                                : 'border-steel-200 bg-white text-steel-600 hover:bg-steel-50'
                            }`}
                          >
                            {t.configurator.spacingCustom}
                          </button>
                        </div>
                      </div>

                      {config.spacingMode === 'custom' && (
                        <div className="mt-3 space-y-2.5 rounded-xl bg-steel-50 p-3">
                          {config.shelfPositionsMm.map((pos, idx) => (
                            <div key={idx}>
                              <div className="flex justify-between text-[11px] font-semibold text-steel-700">
                                <span>
                                  {t.configurator.levelLabel} {idx + 1}
                                </span>
                                <span className="ltr-keep">{pos} mm</span>
                              </div>
                              <input
                                type="range"
                                min={100}
                                max={config.heightMm - 100}
                                step={25}
                                value={pos}
                                onChange={(e) => updateCustomShelfPos(idx, Number(e.target.value))}
                                className="industrial-slider w-full"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 3: STRUCTURE */}
                {activeTab === 'structure' && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.uprightProfile}
                      </label>
                      <div className="space-y-1.5">
                        {UPRIGHT_PROFILES.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, uprightProfile: opt.id }))}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              config.uprightProfile === opt.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                            }`}
                          >
                            <span>{lang === 'ur' ? opt.labelUr : opt.labelEn}</span>
                            {config.uprightProfile === opt.id && (
                              <Check className="h-3.5 w-3.5 text-safety" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.beamProfile}
                      </label>
                      <div className="grid grid-cols-1 gap-1.5">
                        {BEAM_PROFILES.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, beamProfile: opt.id }))}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              config.beamProfile === opt.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                            }`}
                          >
                            <span>{lang === 'ur' ? opt.labelUr : opt.labelEn}</span>
                            {config.beamProfile === opt.id && (
                              <Check className="h-3.5 w-3.5 text-safety" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.bracing}
                      </label>
                      <div className="grid grid-cols-1 gap-1.5">
                        {BRACING_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, bracing: opt.id }))}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              config.bracing === opt.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                            }`}
                          >
                            <span>{lang === 'ur' ? opt.labelUr : opt.labelEn}</span>
                            {config.bracing === opt.id && (
                              <Check className="h-3.5 w-3.5 text-safety" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.basePlate}
                      </label>
                      <div className="grid grid-cols-1 gap-1.5">
                        {BASE_PLATE_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, basePlate: opt.id }))}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              config.basePlate === opt.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                            }`}
                          >
                            <span>{lang === 'ur' ? opt.labelUr : opt.labelEn}</span>
                            {config.basePlate === opt.id && (
                              <Check className="h-3.5 w-3.5 text-safety" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: APPEARANCE */}
                {activeTab === 'appearance' && (
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.frameColor}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {RACK_COLORS.filter((c) => product.availableColors.includes(c.id)).map(
                          (col) => (
                            <button
                              key={col.id}
                              type="button"
                              onClick={() => setConfig((p) => ({ ...p, frameColor: col.id }))}
                              className={`flex items-center gap-2 rounded-lg border p-2 text-xs font-semibold transition ${
                                config.frameColor === col.id
                                  ? 'border-navy bg-navy-50 text-navy ring-1 ring-navy'
                                  : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                              }`}
                            >
                              <span
                                className="h-5 w-5 shrink-0 rounded-full border border-black/15 shadow-inner"
                                style={{ backgroundColor: col.hex }}
                              />
                              <span className="truncate">
                                {lang === 'ur' ? col.labelUr : col.labelEn}
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.beamColor}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {RACK_COLORS.filter((c) => product.availableColors.includes(c.id)).map(
                          (col) => (
                            <button
                              key={col.id}
                              type="button"
                              onClick={() => setConfig((p) => ({ ...p, beamColor: col.id }))}
                              className={`flex items-center gap-2 rounded-lg border p-2 text-xs font-semibold transition ${
                                config.beamColor === col.id
                                  ? 'border-navy bg-navy-50 text-navy ring-1 ring-navy'
                                  : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                              }`}
                            >
                              <span
                                className="h-5 w-5 shrink-0 rounded-full border border-black/15 shadow-inner"
                                style={{ backgroundColor: col.hex }}
                              />
                              <span className="truncate">
                                {lang === 'ur' ? col.labelUr : col.labelEn}
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-steel-500">
                        {t.configurator.shelfMaterial}
                      </label>
                      <div className="space-y-1.5">
                        {SHELF_MATERIALS.filter((m) =>
                          product.availableMaterials.includes(m.id)
                        ).map((mat) => (
                          <button
                            key={mat.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, shelfMaterial: mat.id }))}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              config.shelfMaterial === mat.id
                                ? 'border-safety bg-safety-50 text-navy'
                                : 'border-steel-200 bg-white text-steel-700 hover:bg-steel-50'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="h-4 w-4 rounded border border-black/15"
                                style={{ backgroundColor: mat.color }}
                              />
                              <span>{lang === 'ur' ? mat.labelUr : mat.labelEn}</span>
                            </div>
                            {config.shelfMaterial === mat.id && (
                              <Check className="h-3.5 w-3.5 text-safety" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Specifications Summary & Actions */}
        <div className="order-3 lg:col-span-3">
          <div className="flex flex-col gap-4 rounded-2xl border border-steel-200 bg-white p-4 shadow-industrial">
            <div className="border-b border-steel-200 pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                {t.configurator.specsTitle}
              </h2>
              <p className="mt-0.5 text-xs text-steel-500">
                {lang === 'ur' ? product.descriptionUr : product.description}
              </p>
            </div>

            {/* Validation Alerts */}
            {issues.length > 0 && (
              <div className="space-y-2">
                {issues.map((issue, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                      issue.severity === 'error'
                        ? 'bg-red-50 text-red-800 ring-1 ring-red-200'
                        : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                    }`}
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{lang === 'ur' ? issue.messageUr : issue.messageEn}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Key Specifications Table */}
            <dl className="divide-y divide-steel-100 text-xs">
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.heightMm}</dt>
                <dd className="font-semibold text-navy ltr-keep">
                  {formatMmWithFeet(config.heightMm)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.widthMm}</dt>
                <dd className="font-semibold text-navy ltr-keep">
                  {formatMmWithFeet(config.widthMm)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.depthMm}</dt>
                <dd className="font-semibold text-navy ltr-keep">
                  {formatMmWithFeet(config.depthMm)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.shelfCount}</dt>
                <dd className="font-semibold text-navy">
                  {config.shelfCount} (
                  {config.spacingMode === 'uniform'
                    ? t.configurator.spacingUniform
                    : t.configurator.spacingCustom}
                  )
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.uprightProfile}</dt>
                <dd className="font-semibold text-navy">
                  {findLabel(UPRIGHT_PROFILES, config.uprightProfile)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.beamProfile}</dt>
                <dd className="font-semibold text-navy">
                  {findLabel(BEAM_PROFILES, config.beamProfile)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.configurator.shelfMaterial}</dt>
                <dd className="font-semibold text-navy">
                  {findLabel(SHELF_MATERIALS, config.shelfMaterial)}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-steel-500">{t.order.colors}</dt>
                <dd className="font-semibold text-navy">
                  {findLabel(RACK_COLORS, config.frameColor)} /{' '}
                  {findLabel(RACK_COLORS, config.beamColor)}
                </dd>
              </div>
            </dl>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between rounded-xl bg-steel-50 px-3 py-2.5">
              <span className="text-xs font-bold text-navy">{t.configurator.quantity}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setConfig((p) => ({ ...p, quantity: Math.max(1, p.quantity - 1) }))
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-steel-300 bg-white text-navy hover:bg-steel-100"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={config.quantity}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      quantity: Math.max(1, Math.min(500, Number(e.target.value) || 1)),
                    }))
                  }
                  className="w-12 rounded-md border border-steel-300 bg-white py-1 text-center text-xs font-bold text-navy ltr-keep"
                />
                <button
                  type="button"
                  onClick={() =>
                    setConfig((p) => ({ ...p, quantity: Math.min(500, p.quantity + 1) }))
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-steel-300 bg-white text-navy hover:bg-steel-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Pricing Status Box (Verified quotation rule — never invents prices) */}
            <div className="rounded-xl border border-navy/10 bg-navy-50/70 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-steel-500">
                {t.configurator.pricingLabel}
              </div>
              <div className="mt-0.5 text-sm font-bold text-navy">
                {lang === 'ur' ? priceEstimate.labelUr : priceEstimate.labelEn}
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-steel-600">
                {t.configurator.loadDisclaimer}
              </p>
            </div>

            {/* Desktop Primary Actions */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleAddToOrder}
                disabled={hasErrors}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-safety px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-safety-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{t.configurator.addToOrder}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDirectQuote}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 py-2.5 text-xs font-bold text-white transition hover:bg-whatsapp-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span className="truncate">{t.configurator.requestQuotation}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-steel-300 bg-white px-3 py-2.5 text-xs font-bold text-navy transition hover:bg-steel-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.configurator.resetConfig}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Mobile Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-steel-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-navy">
              {lang === 'ur' ? product.nameUr : product.name}
            </div>
            <div className="text-[11px] font-medium text-steel-500 ltr-keep">
              {config.heightMm}×{config.widthMm}×{config.depthMm} mm • {config.shelfCount}L
            </div>
          </div>
          <button
            type="button"
            onClick={handleAddToOrder}
            disabled={hasErrors}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-safety px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-safety-dark disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{t.configurator.addToOrder}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
