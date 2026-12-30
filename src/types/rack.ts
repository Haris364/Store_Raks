export type Language = 'en' | 'ur';

export type RackCategoryId =
  | 'warehouse-pallet'
  | 'heavy-duty'
  | 'shop-display'
  | 'supermarket'
  | 'pharmacy'
  | 'office'
  | 'home-storage'
  | 'industrial-shelving';

export type RackStyleVariant =
  | 'pallet'
  | 'shelving'
  | 'supermarket'
  | 'pharmacy'
  | 'cantilever'
  | 'locker'
  | 'mezzanine'
  | 'carton-flow'
  | 'bin-rack';

export type UprightProfile = 'c-channel' | 'heavy-box' | 'slotted-angle';
export type BeamProfile = 'step-beam' | 'box-beam' | 'channel-beam';
export type BracingType = 'diagonal-z' | 'heavy-x' | 'horizontal-only';
export type BasePlateType = 'standard-footplate' | 'heavy-anchor';
export type ShelfMaterial =
  | 'powder-coated-steel'
  | 'galvanized-steel'
  | 'wire-mesh'
  | 'engineered-wood'
  | 'stainless-steel';

export type RackColorId =
  | 'industrial-navy'
  | 'rack-blue'
  | 'safety-orange'
  | 'steel-grey'
  | 'clean-white'
  | 'charcoal-black';

export type VisualizationMode = 'realistic' | 'engineering';
export type CameraPreset = 'isometric' | 'front' | 'side' | 'top' | 'reset';

export interface DimensionBounds {
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface ProductTemplate {
  id: string;
  name: string;
  nameUr: string;
  category: RackCategoryId;
  legacyCategory: 'shop' | 'warehouse' | 'office-home';
  styleVariant: RackStyleVariant;
  description: string;
  descriptionUr: string;
  image: string;
  dimensions: {
    heightMm: DimensionBounds;
    widthMm: DimensionBounds;
    depthMm: DimensionBounds;
  };
  shelves: {
    min: number;
    max: number;
    defaultCount: number;
  };
  defaults: {
    uprightProfile: UprightProfile;
    beamProfile: BeamProfile;
    bracing: BracingType;
    basePlate: BasePlateType;
    shelfMaterial: ShelfMaterial;
    frameColor: RackColorId;
    beamColor: RackColorId;
  };
  availableMaterials: ShelfMaterial[];
  availableColors: RackColorId[];
  /** Verified pricing rule: null means quotation required (never invent prices) */
  verifiedUnitPricePkr: number | null;
}

export interface RackConfiguration {
  productId: string;
  heightMm: number;
  widthMm: number;
  depthMm: number;
  shelfCount: number;
  spacingMode: 'uniform' | 'custom';
  /** Elevation of each shelf from the floor in mm (ascending) */
  shelfPositionsMm: number[];
  uprightProfile: UprightProfile;
  beamProfile: BeamProfile;
  bracing: BracingType;
  basePlate: BasePlateType;
  shelfMaterial: ShelfMaterial;
  frameColor: RackColorId;
  beamColor: RackColorId;
  quantity: number;
}

export interface ComponentVisibility {
  uprights: boolean;
  beams: boolean;
  bracing: boolean;
  shelves: boolean;
  basePlates: boolean;
  dimensions: boolean;
}

export interface ValidationIssue {
  severity: 'error' | 'warning';
  messageEn: string;
  messageUr: string;
}

export interface OrderItem {
  id: string;
  refCode: string;
  config: RackConfiguration;
  previewDataUrl?: string;
  addedAt: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  city: string;
  installationRequired: boolean;
  notes: string;
}
