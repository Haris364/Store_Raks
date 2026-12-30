import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useOrder } from '../../context/OrderContext';
import {
  calculatePriceEstimate,
  getCategoryMeta,
  getProductById,
  RACK_COLORS,
  SHELF_MATERIALS,
} from '../../data/products';
import { buildOrderSummaryText, buildOrderWhatsAppUrl } from '../../utils/whatsapp';

export const OrderDrawer: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    items,
    customer,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    updateCustomer,
  } = useOrder();

  const [formError, setFormError] = useState<string | null>(null);
  const [dispatchState, setDispatchState] = useState<'idle' | 'opened' | 'blocked'>('idle');
  const [copied, setCopied] = useState(false);

  const summaryText = useMemo(
    () => buildOrderSummaryText(items, customer, lang),
    [items, customer, lang]
  );

  const whatsappUrl = useMemo(
    () => buildOrderWhatsAppUrl(items, customer, lang),
    [items, customer, lang]
  );

  if (!drawerOpen) return null;

  const handleSendWhatsApp = () => {
    if (!customer.name.trim() || !customer.phone.trim() || !customer.city.trim()) {
      setFormError(t.order.validationError);
      return;
    }
    setFormError(null);
    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (win) {
      setDispatchState('opened');
    } else {
      // Never claim submitted if WhatsApp popup did not open
      setDispatchState('blocked');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.order.title}
    >
      {/* Backdrop click closes */}
      <div className="flex-1" onClick={() => setDrawerOpen(false)} />

      {/* Drawer Panel */}
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-steel-200 bg-navy px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-safety" />
            <div>
              <h2 className="text-base font-bold">{t.order.title}</h2>
              <p className="text-xs text-steel-300">
                {items.length} {t.order.itemsCount}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-1.5 text-steel-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="panel-scroll flex-1 space-y-5 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-steel-100 text-steel-400">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-navy">{t.order.emptyTitle}</h3>
              <p className="mt-1.5 max-w-xs text-sm text-steel-500">{t.order.emptyDesc}</p>
              <Link
                to="/configurator"
                onClick={() => setDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-safety px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-safety-dark"
              >
                {t.order.startConfiguring}
              </Link>
            </div>
          ) : (
            <>
              {/* Configured Order Items */}
              <div className="space-y-3">
                {items.map((item) => {
                  const prod = getProductById(item.config.productId);
                  const cat = getCategoryMeta(prod.category);
                  const price = calculatePriceEstimate(item.config, prod);
                  const mat = SHELF_MATERIALS.find((m) => m.id === item.config.shelfMaterial);
                  const frameC = RACK_COLORS.find((c) => c.id === item.config.frameColor);
                  const beamC = RACK_COLORS.find((c) => c.id === item.config.beamColor);

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-steel-200 bg-steel-50/70 p-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={item.previewDataUrl || prod.image}
                          alt={prod.name}
                          className="h-16 w-16 shrink-0 rounded-lg border border-steel-200 bg-white object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-navy">
                                {lang === 'ur' ? prod.nameUr : prod.name}
                              </div>
                              <div className="text-[11px] font-medium text-steel-500">
                                {lang === 'ur' ? cat.labelUr : cat.labelEn} •{' '}
                                <span className="ltr-keep font-mono text-navy">{item.refCode}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="rounded-md p-1 text-steel-400 transition hover:bg-red-50 hover:text-red-600"
                              title={t.order.remove}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-steel-600">
                            <div className="ltr-keep">
                              {item.config.heightMm}×{item.config.widthMm}×{item.config.depthMm} mm
                            </div>
                            <div>
                              {item.config.shelfCount} {t.order.shelves}
                            </div>
                            <div>{lang === 'ur' ? mat?.labelUr : mat?.labelEn}</div>
                            <div>
                              {lang === 'ur' ? frameC?.labelUr : frameC?.labelEn} /{' '}
                              {lang === 'ur' ? beamC?.labelUr : beamC?.labelEn}
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="text-xs font-semibold text-navy">
                              {lang === 'ur' ? price.labelUr : price.labelEn}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.config.quantity - 1)}
                                className="flex h-6 w-6 items-center justify-center rounded border border-steel-300 bg-white text-navy hover:bg-steel-100"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-navy ltr-keep">
                                {item.config.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.config.quantity + 1)}
                                className="flex h-6 w-6 items-center justify-center rounded border border-steel-300 bg-white text-navy hover:bg-steel-100"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Customer Details Form */}
              <div className="space-y-3 rounded-xl border border-steel-200 bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                  {t.order.customerSection}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-steel-700">
                      {t.order.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={customer.name}
                      onChange={(e) => updateCustomer({ name: e.target.value })}
                      placeholder={t.order.namePlaceholder}
                      className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-steel-700">
                      {t.order.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => updateCustomer({ phone: e.target.value })}
                      placeholder={t.order.phonePlaceholder}
                      className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety ltr-keep"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-steel-700">
                    {t.order.cityLabel}
                  </label>
                  <input
                    type="text"
                    value={customer.city}
                    onChange={(e) => updateCustomer({ city: e.target.value })}
                    placeholder={t.order.cityPlaceholder}
                    className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                  />
                </div>

                {/* Installation toggle */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-steel-700">
                    {t.order.installationLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateCustomer({ installationRequired: true })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        customer.installationRequired
                          ? 'border-safety bg-safety-50 text-navy'
                          : 'border-steel-200 bg-white text-steel-600'
                      }`}
                    >
                      {t.order.installationYes}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCustomer({ installationRequired: false })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        !customer.installationRequired
                          ? 'border-navy bg-navy text-white'
                          : 'border-steel-200 bg-white text-steel-600'
                      }`}
                    >
                      {t.order.installationNo}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-steel-700">
                    {t.order.notesLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={customer.notes}
                    onChange={(e) => updateCustomer({ notes: e.target.value })}
                    placeholder={t.order.notesPlaceholder}
                    className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                  />
                </div>
              </div>

              {/* Order Summary Preview */}
              <div className="rounded-xl border border-steel-200 bg-steel-50 p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-steel-600">
                    {t.order.summaryPreview}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-navy shadow-xs ring-1 ring-steel-200 hover:bg-steel-100"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                        <span>{t.order.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.order.copySummary}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg bg-white p-2.5 text-[11px] leading-relaxed text-steel-700 ring-1 ring-steel-200">
                  {summaryText}
                </pre>
              </div>

              {formError && (
                <div className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 ring-1 ring-red-200">
                  {formError}
                </div>
              )}

              {dispatchState === 'opened' && (
                <div className="rounded-lg bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200">
                  {t.order.whatsappOpenedNotice}
                </div>
              )}

              {dispatchState === 'blocked' && (
                <div className="space-y-2 rounded-lg bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
                  <p>{t.order.whatsappBlockedNotice}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp px-3 py-1.5 font-bold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.order.openWhatsappDirect}</span>
                  </a>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Action */}
        {items.length > 0 && (
          <div className="border-t border-steel-200 bg-steel-50 px-5 py-4">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-bold text-white shadow transition hover:bg-whatsapp-dark"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.order.sendWhatsapp}</span>
            </button>
            <p className="mt-2 text-center text-[11px] text-steel-500">{t.order.noPaymentNote}</p>
          </div>
        )}
      </div>
    </div>
  );
};
