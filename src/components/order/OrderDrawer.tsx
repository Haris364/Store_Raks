import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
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
  validateConfiguration,
} from '../../data/products';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { buildOrderSummaryText, buildOrderWhatsAppUrl } from '../../utils/whatsapp';
import {
  CUSTOMER_LIMITS,
  hasCustomerErrors,
  normalizePhone,
  validateCustomerDetails,
} from '../../utils/validation';

type DispatchState = 'idle' | 'opened' | 'blocked';

export const OrderDrawer: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    items,
    totalUnits,
    customer,
    drawerOpen,
    storageWarning,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    updateCustomer,
  } = useOrder();

  const drawerRef = useRef<HTMLDivElement>(null);
  const lastDispatchRef = useRef(0);
  const [fieldErrors, setFieldErrors] = useState<ReturnType<typeof validateCustomerDetails>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [dispatchState, setDispatchState] = useState<DispatchState>('idle');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  const closeDrawer = useCallback(() => setDrawerOpen(false), [setDrawerOpen]);
  useDialogA11y(drawerOpen, closeDrawer, drawerRef);

  const invalidItemIds = useMemo(() => {
    return items
      .filter((item) =>
        validateConfiguration(item.config, getProductById(item.config.productId)).some(
          (issue) => issue.severity === 'error'
        )
      )
      .map((item) => item.id);
  }, [items]);

  const normalizedCustomer = useMemo(
    () => ({ ...customer, phone: normalizePhone(customer.phone) }),
    [customer]
  );

  const summaryText = useMemo(
    () => buildOrderSummaryText(items, normalizedCustomer, lang),
    [items, normalizedCustomer, lang]
  );

  const whatsappUrl = useMemo(
    () => buildOrderWhatsAppUrl(items, normalizedCustomer, lang),
    [items, normalizedCustomer, lang]
  );

  if (!drawerOpen) return null;

  const handleCustomerChange = (patch: Partial<typeof customer>) => {
    updateCustomer(patch);
    setFieldErrors({});
    setFormError(null);
    setDispatchState('idle');
  };

  const handleSendWhatsApp = () => {
    if (cooldown || Date.now() - lastDispatchRef.current < 3000) {
      setFormError(t.order.duplicateSendNotice);
      return;
    }
    if (invalidItemIds.length > 0) {
      setFormError(t.order.invalidItemsError);
      return;
    }
    const errors = validateCustomerDetails(customer, lang);
    setFieldErrors(errors);
    if (hasCustomerErrors(errors)) {
      setFormError(t.order.validationError);
      return;
    }
    setFormError(null);
    lastDispatchRef.current = Date.now();
    setCooldown(true);
    window.setTimeout(() => setCooldown(false), 3000);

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
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy/60 backdrop-blur-xs"
      role="presentation"
    >
      {/* Backdrop click closes */}
      <div className="flex-1" onClick={closeDrawer} aria-hidden="true" />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        tabIndex={-1}
        className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-steel-200 bg-navy px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-safety" aria-hidden="true" />
            <div>
              <h2 id="order-drawer-title" className="text-base font-bold">
                {t.order.title}
              </h2>
              <p className="text-xs text-steel-300">
                {items.length} {t.order.itemsCount}
                {totalUnits > 0 && ` • ${t.order.totalUnits}: ${totalUnits}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-lg p-2 text-steel-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety"
            aria-label={t.order.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="panel-scroll flex-1 space-y-5 overflow-y-auto p-5">
          {storageWarning && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {storageWarning === 'quota'
                  ? t.order.storageWarningQuota
                  : t.order.storageWarningCorrupt}
              </span>
            </div>
          )}

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-steel-100 text-steel-400">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-navy">{t.order.emptyTitle}</h3>
              <p className="mt-1.5 max-w-xs text-sm text-steel-500">{t.order.emptyDesc}</p>
              <Link
                to="/configurator"
                onClick={closeDrawer}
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
                  const invalid = invalidItemIds.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-3.5 ${
                        invalid
                          ? 'border-red-300 bg-red-50/70'
                          : 'border-steel-200 bg-steel-50/70'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={item.previewDataUrl || prod.image}
                          alt={lang === 'ur' ? prod.nameUr : prod.name}
                          width={64}
                          height={64}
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
                              className="rounded-md p-1.5 text-steel-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety"
                              aria-label={`${t.order.remove}: ${lang === 'ur' ? prod.nameUr : prod.name} [${item.refCode}]`}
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

                          {invalid && (
                            <p className="mt-2 text-[11px] font-semibold text-red-700">
                              {t.order.invalidItemsError}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="text-xs font-semibold text-navy">
                              {lang === 'ur' ? price.labelUr : price.labelEn}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.config.quantity - 1)}
                                className="flex h-7 w-7 items-center justify-center rounded border border-steel-300 bg-white text-navy hover:bg-steel-100"
                                aria-label={`${t.configurator.quantity}: ${item.config.quantity - 1}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-navy ltr-keep">
                                {item.config.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.config.quantity + 1)}
                                className="flex h-7 w-7 items-center justify-center rounded border border-steel-300 bg-white text-navy hover:bg-steel-100"
                                aria-label={`${t.configurator.quantity}: ${item.config.quantity + 1}`}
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
                    <label htmlFor="order-name" className="mb-1 block text-xs font-semibold text-steel-700">
                      {t.order.nameLabel}
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      autoComplete="name"
                      maxLength={CUSTOMER_LIMITS.name}
                      value={customer.name}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'order-name-error' : undefined}
                      onChange={(e) => handleCustomerChange({ name: e.target.value })}
                      placeholder={t.order.namePlaceholder}
                      className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                    />
                    {fieldErrors.name && (
                      <p id="order-name-error" className="mt-1 text-[11px] text-red-700">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="order-phone" className="mb-1 block text-xs font-semibold text-steel-700">
                      {t.order.phoneLabel}
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={CUSTOMER_LIMITS.phone}
                      value={customer.phone}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'order-phone-error' : undefined}
                      onChange={(e) => handleCustomerChange({ phone: e.target.value })}
                      onBlur={() => updateCustomer({ phone: normalizePhone(customer.phone) })}
                      placeholder={t.order.phonePlaceholder}
                      className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety ltr-keep"
                    />
                    {fieldErrors.phone && (
                      <p id="order-phone-error" className="mt-1 text-[11px] text-red-700">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="order-city" className="mb-1 block text-xs font-semibold text-steel-700">
                    {t.order.cityLabel}
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    autoComplete="address-level2"
                    maxLength={CUSTOMER_LIMITS.city}
                    value={customer.city}
                    aria-invalid={Boolean(fieldErrors.city)}
                    aria-describedby={fieldErrors.city ? 'order-city-error' : undefined}
                    onChange={(e) => handleCustomerChange({ city: e.target.value })}
                    placeholder={t.order.cityPlaceholder}
                    className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                  />
                  {fieldErrors.city && (
                    <p id="order-city-error" className="mt-1 text-[11px] text-red-700">
                      {fieldErrors.city}
                    </p>
                  )}
                </div>

                {/* Installation toggle */}
                <fieldset>
                  <legend className="mb-1.5 block text-xs font-semibold text-steel-700">
                    {t.order.installationLabel}
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={customer.installationRequired}
                      onClick={() => handleCustomerChange({ installationRequired: true })}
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
                      aria-pressed={!customer.installationRequired}
                      onClick={() => handleCustomerChange({ installationRequired: false })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        !customer.installationRequired
                          ? 'border-navy bg-navy text-white'
                          : 'border-steel-200 bg-white text-steel-600'
                      }`}
                    >
                      {t.order.installationNo}
                    </button>
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="order-notes" className="mb-1 block text-xs font-semibold text-steel-700">
                    {t.order.notesLabel}
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    maxLength={CUSTOMER_LIMITS.notes}
                    value={customer.notes}
                    aria-invalid={Boolean(fieldErrors.notes)}
                    aria-describedby={fieldErrors.notes ? 'order-notes-error' : undefined}
                    onChange={(e) => handleCustomerChange({ notes: e.target.value })}
                    placeholder={t.order.notesPlaceholder}
                    className="w-full rounded-lg border border-steel-300 px-3 py-2 text-sm text-navy outline-none focus:border-safety focus:ring-1 focus:ring-safety"
                  />
                  {fieldErrors.notes && (
                    <p id="order-notes-error" className="mt-1 text-[11px] text-red-700">
                      {fieldErrors.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Summary Preview */}
              <div className="rounded-xl border border-steel-200 bg-steel-50 p-3.5">
                <div className="mb-2 flex items-center justify-between gap-2">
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
                        <Check className="h-3.5 w-3.5 text-whatsapp" aria-hidden="true" />
                        <span>{t.order.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.order.copySummary}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg bg-white p-2.5 text-[11px] leading-relaxed text-steel-700 ring-1 ring-steel-200">
                  {summaryText}
                </pre>
                {copyFailed && (
                  <p className="mt-1.5 text-[11px] text-amber-800">{t.order.copyFailed}</p>
                )}
                <p className="mt-2 text-[11px] text-steel-500">{t.order.notSubmittedNotice}</p>
              </div>

              {formError && (
                <div role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 ring-1 ring-red-200">
                  {formError}
                </div>
              )}

              {dispatchState === 'opened' && (
                <div role="status" className="rounded-lg bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200">
                  {t.order.whatsappOpenedNotice}
                </div>
              )}

              {dispatchState === 'blocked' && (
                <div role="status" className="space-y-2 rounded-lg bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
                  <p>{t.order.whatsappBlockedNotice}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp px-3 py-1.5 font-bold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
              disabled={cooldown || invalidItemIds.length > 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-bold text-white shadow transition hover:bg-whatsapp-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{t.order.sendWhatsapp}</span>
            </button>
            <p className="mt-2 text-center text-[11px] text-steel-500">{t.order.noPaymentNote}</p>
          </div>
        )}
      </div>
    </div>
  );
};
