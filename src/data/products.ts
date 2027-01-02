import {
  BasePlateType,
  BeamProfile,
  BracingType,
  ProductTemplate,
  RackCategoryId,
  RackColorId,
  RackConfiguration,
  ShelfMaterial,
  UprightProfile,
  ValidationIssue,
} from '../types/rack';

export interface CategoryMeta {
  id: RackCategoryId;
  labelEn: string;
  labelUr: string;
  shortEn: string;
  shortUr: string;
}

export const RACK_CATEGORIES: CategoryMeta[] = [
  {
    id: 'warehouse-pallet',
    labelEn: 'Warehouse Pallet Racks',
    labelUr: 'گودام پیلٹ ریک',
    shortEn: 'Warehouse',
    shortUr: 'گودام',
  },
  {
    id: 'heavy-duty',
    labelEn: 'Heavy-Duty Racks',
    labelUr: 'ہیوی ڈیوٹی ریک',
    shortEn: 'Heavy-Duty',
    shortUr: 'ہیوی ڈیوٹی',
  },
  {
    id: 'supermarket',
    labelEn: 'Supermarket Racks',
    labelUr: 'سپر مارکیٹ ریک',
    shortEn: 'Supermarket',
    shortUr: 'سپر مارکیٹ',
  },
  {
    id: 'shop-display',
    labelEn: 'Shop Display Racks',
    labelUr: 'دکان ڈسپلے ریک',
    shortEn: 'Shop Display',
    shortUr: 'دکان ڈسپلے',
  },
  {
    id: 'pharmacy',
    labelEn: 'Pharmacy Racks',
    labelUr: 'فارمیسی ریک',
    shortEn: 'Pharmacy',
    shortUr: 'فارمیسی',
  },
  {
    id: 'office',
    labelEn: 'Office Racks',
    labelUr: 'دفتر ریک',
    shortEn: 'Office',
    shortUr: 'دفتر',
  },
  {
    id: 'home-storage',
    labelEn: 'Home Storage Racks',
    labelUr: 'گھریلو اسٹوریج ریک',
    shortEn: 'Home',
    shortUr: 'گھر',
  },
  {
    id: 'industrial-shelving',
    labelEn: 'Industrial Shelving',
    labelUr: 'صنعتی شیلفنگ',
    shortEn: 'Industrial',
    shortUr: 'صنعتی',
  },
];

export interface ColorOption {
  id: RackColorId;
  hex: string;
  labelEn: string;
  labelUr: string;
}

export const RACK_COLORS: ColorOption[] = [
  { id: 'rack-blue', hex: '#14449C', labelEn: 'Industrial Blue', labelUr: 'صنعتی نیلا' },
  { id: 'safety-orange', hex: '#E97824', labelEn: 'Safety Orange', labelUr: 'سیفٹی نارنجی' },
  { id: 'industrial-navy', hex: '#151D2B', labelEn: 'Industrial Navy', labelUr: 'صنعتی نیوی' },
  { id: 'steel-grey', hex: '#64748B', labelEn: 'Steel Grey', labelUr: 'اسٹیل گرے' },
  { id: 'clean-white', hex: '#EEF2F6', labelEn: 'Clean White', labelUr: 'صاف سفید' },
  { id: 'charcoal-black', hex: '#1F2937', labelEn: 'Charcoal Black', labelUr: 'چارکول سیاہ' },
];

export const COLOR_HEX_MAP: Record<RackColorId, string> = RACK_COLORS.reduce(
  (acc, item) => ({ ...acc, [item.id]: item.hex }),
  {} as Record<RackColorId, string>
);

export const SHELF_MATERIALS: {
  id: ShelfMaterial;
  labelEn: string;
  labelUr: string;
  color: string;
  metalness: number;
  roughness: number;
}[] = [
  {
    id: 'powder-coated-steel',
    labelEn: 'Powder-Coated Steel',
    labelUr: 'پاؤڈر کوٹڈ اسٹیل',
    color: '#CBD5E1',
    metalness: 0.45,
    roughness: 0.38,
  },
  {
    id: 'galvanized-steel',
    labelEn: 'Galvanized Steel',
    labelUr: 'جستی اسٹیل',
    color: '#B8C2CC',
    metalness: 0.78,
    roughness: 0.28,
  },
  {
    id: 'wire-mesh',
    labelEn: 'Wire Mesh Decking',
    labelUr: 'وائر میش ڈیکنگ',
    color: '#94A3B8',
    metalness: 0.72,
    roughness: 0.32,
  },
  {
    id: 'engineered-wood',
    labelEn: 'Engineered Wood / MDF',
    labelUr: 'انجینئرڈ لکڑی / MDF',
    color: '#C99B6B',
    metalness: 0.05,
    roughness: 0.75,
  },
  {
    id: 'stainless-steel',
    labelEn: 'Stainless Steel',
    labelUr: 'سٹین لیس اسٹیل',
    color: '#DCE3EA',
    metalness: 0.88,
    roughness: 0.18,
  },
];

export const UPRIGHT_PROFILES: { id: UprightProfile; labelEn: string; labelUr: string }[] = [
  { id: 'c-channel', labelEn: 'Standard C-Channel', labelUr: 'معیاری C-چینل' },
  { id: 'heavy-box', labelEn: 'Heavy Box Upright', labelUr: 'ہیوی باکس اپرائٹ' },
  { id: 'slotted-angle', labelEn: 'Slotted Angle', labelUr: 'سلاٹڈ اینگل' },
];

export const BEAM_PROFILES: { id: BeamProfile; labelEn: string; labelUr: string }[] = [
  { id: 'step-beam', labelEn: 'Step Beam', labelUr: 'اسٹیپ بیم' },
  { id: 'box-beam', labelEn: 'Box Beam', labelUr: 'باکس بیم' },
  { id: 'channel-beam', labelEn: 'Channel Beam', labelUr: 'چینل بیم' },
];

export const BRACING_OPTIONS: { id: BracingType; labelEn: string; labelUr: string }[] = [
  { id: 'diagonal-z', labelEn: 'Diagonal Z-Bracing', labelUr: 'ڈایگونل Z-بریسنگ' },
  { id: 'heavy-x', labelEn: 'Heavy X-Bracing', labelUr: 'ہیوی X-بریسنگ' },
  { id: 'horizontal-only', labelEn: 'Horizontal Tie Bars', labelUr: 'افقی ٹائی بارز' },
];

export const BASE_PLATE_OPTIONS: { id: BasePlateType; labelEn: string; labelUr: string }[] = [
  { id: 'standard-footplate', labelEn: 'Standard Footplates', labelUr: 'معیاری فٹ پلیٹس' },
  { id: 'heavy-anchor', labelEn: 'Heavy Bolted Anchor Plates', labelUr: 'ہیوی بولٹڈ اینکر پلیٹس' },
];

const ALL_COLORS: RackColorId[] = [
  'rack-blue',
  'safety-orange',
  'industrial-navy',
  'steel-grey',
  'clean-white',
  'charcoal-black',
];

const ALL_MATERIALS: ShelfMaterial[] = [
  'powder-coated-steel',
  'galvanized-steel',
  'wire-mesh',
  'engineered-wood',
  'stainless-steel',
];

/**
 * All 14 verified Rack Storage Solutions products preserved from the live demo,
 * enriched with realistic mm dimension ranges and procedural 3D variant mappings.
 * Note: verifiedUnitPricePkr is strictly null (quotation-based) — never invent prices.
 */
export const PRODUCTS: ProductTemplate[] = [
  {
    id: 'pallet-rack',
    name: 'Pallet rack',
    nameUr: 'پیلٹ ریک',
    category: 'warehouse-pallet',
    legacyCategory: 'warehouse',
    styleVariant: 'pallet',
    description: 'For full pallets, loaded by forklift.',
    descriptionUr: 'مکمل پیلٹس کے لیے، فورک لفٹ سے لوڈ کیے جاتے ہیں۔',
    image: '/img/pallet.webp',
    dimensions: {
      heightMm: { min: 2000, max: 6000, step: 100, defaultValue: 3600 },
      widthMm: { min: 1500, max: 3600, step: 100, defaultValue: 2700 },
      depthMm: { min: 800, max: 1200, step: 50, defaultValue: 1000 },
    },
    shelves: { min: 2, max: 6, defaultCount: 3 },
    defaults: {
      uprightProfile: 'heavy-box',
      beamProfile: 'step-beam',
      bracing: 'diagonal-z',
      basePlate: 'heavy-anchor',
      shelfMaterial: 'wire-mesh',
      frameColor: 'rack-blue',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['wire-mesh', 'galvanized-steel', 'powder-coated-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'supermarket-display-rack',
    name: 'Supermarket display rack',
    nameUr: 'سپر مارکیٹ ڈسپلے ریک',
    category: 'supermarket',
    legacyCategory: 'shop',
    styleVariant: 'supermarket',
    description: 'Aisle shelving that puts every product in view.',
    descriptionUr: 'گلیارے کی شیلفنگ جس سے ہر پروڈکٹ نظر آتی ہے۔',
    image: '/img/supermarket.webp',
    dimensions: {
      heightMm: { min: 1200, max: 2600, step: 100, defaultValue: 2000 },
      widthMm: { min: 900, max: 2400, step: 100, defaultValue: 1200 },
      depthMm: { min: 350, max: 900, step: 50, defaultValue: 500 },
    },
    shelves: { min: 3, max: 8, defaultCount: 5 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'clean-white',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['powder-coated-steel', 'stainless-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'pharmacy-rack',
    name: 'Pharmacy rack',
    nameUr: 'فارمیسی ریک',
    category: 'pharmacy',
    legacyCategory: 'shop',
    styleVariant: 'pharmacy',
    description: 'Close shelves that keep medicines in order.',
    descriptionUr: 'قریبی شیلفیں جو ادویات کو ترتیب میں رکھتی ہیں۔',
    image: '/img/pharmacy.webp',
    dimensions: {
      heightMm: { min: 1500, max: 2600, step: 100, defaultValue: 2100 },
      widthMm: { min: 900, max: 2400, step: 100, defaultValue: 1200 },
      depthMm: { min: 300, max: 600, step: 50, defaultValue: 400 },
    },
    shelves: { min: 4, max: 10, defaultCount: 7 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'clean-white',
      beamColor: 'rack-blue',
    },
    availableMaterials: ['powder-coated-steel', 'stainless-steel'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'long-span-shelving',
    name: 'Long span shelving',
    nameUr: 'لانگ اسپین شیلفنگ',
    category: 'heavy-duty',
    legacyCategory: 'warehouse',
    styleVariant: 'shelving',
    description: 'Wide, strong shelves for cartons picked by hand.',
    descriptionUr: 'ہاتھ سے اٹھائے جانے والے کارٹنز کے لیے چوڑی، مضبوط شیلفیں۔',
    image: '/img/longspan.webp',
    dimensions: {
      heightMm: { min: 1500, max: 4500, step: 100, defaultValue: 2400 },
      widthMm: { min: 1200, max: 3000, step: 100, defaultValue: 2000 },
      depthMm: { min: 450, max: 1000, step: 50, defaultValue: 600 },
    },
    shelves: { min: 2, max: 7, defaultCount: 4 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'step-beam',
      bracing: 'diagonal-z',
      basePlate: 'heavy-anchor',
      shelfMaterial: 'galvanized-steel',
      frameColor: 'rack-blue',
      beamColor: 'safety-orange',
    },
    availableMaterials: ALL_MATERIALS,
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'grocery-wall-rack',
    name: 'Grocery wall rack',
    nameUr: 'گروسری وال ریک',
    category: 'shop-display',
    legacyCategory: 'shop',
    styleVariant: 'supermarket',
    description: 'Stands against the wall and frees up the floor.',
    descriptionUr: 'دیوار کے ساتھ لگتا ہے اور فرش کی جگہ بچاتا ہے۔',
    image: '/img/wall.webp',
    dimensions: {
      heightMm: { min: 1400, max: 2600, step: 100, defaultValue: 2100 },
      widthMm: { min: 900, max: 2400, step: 100, defaultValue: 1200 },
      depthMm: { min: 300, max: 650, step: 50, defaultValue: 450 },
    },
    shelves: { min: 3, max: 8, defaultCount: 5 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'industrial-navy',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['powder-coated-steel', 'galvanized-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'cantilever-rack',
    name: 'Cantilever rack',
    nameUr: 'کینٹی لیور ریک',
    category: 'heavy-duty',
    legacyCategory: 'warehouse',
    styleVariant: 'cantilever',
    description: 'Open arms for pipes, bars and timber.',
    descriptionUr: 'پائپوں، بارز اور لکڑی کے لیے کھلے بازو۔',
    image: '/img/cantilever.webp',
    dimensions: {
      heightMm: { min: 2000, max: 5000, step: 100, defaultValue: 3000 },
      widthMm: { min: 1500, max: 3600, step: 100, defaultValue: 2400 },
      depthMm: { min: 600, max: 1200, step: 50, defaultValue: 900 },
    },
    shelves: { min: 2, max: 6, defaultCount: 4 },
    defaults: {
      uprightProfile: 'heavy-box',
      beamProfile: 'box-beam',
      bracing: 'heavy-x',
      basePlate: 'heavy-anchor',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'industrial-navy',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['powder-coated-steel', 'galvanized-steel'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'file-and-record-rack',
    name: 'File and record rack',
    nameUr: 'فائل اور ریکارڈ ریک',
    category: 'office',
    legacyCategory: 'office-home',
    styleVariant: 'shelving',
    description: 'Every file labelled and easy to find.',
    descriptionUr: 'ہر فائل لیبل شدہ اور آسانی سے ملنے والی۔',
    image: '/img/file.webp',
    dimensions: {
      heightMm: { min: 1500, max: 2600, step: 100, defaultValue: 2100 },
      widthMm: { min: 900, max: 2000, step: 100, defaultValue: 1200 },
      depthMm: { min: 300, max: 600, step: 50, defaultValue: 400 },
    },
    shelves: { min: 3, max: 8, defaultCount: 6 },
    defaults: {
      uprightProfile: 'slotted-angle',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'steel-grey',
      beamColor: 'industrial-navy',
    },
    availableMaterials: ['powder-coated-steel', 'galvanized-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'mezzanine-floor',
    name: 'Mezzanine floor',
    nameUr: 'میزانائن فلور',
    category: 'warehouse-pallet',
    legacyCategory: 'warehouse',
    styleVariant: 'mezzanine',
    description: 'A second floor inside your warehouse.',
    descriptionUr: 'آپ کے گودام کے اندر دوسری منزل۔',
    image: '/img/mezzanine.webp',
    dimensions: {
      heightMm: { min: 2600, max: 6000, step: 100, defaultValue: 4200 },
      widthMm: { min: 2000, max: 4000, step: 100, defaultValue: 3000 },
      depthMm: { min: 1200, max: 2400, step: 100, defaultValue: 1800 },
    },
    shelves: { min: 2, max: 4, defaultCount: 2 },
    defaults: {
      uprightProfile: 'heavy-box',
      beamProfile: 'box-beam',
      bracing: 'heavy-x',
      basePlate: 'heavy-anchor',
      shelfMaterial: 'galvanized-steel',
      frameColor: 'industrial-navy',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['galvanized-steel', 'powder-coated-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'cosmetic-display-rack',
    name: 'Cosmetic display rack',
    nameUr: 'کاسمیٹک ڈسپلے ریک',
    category: 'shop-display',
    legacyCategory: 'shop',
    styleVariant: 'pharmacy',
    description: 'Slim shelves for small, bright items.',
    descriptionUr: 'چھوٹی، چمکدار اشیا کے لیے پتلی شیلفیں۔',
    image: '/img/cosmetic.webp',
    dimensions: {
      heightMm: { min: 1200, max: 2400, step: 100, defaultValue: 1900 },
      widthMm: { min: 800, max: 2000, step: 100, defaultValue: 1200 },
      depthMm: { min: 250, max: 500, step: 50, defaultValue: 350 },
    },
    shelves: { min: 4, max: 9, defaultCount: 6 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'clean-white',
      beamColor: 'charcoal-black',
    },
    availableMaterials: ['powder-coated-steel', 'stainless-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'carton-flow-rack',
    name: 'Carton flow rack',
    nameUr: 'کارٹن فلو ریک',
    category: 'warehouse-pallet',
    legacyCategory: 'warehouse',
    styleVariant: 'carton-flow',
    description: 'Tilted shelves that roll stock to the front.',
    descriptionUr: 'جھکی ہوئی شیلفیں جو سامان آگے کی طرف رول کرتی ہیں۔',
    image: '/img/flow.webp',
    dimensions: {
      heightMm: { min: 1800, max: 3600, step: 100, defaultValue: 2400 },
      widthMm: { min: 1200, max: 2800, step: 100, defaultValue: 1800 },
      depthMm: { min: 800, max: 1600, step: 50, defaultValue: 1200 },
    },
    shelves: { min: 2, max: 6, defaultCount: 4 },
    defaults: {
      uprightProfile: 'heavy-box',
      beamProfile: 'step-beam',
      bracing: 'diagonal-z',
      basePlate: 'heavy-anchor',
      shelfMaterial: 'galvanized-steel',
      frameColor: 'rack-blue',
      beamColor: 'safety-orange',
    },
    availableMaterials: ['galvanized-steel', 'powder-coated-steel', 'wire-mesh'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'kitchen-and-store-room-rack',
    name: 'Kitchen and store room rack',
    nameUr: 'کچن اور اسٹور روم ریک',
    category: 'home-storage',
    legacyCategory: 'office-home',
    styleVariant: 'shelving',
    description: 'Tidy shelves for tins, jars and boxes at home.',
    descriptionUr: 'گھر میں ڈبے، جار اور بکس کے لیے مرتب شیلفیں۔',
    image: '/img/kitchen.webp',
    dimensions: {
      heightMm: { min: 1200, max: 2400, step: 100, defaultValue: 1800 },
      widthMm: { min: 600, max: 1800, step: 100, defaultValue: 1000 },
      depthMm: { min: 300, max: 600, step: 50, defaultValue: 400 },
    },
    shelves: { min: 3, max: 7, defaultCount: 5 },
    defaults: {
      uprightProfile: 'slotted-angle',
      beamProfile: 'channel-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'stainless-steel',
      frameColor: 'steel-grey',
      beamColor: 'steel-grey',
    },
    availableMaterials: ['stainless-steel', 'powder-coated-steel', 'galvanized-steel', 'engineered-wood'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'plastic-bin-rack',
    name: 'Plastic bin rack',
    nameUr: 'پلاسٹک بن ریک',
    category: 'industrial-shelving',
    legacyCategory: 'warehouse',
    styleVariant: 'bin-rack',
    description: 'Pick bins for nuts, bolts and small parts.',
    descriptionUr: 'گری دار میوے، بولٹ اور چھوٹے پرزوں کے لیے پک بنز۔',
    image: '/img/bins.webp',
    dimensions: {
      heightMm: { min: 1200, max: 2400, step: 100, defaultValue: 1800 },
      widthMm: { min: 900, max: 2000, step: 100, defaultValue: 1200 },
      depthMm: { min: 300, max: 600, step: 50, defaultValue: 450 },
    },
    shelves: { min: 3, max: 8, defaultCount: 5 },
    defaults: {
      uprightProfile: 'c-channel',
      beamProfile: 'channel-beam',
      bracing: 'diagonal-z',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'industrial-navy',
      beamColor: 'rack-blue',
    },
    availableMaterials: ['powder-coated-steel', 'galvanized-steel'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'slotted-angle-rack',
    name: 'Slotted angle rack',
    nameUr: 'سلاٹڈ اینگل ریک',
    category: 'industrial-shelving',
    legacyCategory: 'warehouse',
    styleVariant: 'shelving',
    description: 'Bolted angles with shelves you can move.',
    descriptionUr: 'بولٹڈ اینگلز جن کی شیلفیں آپ منتقل کر سکتے ہیں۔',
    image: '/img/slotted.webp',
    dimensions: {
      heightMm: { min: 1200, max: 3000, step: 100, defaultValue: 2100 },
      widthMm: { min: 900, max: 2100, step: 100, defaultValue: 1200 },
      depthMm: { min: 300, max: 750, step: 50, defaultValue: 450 },
    },
    shelves: { min: 3, max: 8, defaultCount: 5 },
    defaults: {
      uprightProfile: 'slotted-angle',
      beamProfile: 'channel-beam',
      bracing: 'diagonal-z',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'steel-grey',
      beamColor: 'safety-orange',
    },
    availableMaterials: ALL_MATERIALS,
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
  {
    id: 'staff-lockers',
    name: 'Staff lockers',
    nameUr: 'اسٹاف لاکرز',
    category: 'office',
    legacyCategory: 'office-home',
    styleVariant: 'locker',
    description: 'Steel lockers for workers and offices.',
    descriptionUr: 'مزدوروں اور دفاتر کے لیے اسٹیل لاکرز۔',
    image: '/img/lockers.webp',
    dimensions: {
      heightMm: { min: 1500, max: 2200, step: 100, defaultValue: 1800 },
      widthMm: { min: 600, max: 1800, step: 100, defaultValue: 1200 },
      depthMm: { min: 350, max: 600, step: 50, defaultValue: 450 },
    },
    shelves: { min: 2, max: 6, defaultCount: 4 },
    defaults: {
      uprightProfile: 'heavy-box',
      beamProfile: 'box-beam',
      bracing: 'horizontal-only',
      basePlate: 'standard-footplate',
      shelfMaterial: 'powder-coated-steel',
      frameColor: 'steel-grey',
      beamColor: 'industrial-navy',
    },
    availableMaterials: ['powder-coated-steel', 'galvanized-steel'],
    availableColors: ALL_COLORS,
    verifiedUnitPricePkr: null,
  },
];

export function getProductById(id: string): ProductTemplate {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

export function getCategoryMeta(id: RackCategoryId): CategoryMeta {
  return RACK_CATEGORIES.find((c) => c.id === id) || RACK_CATEGORIES[0];
}

/**
 * Minimum vertical clearance between shelf levels (mm).
 */
export const MIN_SHELF_CLEARANCE_MM = 150;
/** Minimum distance from floor / top of upright to a shelf (mm). */
export const SHELF_EDGE_MARGIN_MM = 100;

/**
 * Generates evenly distributed shelf elevations (mm from floor) inside the upright height.
 * Always sorted ascending, within margins, and guaranteed >= MIN_SHELF_CLEARANCE_MM apart
 * where physically possible (otherwise clamps shelf count to available capacity).
 */
export function computeUniformShelfPositions(heightMm: number, shelfCount: number): number[] {
  if (!Number.isFinite(heightMm) || heightMm <= SHELF_EDGE_MARGIN_MM * 2) {
    return [SHELF_EDGE_MARGIN_MM];
  }
  const margin = SHELF_EDGE_MARGIN_MM;
  const usable = Math.max(0, heightMm - margin * 2);
  const maxFit = Math.floor(usable / MIN_SHELF_CLEARANCE_MM) + 1;
  const count = Math.max(1, Math.min(shelfCount, maxFit));

  if (count <= 1) {
    return [Math.round(heightMm / 2 / 25) * 25];
  }

  const step = usable / (count - 1);
  const positions: number[] = [];
  for (let i = 0; i < count; i++) {
    const raw = margin + i * step;
    // Round inward toward the centre so rounding never exceeds margins or reduces clearance
    const rounded = Math.round(raw / 25) * 25;
    positions.push(Math.max(margin, Math.min(heightMm - margin, rounded)));
  }

  // Deduplicate (defensive guard for very small heights) while preserving order
  const unique = positions.filter((pos, i) => i === 0 || pos > positions[i - 1]);
  return unique;
}

/**
 * Normalises arbitrary shelf elevations into a valid, ascending list that respects
 * edge margins and minimum clearance. Used when height changes or custom levels are edited.
 */
export function normalizeShelfPositions(
  positions: number[],
  heightMm: number,
  maxCount: number
): number[] {
  const min = SHELF_EDGE_MARGIN_MM;
  const max = Math.max(min, heightMm - SHELF_EDGE_MARGIN_MM);
  const maxFit = Math.max(1, Math.floor((max - min) / MIN_SHELF_CLEARANCE_MM) + 1);
  const limit = Math.min(maxCount, maxFit);

  const sorted = [...positions]
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b)
    .slice(0, limit)
    .map((pos) => Math.max(min, Math.min(max, Math.round(pos / 25) * 25)));

  const result: number[] = [];
  for (const pos of sorted) {
    if (result.length === 0 || pos - result[result.length - 1] >= MIN_SHELF_CLEARANCE_MM) {
      result.push(pos);
    } else if (result.length > 0) {
      const pushed = Math.min(max, result[result.length - 1] + MIN_SHELF_CLEARANCE_MM);
      if (pushed - result[result.length - 1] >= MIN_SHELF_CLEARANCE_MM) result.push(pushed);
    }
  }
  return result;
}

export function createDefaultConfig(product: ProductTemplate): RackConfiguration {
  const heightMm = product.dimensions.heightMm.defaultValue;
  const shelfCount = product.shelves.defaultCount;
  return {
    productId: product.id,
    heightMm,
    widthMm: product.dimensions.widthMm.defaultValue,
    depthMm: product.dimensions.depthMm.defaultValue,
    shelfCount,
    spacingMode: 'uniform',
    shelfPositionsMm: computeUniformShelfPositions(heightMm, shelfCount),
    uprightProfile: product.defaults.uprightProfile,
    beamProfile: product.defaults.beamProfile,
    bracing: product.defaults.bracing,
    basePlate: product.defaults.basePlate,
    shelfMaterial: product.defaults.shelfMaterial,
    frameColor: product.defaults.frameColor,
    beamColor: product.defaults.beamColor,
    quantity: 1,
  };
}

/**
 * Structural & dimensional compatibility validator.
 * Never invents unverified load-bearing capacity ratings; validates geometry and clear spacing only.
 */
export function validateConfiguration(
  config: RackConfiguration,
  product: ProductTemplate
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (
    !Number.isFinite(config.heightMm) ||
    config.heightMm < product.dimensions.heightMm.min ||
    config.heightMm > product.dimensions.heightMm.max
  ) {
    issues.push({
      severity: 'error',
      messageEn: `Height must be between ${product.dimensions.heightMm.min} mm and ${product.dimensions.heightMm.max} mm for ${product.name}.`,
      messageUr: `${product.nameUr} کے لیے اونچائی ${product.dimensions.heightMm.min} mm اور ${product.dimensions.heightMm.max} mm کے درمیان ہونی چاہیے۔`,
    });
  }

  if (
    !Number.isFinite(config.widthMm) ||
    config.widthMm < product.dimensions.widthMm.min ||
    config.widthMm > product.dimensions.widthMm.max
  ) {
    issues.push({
      severity: 'error',
      messageEn: `Width must be between ${product.dimensions.widthMm.min} mm and ${product.dimensions.widthMm.max} mm.`,
      messageUr: `چوڑائی ${product.dimensions.widthMm.min} mm اور ${product.dimensions.widthMm.max} mm کے درمیان ہونی چاہیے۔`,
    });
  }

  if (
    !Number.isFinite(config.depthMm) ||
    config.depthMm < product.dimensions.depthMm.min ||
    config.depthMm > product.dimensions.depthMm.max
  ) {
    issues.push({
      severity: 'error',
      messageEn: `Depth must be between ${product.dimensions.depthMm.min} mm and ${product.dimensions.depthMm.max} mm.`,
      messageUr: `گہرائی ${product.dimensions.depthMm.min} mm اور ${product.dimensions.depthMm.max} mm کے درمیان ہونی چاہیے۔`,
    });
  }

  if (
    !Number.isInteger(config.shelfCount) ||
    config.shelfCount < product.shelves.min ||
    config.shelfCount > product.shelves.max
  ) {
    issues.push({
      severity: 'error',
      messageEn: `Shelf levels must be between ${product.shelves.min} and ${product.shelves.max}.`,
      messageUr: `شیلف کی تعداد ${product.shelves.min} اور ${product.shelves.max} کے درمیان ہونی چاہیے۔`,
    });
  }

  if (
    !Number.isInteger(config.quantity) ||
    config.quantity < 1 ||
    config.quantity > 500
  ) {
    issues.push({
      severity: 'error',
      messageEn: 'Quantity must be between 1 and 500.',
      messageUr: 'تعداد 1 اور 500 کے درمیان ہونی چاہیے۔',
    });
  }

  if (
    !Array.isArray(config.shelfPositionsMm) ||
    config.shelfPositionsMm.length !== config.shelfCount
  ) {
    issues.push({
      severity: 'error',
      messageEn: 'Shelf elevation list does not match the selected shelf count.',
      messageUr: 'شیلف کی بلندیوں کی فہرست منتخب شیلف کی تعداد سے میل نہیں کھاتی۔',
    });
  } else {
    const positions = config.shelfPositionsMm;
    if (positions.some((p) => !Number.isFinite(p))) {
      issues.push({
        severity: 'error',
        messageEn: 'Shelf elevations must be valid numbers.',
        messageUr: 'شیلف کی بلندیاں درست اعداد ہونی چاہئیں۔',
      });
    } else {
      if (
        positions.some(
          (p) => p < SHELF_EDGE_MARGIN_MM || p > config.heightMm - SHELF_EDGE_MARGIN_MM
        )
      ) {
        issues.push({
          severity: 'error',
          messageEn: `Every shelf must sit at least ${SHELF_EDGE_MARGIN_MM} mm from the floor and the top of the uprights.`,
          messageUr: `ہر شیلف فرش اور اپرائٹ کے اوپر سے کم از کم ${SHELF_EDGE_MARGIN_MM} mm دور ہونی چاہیے۔`,
        });
      }

      let unordered = false;
      let tooClose = false;
      let closeGap = 0;
      for (let i = 1; i < positions.length; i++) {
        if (positions[i] <= positions[i - 1]) unordered = true;
        const gap = positions[i] - positions[i - 1];
        if (gap < MIN_SHELF_CLEARANCE_MM) {
          tooClose = true;
          closeGap = gap;
        }
      }

      if (unordered) {
        issues.push({
          severity: 'error',
          messageEn: 'Shelf elevations must be in ascending order from the floor.',
          messageUr: 'شیلف کی بلندیاں فرش سے اوپر کی طرف بڑھتی ترتیب میں ہونی چاہئیں۔',
        });
      }
      if (tooClose) {
        issues.push({
          severity: 'error',
          messageEn: `Adjacent shelves must be at least ${MIN_SHELF_CLEARANCE_MM} mm apart (found ${closeGap} mm).`,
          messageUr: `ملحقہ شیلفوں کے درمیان کم از کم ${MIN_SHELF_CLEARANCE_MM} mm فاصلہ ہونا چاہیے (موجودہ ${closeGap} mm)۔`,
        });
      }
    }
  }

  // Tall & shallow advisory (floor anchoring recommendation, no invented load rating)
  if (config.heightMm / config.depthMm > 6.5 && config.basePlate !== 'heavy-anchor') {
    issues.push({
      severity: 'warning',
      messageEn:
        'Tall & narrow profile detected. Heavy bolted anchor plates or wall fixing are advised—confirm with our engineering team on WhatsApp.',
      messageUr:
        'اونچا اور تنگ پروفائل ہے۔ ہیوی بولٹڈ اینکر پلیٹس یا دیوار سے فکسنگ کی سفارش کی جاتی ہے—واٹس ایپ پر ہماری انجینئرنگ ٹیم سے تصدیق کریں۔',
    });
  }

  // Wide span with slotted angle advisory
  if (config.widthMm >= 2200 && config.uprightProfile === 'slotted-angle') {
    issues.push({
      severity: 'warning',
      messageEn:
        'Wide bay span selected with slotted angle uprights. Consider C-Channel or Heavy Box uprights for industrial rigidity.',
      messageUr:
        'چوڑے اسپین کے لیے سلاٹڈ اینگل اپرائٹس منتخب ہیں۔ صنعتی مضبوطی کے لیے C-چینل یا ہیوی باکس اپرائٹس تجویز ہیں۔',
    });
  }

  return issues;
}

export function formatMmWithFeet(mm: number): string {
  const feet = (mm / 304.8).toFixed(1);
  return `${mm} mm (${feet} ft)`;
}

export interface PriceEstimateResult {
  hasVerifiedPrice: boolean;
  totalPkr: number | null;
  labelEn: string;
  labelUr: string;
}

export function calculatePriceEstimate(
  config: RackConfiguration,
  product: ProductTemplate
): PriceEstimateResult {
  if (product.verifiedUnitPricePkr !== null) {
    const total = product.verifiedUnitPricePkr * config.quantity;
    return {
      hasVerifiedPrice: true,
      totalPkr: total,
      labelEn: `PKR ${total.toLocaleString()}`,
      labelUr: `PKR ${total.toLocaleString()}`,
    };
  }
  return {
    hasVerifiedPrice: false,
    totalPkr: null,
    labelEn: 'Price available on quotation.',
    labelUr: 'قیمت کوٹیشن پر دستیاب ہے۔',
  };
}
