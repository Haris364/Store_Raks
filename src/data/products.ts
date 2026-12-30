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
    labelUr: 'ویئرہاؤس پیلیٹ ریک',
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
    labelUr: 'شاپ ڈسپلے ریک',
    shortEn: 'Shop Display',
    shortUr: 'شاپ ڈسپلے',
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
    labelUr: 'آفس ریک',
    shortEn: 'Office',
    shortUr: 'دفتر',
  },
  {
    id: 'home-storage',
    labelEn: 'Home Storage Racks',
    labelUr: 'ہوم اسٹوریج ریک',
    shortEn: 'Home',
    shortUr: 'گھر',
  },
  {
    id: 'industrial-shelving',
    labelEn: 'Industrial Shelving',
    labelUr: 'انڈسٹریل شیلفنگ',
    shortEn: 'Industrial',
    shortUr: 'انڈسٹریل',
  },
];

export interface ColorOption {
  id: RackColorId;
  hex: string;
  labelEn: string;
  labelUr: string;
}

export const RACK_COLORS: ColorOption[] = [
  { id: 'rack-blue', hex: '#14449C', labelEn: 'Industrial Blue', labelUr: 'انڈسٹریل نیلا' },
  { id: 'safety-orange', hex: '#E97824', labelEn: 'Safety Orange', labelUr: 'سیفٹی نارنجی' },
  { id: 'industrial-navy', hex: '#151D2B', labelEn: 'Industrial Navy', labelUr: 'انڈسٹریل نیوی' },
  { id: 'steel-grey', hex: '#64748B', labelEn: 'Steel Grey', labelUr: 'اسٹیل گرے' },
  { id: 'clean-white', hex: '#EEF2F6', labelEn: 'Clean White', labelUr: 'سفید' },
  { id: 'charcoal-black', hex: '#1F2937', labelEn: 'Charcoal Black', labelUr: 'چارکول بلیک' },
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
    labelUr: 'گیلوانائزڈ اسٹیل',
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
    labelUr: 'لکڑی / ایم ڈی ایف شیلف',
    color: '#C99B6B',
    metalness: 0.05,
    roughness: 0.75,
  },
  {
    id: 'stainless-steel',
    labelEn: 'Stainless Steel',
    labelUr: 'اسٹینلیس اسٹیل',
    color: '#DCE3EA',
    metalness: 0.88,
    roughness: 0.18,
  },
];

export const UPRIGHT_PROFILES: { id: UprightProfile; labelEn: string; labelUr: string }[] = [
  { id: 'c-channel', labelEn: 'Standard C-Channel', labelUr: 'اسٹینڈرڈ سی چینل' },
  { id: 'heavy-box', labelEn: 'Heavy Box Upright', labelUr: 'ہیوی باکس ستون' },
  { id: 'slotted-angle', labelEn: 'Slotted Angle', labelUr: 'سلاٹڈ اینگل' },
];

export const BEAM_PROFILES: { id: BeamProfile; labelEn: string; labelUr: string }[] = [
  { id: 'step-beam', labelEn: 'Step Beam', labelUr: 'اسٹیپ بیم' },
  { id: 'box-beam', labelEn: 'Box Beam', labelUr: 'باکس بیم' },
  { id: 'channel-beam', labelEn: 'Channel Beam', labelUr: 'چینل بیم' },
];

export const BRACING_OPTIONS: { id: BracingType; labelEn: string; labelUr: string }[] = [
  { id: 'diagonal-z', labelEn: 'Diagonal Z-Bracing', labelUr: 'ترچھا زیڈ بریسنگ' },
  { id: 'heavy-x', labelEn: 'Heavy X-Bracing', labelUr: 'ہیوی ایکس بریسنگ' },
  { id: 'horizontal-only', labelEn: 'Horizontal Tie Bars', labelUr: 'سیدھے ٹائی بارز' },
];

export const BASE_PLATE_OPTIONS: { id: BasePlateType; labelEn: string; labelUr: string }[] = [
  { id: 'standard-footplate', labelEn: 'Standard Footplates', labelUr: 'اسٹینڈرڈ فٹ پلیٹ' },
  { id: 'heavy-anchor', labelEn: 'Heavy Bolted Anchor Plates', labelUr: 'ہیوی اینکر پلیٹس' },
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
    nameUr: 'پیلیٹ ریک',
    category: 'warehouse-pallet',
    legacyCategory: 'warehouse',
    styleVariant: 'pallet',
    description: 'For full pallets, loaded by forklift.',
    descriptionUr: 'بھرے پیلیٹ اور فورک لفٹ کے لیے۔',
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
    descriptionUr: 'ہر پروڈکٹ صاف نظر آئے۔',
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
    descriptionUr: 'دوائیں ترتیب سے رکھیں۔',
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
    descriptionUr: 'کارٹن کے لیے چوڑے اور مضبوط شیلف۔',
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
    descriptionUr: 'دیوار کے ساتھ لگے، فرش خالی رہے۔',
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
    descriptionUr: 'پائپ، سریا اور لکڑی کے لیے۔',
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
    descriptionUr: 'ہر فائل فوراً مل جائے۔',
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
    nameUr: 'میزنائن فلور',
    category: 'warehouse-pallet',
    legacyCategory: 'warehouse',
    styleVariant: 'mezzanine',
    description: 'A second floor inside your warehouse.',
    descriptionUr: 'گودام کے اندر دوسری منزل۔',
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
    descriptionUr: 'چھوٹی چیزوں کے لیے پتلے شیلف۔',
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
    descriptionUr: 'سامان خود آگے آتا ہے۔',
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
    descriptionUr: 'گھر کے ڈبے اور جار ترتیب سے۔',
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
    descriptionUr: 'نٹ بولٹ اور چھوٹے پرزوں کے لیے۔',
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
    descriptionUr: 'شیلف اوپر نیچے کیے جا سکتے ہیں۔',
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
    nameUr: 'اسٹاف لاکر',
    category: 'office',
    legacyCategory: 'office-home',
    styleVariant: 'locker',
    description: 'Steel lockers for workers and offices.',
    descriptionUr: 'ملازمین اور دفاتر کے لیے اسٹیل لاکر۔',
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
 * Generates evenly distributed shelf elevations (mm from floor) inside the upright height.
 */
export function computeUniformShelfPositions(heightMm: number, shelfCount: number): number[] {
  const bottomOffset = Math.min(180, Math.round(heightMm * 0.08));
  const topOffset = Math.min(220, Math.round(heightMm * 0.09));
  const usable = Math.max(200, heightMm - bottomOffset - topOffset);

  if (shelfCount <= 1) {
    return [Math.round(heightMm / 2)];
  }
  const positions: number[] = [];
  for (let i = 0; i < shelfCount; i++) {
    const ratio = i / (shelfCount - 1);
    const pos = Math.round((bottomOffset + ratio * usable) / 25) * 25;
    positions.push(pos);
  }
  return positions;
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

  if (config.heightMm < product.dimensions.heightMm.min || config.heightMm > product.dimensions.heightMm.max) {
    issues.push({
      severity: 'error',
      messageEn: `Height must be between ${product.dimensions.heightMm.min} mm and ${product.dimensions.heightMm.max} mm for ${product.name}.`,
      messageUr: `${product.nameUr} کے لیے اونچائی ${product.dimensions.heightMm.min} سے ${product.dimensions.heightMm.max} ملی میٹر کے درمیان ہونی چاہیے۔`,
    });
  }

  if (config.widthMm < product.dimensions.widthMm.min || config.widthMm > product.dimensions.widthMm.max) {
    issues.push({
      severity: 'error',
      messageEn: `Width must be between ${product.dimensions.widthMm.min} mm and ${product.dimensions.widthMm.max} mm.`,
      messageUr: `چوڑائی ${product.dimensions.widthMm.min} سے ${product.dimensions.widthMm.max} ملی میٹر کے درمیان ہونی چاہیے۔`,
    });
  }

  if (config.depthMm < product.dimensions.depthMm.min || config.depthMm > product.dimensions.depthMm.max) {
    issues.push({
      severity: 'error',
      messageEn: `Depth must be between ${product.dimensions.depthMm.min} mm and ${product.dimensions.depthMm.max} mm.`,
      messageUr: `گہرائی ${product.dimensions.depthMm.min} سے ${product.dimensions.depthMm.max} ملی میٹر کے درمیان ہونی چاہیے۔`,
    });
  }

  // Minimum vertical clearance check between adjacent shelves
  const sorted = [...config.shelfPositionsMm].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    const gap = sorted[i] - sorted[i - 1];
    if (gap < 150) {
      issues.push({
        severity: 'error',
        messageEn: `Shelf levels ${i} and ${i + 1} are only ${gap} mm apart (minimum 150 mm clearance recommended).`,
        messageUr: `شیلف لیول ${i} اور ${i + 1} کے درمیان فاصلہ صرف ${gap} ملی میٹر ہے (کم از کم 150 ملی میٹر ضروری ہے)۔`,
      });
      break;
    }
  }

  // Tall & shallow advisory (floor anchoring recommendation, no invented load rating)
  if (config.heightMm / config.depthMm > 6.5 && config.basePlate !== 'heavy-anchor') {
    issues.push({
      severity: 'warning',
      messageEn:
        'Tall & narrow profile detected. Heavy bolted anchor plates or wall fixing are advised—confirm with our engineering team on WhatsApp.',
      messageUr:
        'اونچا اور کم گہرا ڈیزائن ہے۔ ہیوی اینکر پلیٹس یا دیوار سے فکسنگ کی سفارش کی جاتی ہے—واٹس ایپ پر ہماری ٹیم سے تصدیق کریں۔',
    });
  }

  // Wide span with slotted angle advisory
  if (config.widthMm >= 2200 && config.uprightProfile === 'slotted-angle') {
    issues.push({
      severity: 'warning',
      messageEn:
        'Wide bay span selected with slotted angle uprights. Consider C-Channel or Heavy Box uprights for industrial rigidity.',
      messageUr:
        'چوڑے اسپین کے لیے سلاٹڈ اینگل کے بجائے سی چینل یا ہیوی باکس ستون بہتر رہیں گے۔',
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
