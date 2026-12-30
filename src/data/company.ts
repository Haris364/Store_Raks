export const COMPANY = {
  name: 'Rack Storage Solutions',
  nameUr: 'ریک اسٹوریج سلوشنز',
  phoneDisplay: '0325 1960000',
  phoneHref: 'tel:+923251960000',
  whatsappNumber: '923251960000',
  email: 'ceo.racksstoragesolution@gmail.com',
  addressFull: 'Hamaila Fan Street, Pindi Bypass, Main G.T. Road, Gujranwala 50250',
  addressShort: 'Pindi Bypass, G.T. Road, Gujranwala',
  city: 'Gujranwala',
  country: 'Pakistan',
  deliveryCoverageEn: 'Made in Gujranwala, delivered all over Pakistan.',
  deliveryCoverageUr: 'گوجرانوالہ میں تیار، پورے پاکستان میں ڈیلیوری۔',
} as const;

export const VERIFIED_REVIEW = {
  author: 'Syed Ali',
  authorUr: 'سید علی',
  sourceEn: 'Facebook review',
  sourceUr: 'فیس بک ریویو',
  quote: 'Sturdy and well-constructed',
  introEn: 'He recommends the company on Facebook. His review in short:',
  introUr: 'انہوں نے فیس بک پر کمپنی کی سفارش کی۔ ان کے ریویو کا خلاصہ:',
  pointsEn: [
    'The warehouse is better organised and works faster.',
    'Installation went smoothly.',
    'The team knew the product and answered quickly.',
    'The racks were made to fit what he needed.',
    'He plans to buy from them again.',
  ],
  pointsUr: [
    'گودام پہلے سے زیادہ منظم ہو گیا۔',
    'فٹنگ آسانی سے ہو گئی۔',
    'ٹیم نے سوالوں کے جواب جلدی دیے۔',
    'ریک ان کی ضرورت کے مطابق بنے۔',
    'وہ دوبارہ یہیں سے خریدیں گے۔',
  ],
} as const;

export const GALLERY_ITEMS = [
  {
    id: 'post1',
    image: '/img/post1.webp',
    titleEn: 'Pharmacy, pallet, garment and heavy duty racks',
    titleUr: 'فارمیسی، پیلیٹ، گارمنٹس اور ہیوی ڈیوٹی ریک',
  },
  {
    id: 'post2',
    image: '/img/post2.webp',
    titleEn: 'Adjustable racks with sturdy frames',
    titleUr: 'مضبوط فریم کے ساتھ ایڈجسٹ ایبل ریک',
  },
  {
    id: 'post3',
    image: '/img/post3.webp',
    titleEn: 'Trolleys, pallets and warehouse racks',
    titleUr: 'ٹرالیز، پیلیٹس اور گودام کے ریک',
  },
  {
    id: 'post4',
    image: '/img/post4.webp',
    titleEn: 'Home rack in custom sizes',
    titleUr: 'آپ کے سائز کے مطابق گھریلو ریک',
  },
  {
    id: 'post5',
    image: '/img/post5.webp',
    titleEn: 'Steel shelving',
    titleUr: 'اسٹیل شیلفنگ',
  },
] as const;

export function buildGeneralWhatsAppUrl(message?: string): string {
  const text = message || 'Assalam o Alaikum, I want to ask about racks.';
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
