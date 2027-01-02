import { describe, expect, it } from 'vitest';
import { CustomerDetails } from '../../types/rack';
import {
  CUSTOMER_LIMITS,
  isValidPhone,
  normalizePhone,
  toAsciiDigits,
  validateCustomerDetails,
} from '../validation';

const validCustomer: CustomerDetails = {
  name: 'Ahmed Khan',
  phone: '0300 1234567',
  city: 'Lahore',
  installationRequired: false,
  notes: '',
};

describe('phone normalisation and validation', () => {
  it('converts Arabic-Indic and Persian digits to ASCII', () => {
    expect(toAsciiDigits('٠٣٠٠ ١٢٣٤٥٦٧')).toBe('0300 1234567');
    expect(toAsciiDigits('۰۳۰۰۱۲۳۴۵۶۷')).toBe('03001234567');
  });

  it('normalises Pakistani mobile formats to 03XX XXXXXXX', () => {
    expect(normalizePhone('03001234567')).toBe('0300 1234567');
    expect(normalizePhone('+923001234567')).toBe('0300 1234567');
    expect(normalizePhone('00923001234567')).toBe('0300 1234567');
    expect(normalizePhone('٠٣٠٠١٢٣٤٥٦٧')).toBe('0300 1234567');
  });

  it('preserves safe international numbers and rejects invalid phone input', () => {
    expect(normalizePhone('+971501234567')).toBe('+971501234567');
    expect(isValidPhone('+971501234567')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
    expect(isValidPhone('0300abc1234')).toBe(false);
  });
});

describe('validateCustomerDetails', () => {
  it('accepts a valid customer', () => {
    expect(validateCustomerDetails(validCustomer, 'en')).toEqual({});
  });

  it('returns bilingual field errors for empty and oversized fields', () => {
    const errorsEn = validateCustomerDetails(
      {
        name: 'A',
        phone: '12',
        city: '',
        installationRequired: false,
        notes: 'x'.repeat(CUSTOMER_LIMITS.notes + 1),
      },
      'en'
    );
    expect(errorsEn.name).toBeDefined();
    expect(errorsEn.phone).toBeDefined();
    expect(errorsEn.city).toBeDefined();
    expect(errorsEn.notes).toBeDefined();

    const errorsUr = validateCustomerDetails(
      { ...validCustomer, name: '', phone: 'abc', city: '' },
      'ur'
    );
    expect(errorsUr.name).toMatch(/[\u0600-\u06FF]/);
    expect(errorsUr.phone).toMatch(/[\u0600-\u06FF]/);
    expect(errorsUr.city).toMatch(/[\u0600-\u06FF]/);
  });
});
