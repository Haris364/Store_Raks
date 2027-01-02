import { COMPANY } from '../data/company';
import {
  BASE_PLATE_OPTIONS,
  BEAM_PROFILES,
  BRACING_OPTIONS,
  calculatePriceEstimate,
  formatMmWithFeet,
  getCategoryMeta,
  getProductById,
  RACK_COLORS,
  SHELF_MATERIALS,
  UPRIGHT_PROFILES,
} from '../data/products';
import { CustomerDetails, Language, OrderItem, RackConfiguration } from '../types/rack';
import { normalizePhone } from './validation';

function findLabel<T extends { id: string; labelEn: string; labelUr: string }>(
  list: T[],
  id: string,
  lang: Language
): string {
  const found = list.find((item) => item.id === id);
  if (!found) return id;
  return lang === 'ur' ? found.labelUr : found.labelEn;
}

export function formatSingleConfigLines(
  config: RackConfiguration,
  lang: Language,
  refCode?: string
): string[] {
  const product = getProductById(config.productId);
  const category = getCategoryMeta(product.category);
  const price = calculatePriceEstimate(config, product);
  const uprightLabel = findLabel(UPRIGHT_PROFILES, config.uprightProfile, lang);
  const beamLabel = findLabel(BEAM_PROFILES, config.beamProfile, lang);
  const bracingLabel = findLabel(BRACING_OPTIONS, config.bracing, lang);
  const basePlateLabel = findLabel(BASE_PLATE_OPTIONS, config.basePlate, lang);
  const materialLabel = findLabel(SHELF_MATERIALS, config.shelfMaterial, lang);
  const frameColorLabel = findLabel(RACK_COLORS, config.frameColor, lang);
  const beamColorLabel = findLabel(RACK_COLORS, config.beamColor, lang);

  if (lang === 'ur') {
    return [
      `• ${config.quantity} × ${product.nameUr} (${product.name})${refCode ? ` [${refCode}]` : ''}`,
      `  قسم: ${category.labelUr}`,
      `  سائز (اونچائی × چوڑائی × گہرائی): ${config.heightMm} × ${config.widthMm} × ${config.depthMm} mm`,
      `  شیلف کی تعداد: ${config.shelfCount} (${
        config.spacingMode === 'uniform'
          ? 'یکساں فاصلہ'
          : 'اپنی مرضی کی بلندیاں: ' + [...config.shelfPositionsMm].sort((a, b) => a - b).join(', ') + ' mm'
      })`,
      `  ساخت: ${uprightLabel} | ${beamLabel} | ${bracingLabel} | ${basePlateLabel}`,
      `  شیلف میٹریل: ${materialLabel}`,
      `  رنگ: فریم ${frameColorLabel} / بیم ${beamColorLabel}`,
      `  قیمت: ${price.labelUr}`,
    ];
  }

  return [
    `• ${config.quantity} × ${product.name}${refCode ? ` [${refCode}]` : ''}`,
    `  Category: ${category.labelEn}`,
    `  Dimensions (H × W × D): ${formatMmWithFeet(config.heightMm)} × ${formatMmWithFeet(config.widthMm)} × ${formatMmWithFeet(config.depthMm)}`,
    `  Shelves: ${config.shelfCount} levels (${config.spacingMode === 'uniform' ? 'Uniform spacing' : 'Custom elevations: ' + [...config.shelfPositionsMm].sort((a, b) => a - b).join(', ') + ' mm'})`,
    `  Structure: ${uprightLabel} | ${beamLabel} | ${bracingLabel} | ${basePlateLabel}`,
    `  Shelf Material: ${materialLabel}`,
    `  Colors: Frame ${frameColorLabel} / Beams ${beamColorLabel}`,
    `  Price: ${price.labelEn}`,
  ];
}

export function buildOrderSummaryText(
  items: OrderItem[],
  customer: CustomerDetails,
  lang: Language
): string {
  if (lang === 'ur') {
    const lines: string[] = [
      'السلام علیکم، مجھے Rack Storage Solutions سے درج ذیل کنفیگر شدہ ریکوں کا کوٹیشن چاہیے:',
      '',
    ];
    items.forEach((item, idx) => {
      lines.push(`${idx + 1})`);
      lines.push(...formatSingleConfigLines(item.config, 'ur', item.refCode));
      lines.push('');
    });
    lines.push('--- کسٹمر کی تفصیلات ---');
    if (customer.name.trim()) lines.push(`نام: ${customer.name.trim()}`);
    if (customer.phone.trim()) lines.push(`فون: ${normalizePhone(customer.phone)}`);
    if (customer.city.trim()) lines.push(`شہر: ${customer.city.trim()}`);
    lines.push(`انسٹالیشن درکار ہے: ${customer.installationRequired ? 'ہاں' : 'نہیں'}`);
    if (customer.notes.trim()) lines.push(`اضافی نوٹ: ${customer.notes.trim()}`);
    return lines.join('\n');
  }

  const lines: string[] = [
    'Assalam o Alaikum, I would like a quotation from Rack Storage Solutions for the following configured racks:',
    '',
  ];
  items.forEach((item, idx) => {
    lines.push(`${idx + 1})`);
    lines.push(...formatSingleConfigLines(item.config, 'en', item.refCode));
    lines.push('');
  });
  lines.push('--- Customer Details ---');
  if (customer.name.trim()) lines.push(`Name: ${customer.name.trim()}`);
  if (customer.phone.trim()) lines.push(`Phone: ${normalizePhone(customer.phone)}`);
  if (customer.city.trim()) lines.push(`City: ${customer.city.trim()}`);
  lines.push(`Installation Required: ${customer.installationRequired ? 'Yes' : 'No'}`);
  if (customer.notes.trim()) lines.push(`Additional Notes: ${customer.notes.trim()}`);
  return lines.join('\n');
}

export function buildOrderWhatsAppUrl(
  items: OrderItem[],
  customer: CustomerDetails,
  lang: Language
): string {
  const text = buildOrderSummaryText(items, customer, lang);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildSingleQuoteWhatsAppUrl(config: RackConfiguration, lang: Language): string {
  const header =
    lang === 'ur'
      ? 'السلام علیکم، مجھے اس کنفیگر شدہ ریک کا کوٹیشن / قیمت چاہیے:'
      : 'Assalam o Alaikum, I would like a quotation for this configured rack:';
  const lines = [header, '', ...formatSingleConfigLines(config, lang)];
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
