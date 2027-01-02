import { CustomerDetails, Language } from '../types/rack';

export const CUSTOMER_LIMITS = {
  name: 100,
  phone: 24,
  city: 80,
  notes: 500,
} as const;

const DIGIT_MAP: Record<string, string> = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

export function toAsciiDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (d) => DIGIT_MAP[d] ?? d);
}

/**
 * Safely normalises a customer phone number to a readable format.
 * Preserves international '+' numbers and formats Pakistani mobile numbers as 03XX XXXXXXX.
 * Returns the original trimmed input when it cannot be normalised safely.
 */
export function normalizePhone(input: string): string {
  const trimmed = toAsciiDigits(input).trim();
  if (!trimmed) return '';
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');

  if (digits.startsWith('0092') && digits.length === 14) {
    const local = `0${digits.slice(4)}`;
    return /^03\d{9}$/.test(local) ? `${local.slice(0, 4)} ${local.slice(4)}` : `+${digits.slice(2)}`;
  }
  if (digits.startsWith('92') && digits.length >= 12 && digits.length <= 14) {
    const local = `0${digits.slice(2)}`;
    if (local.length === 11 && /^03\d{9}$/.test(local)) {
      return `${local.slice(0, 4)} ${local.slice(4)}`;
    }
    return `+${digits}`;
  }
  if (/^03\d{9}$/.test(digits)) {
    return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  }
  if (hasPlus && digits.length >= 9 && digits.length <= 15) {
    return `+${digits}`;
  }
  return trimmed;
}

export function isValidPhone(input: string): boolean {
  const digits = toAsciiDigits(input).replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15 && !/[A-Za-z\u0600-\u06FF]/.test(toAsciiDigits(input));
}

export interface CustomerFieldErrors {
  name?: string;
  phone?: string;
  city?: string;
  notes?: string;
}

export function validateCustomerDetails(
  customer: CustomerDetails,
  lang: Language
): CustomerFieldErrors {
  const errors: CustomerFieldErrors = {};
  const name = customer.name.trim();
  const phone = normalizePhone(customer.phone);
  const city = customer.city.trim();
  const notes = customer.notes.trim();

  if (name.length < 2 || name.length > CUSTOMER_LIMITS.name) {
    errors.name =
      lang === 'ur'
        ? `نام 2 سے ${CUSTOMER_LIMITS.name} حروف کے درمیان ہونا چاہیے۔`
        : `Name must be between 2 and ${CUSTOMER_LIMITS.name} characters.`;
  }
  if (!isValidPhone(phone)) {
    errors.phone =
      lang === 'ur'
        ? 'درست فون یا واٹس ایپ نمبر درج کریں (9 سے 15 ہندسے)۔'
        : 'Enter a valid phone / WhatsApp number (9 to 15 digits).';
  }
  if (city.length < 2 || city.length > CUSTOMER_LIMITS.city) {
    errors.city =
      lang === 'ur'
        ? `شہر 2 سے ${CUSTOMER_LIMITS.city} حروف کے درمیان ہونا چاہیے۔`
        : `City must be between 2 and ${CUSTOMER_LIMITS.city} characters.`;
  }
  if (notes.length > CUSTOMER_LIMITS.notes) {
    errors.notes =
      lang === 'ur'
        ? `نوٹ ${CUSTOMER_LIMITS.notes} حروف سے زیادہ نہیں ہونا چاہیے۔`
        : `Notes must not exceed ${CUSTOMER_LIMITS.notes} characters.`;
  }
  return errors;
}

export function hasCustomerErrors(errors: CustomerFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
