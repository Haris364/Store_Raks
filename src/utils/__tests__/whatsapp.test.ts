import { describe, expect, it } from 'vitest';
import { COMPANY } from '../../data/company';
import { createDefaultConfig, getProductById } from '../../data/products';
import { CustomerDetails, OrderItem } from '../../types/rack';
import {
  buildOrderSummaryText,
  buildOrderWhatsAppUrl,
  buildSingleQuoteWhatsAppUrl,
  formatSingleConfigLines,
} from '../whatsapp';

const customer: CustomerDetails = {
  name: 'Ahmed & Sons',
  phone: '03001234567',
  city: 'Lahore',
  installationRequired: true,
  notes: 'Need delivery & installation',
};

function makeItem(): OrderItem {
  return {
    id: 'test-1',
    refCode: 'RSS-1234',
    config: {
      ...createDefaultConfig(getProductById('pallet-rack')),
      spacingMode: 'custom',
      shelfPositionsMm: [100, 600, 1100, 1600],
      shelfCount: 4,
      quantity: 2,
    },
    addedAt: '2026-01-01T00:00:00.000Z',
  };
}

describe('WhatsApp summary generation', () => {
  it('encodes the order text safely in the verified company WhatsApp URL', () => {
    const items = [makeItem()];
    const text = buildOrderSummaryText(items, customer, 'en');
    expect(text).toContain('Rack Storage Solutions');
    expect(text).toContain('Ahmed & Sons');
    expect(text).toContain('0300 1234567');
    expect(text).toContain('Lahore');
    expect(text).toContain('RSS-1234');
    expect(text).toContain('Custom elevations: 100, 600, 1100, 1600 mm');
    expect(text).toContain('Price available on quotation.');

    const url = buildOrderWhatsAppUrl(items, customer, 'en');
    expect(url.startsWith(`https://wa.me/${COMPANY.whatsappNumber}?text=`)).toBe(true);
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(text);
    expect(url).not.toContain('\n');
  });

  it('produces legible Urdu order summaries with matching URL encoding', () => {
    const items = [makeItem()];
    const text = buildOrderSummaryText(items, customer, 'ur');
    expect(text).toContain('کوٹیشن');
    expect(text).toContain('Ahmed & Sons');
    expect(text).toContain('0300 1234567');
    expect(text).toContain('قیمت کوٹیشن پر دستیاب ہے۔');
    expect(text).not.toMatch(/[�?]{2,}/);

    const url = buildOrderWhatsAppUrl(items, customer, 'ur');
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(text);
  });

  it('lists custom shelf elevations in ascending order regardless of stored order', () => {
    const config = { ...makeItem().config, shelfPositionsMm: [1600, 100, 1100, 600] };
    const en = formatSingleConfigLines(config, 'en');
    expect(en.join('\n')).toContain('Custom elevations: 100, 600, 1100, 1600 mm');
  });

  it('builds single-configuration quotation links in both languages', () => {
    const config = createDefaultConfig(getProductById('pharmacy-rack'));
    for (const lang of ['en', 'ur'] as const) {
      const url = buildSingleQuoteWhatsAppUrl(config, lang);
      expect(url.startsWith(`https://wa.me/${COMPANY.whatsappNumber}?text=`)).toBe(true);
      const decoded = decodeURIComponent(url.split('?text=')[1]);
      expect(decoded).toContain(lang === 'ur' ? 'فارمیسی ریک' : 'Pharmacy rack');
      expect(decoded).toContain(
        lang === 'ur' ? 'قیمت کوٹیشن پر دستیاب ہے۔' : 'Price available on quotation.'
      );
    }
  });
});
