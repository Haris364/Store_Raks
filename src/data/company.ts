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
  deliveryCoverageUr: 'گوجرانوالہ میں تیار کردہ، پورے پاکستان میں ڈیلیوری۔',
} as const;

export const VERIFIED_REVIEW = {
  author: 'Syed Ali',
  authorUr: 'سید علی',
  sourceEn: 'Facebook review',
  sourceUr: 'فیس بک ریویو',
  quote: 'Sturdy and well-constructed',
  quoteUr: 'مضبوط اور اچھی تعمیر شدہ',
  introEn: 'He recommends the company on Facebook. His review in short:',
  introUr: 'انہوں نے فیس بک پر اس کمپنی کی سفارش کی۔ ان کا مختصر ریویو:',
  pointsEn: [
    'The warehouse is better organised and works faster.',
    'Installation went smoothly.',
    'The team knew the product and answered quickly.',
    'The racks were made to fit what he needed.',
    'He plans to buy from them again.',
  ],
  pointsUr: [
    'گودام زیادہ منظم ہوا اور کام تیزی سے چلتا ہے۔',
    'انسٹالیشن آسانی سے مکمل ہوئی۔',
    'ٹیم کو پروڈکٹ کا علم تھا اور انہوں نے فوری جواب دیا۔',
    'ریک ان کی ضرورت کے مطابق بنائے گئے۔',
    'وہ دوبارہ ان سے خریداری کرنے کا ارادہ رکھتے ہیں۔',
  ],
} as const;

export const GALLERY_ITEMS = [
  {
    id: 'post1',
    image: '/img/post1.webp',
    titleEn: 'Pharmacy, pallet, garment and heavy duty racks',
    titleUr: 'فارمیسی، پیلٹ، کپڑوں اور ہیوی ڈیوٹی ریک',
  },
  {
    id: 'post2',
    image: '/img/post2.webp',
    titleEn: 'Adjustable racks with sturdy frames',
    titleUr: 'مضبوط فریموں والے ایڈجسٹ ایبل ریک',
  },
  {
    id: 'post3',
    image: '/img/post3.webp',
    titleEn: 'Trolleys, pallets and warehouse racks',
    titleUr: 'ٹرالیز، پیلٹس اور گودام ریک',
  },
  {
    id: 'post4',
    image: '/img/post4.webp',
    titleEn: 'Home rack in custom sizes',
    titleUr: 'حسبِ ضرورت سائز میں گھریلو ریک',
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
