import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CustomerDetails,
  OrderItem,
  RackConfiguration,
} from '../types/rack';
import { CUSTOMER_LIMITS, normalizePhone } from '../utils/validation';
import { PRODUCTS } from '../data/products';

interface OrderContextValue {
  items: OrderItem[];
  totalUnits: number;
  customer: CustomerDetails;
  drawerOpen: boolean;
  toastMessage: string | null;
  storageWarning: 'quota' | 'corrupt' | null;
  setDrawerOpen: (open: boolean) => void;
  addItem: (config: RackConfiguration, previewDataUrl?: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearOrder: () => void;
  updateCustomer: (patch: Partial<CustomerDetails>) => void;
  showToast: (msg: string) => void;
}

const ITEMS_KEY = 'rss_order_items_v2';
const CUSTOMER_KEY = 'rss_customer_v2';

const DEFAULT_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  city: '',
  installationRequired: false,
  notes: '',
};

function generateRefCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RSS-${num}`;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function sanitizeConfig(raw: unknown): RackConfiguration | null {
  if (!raw || typeof raw !== 'object') return null;
  const c = raw as Partial<RackConfiguration>;
  const product = PRODUCTS.find((p) => p.id === c.productId);
  if (!product) return null;
  if (!Number.isFinite(c.heightMm) || !Number.isFinite(c.widthMm) || !Number.isFinite(c.depthMm)) {
    return null;
  }
  if (!Array.isArray(c.shelfPositionsMm) || c.shelfPositionsMm.some((n) => !Number.isFinite(n))) {
    return null;
  }
  return {
    productId: product.id,
    heightMm: clamp(Math.round(c.heightMm!), product.dimensions.heightMm.min, product.dimensions.heightMm.max),
    widthMm: clamp(Math.round(c.widthMm!), product.dimensions.widthMm.min, product.dimensions.widthMm.max),
    depthMm: clamp(Math.round(c.depthMm!), product.dimensions.depthMm.min, product.dimensions.depthMm.max),
    shelfCount: clamp(Math.round(c.shelfCount ?? c.shelfPositionsMm.length), product.shelves.min, product.shelves.max),
    spacingMode: c.spacingMode === 'custom' ? 'custom' : 'uniform',
    shelfPositionsMm: [...c.shelfPositionsMm].sort((a, b) => a - b),
    uprightProfile: c.uprightProfile || product.defaults.uprightProfile,
    beamProfile: c.beamProfile || product.defaults.beamProfile,
    bracing: c.bracing || product.defaults.bracing,
    basePlate: c.basePlate || product.defaults.basePlate,
    shelfMaterial: product.availableMaterials.includes(c.shelfMaterial as never)
      ? c.shelfMaterial!
      : product.defaults.shelfMaterial,
    frameColor: product.availableColors.includes(c.frameColor as never)
      ? c.frameColor!
      : product.defaults.frameColor,
    beamColor: product.availableColors.includes(c.beamColor as never)
      ? c.beamColor!
      : product.defaults.beamColor,
    quantity: Number.isInteger(c.quantity) ? clamp(c.quantity!, 1, 500) : 1,
  };
}

function configFingerprint(config: RackConfiguration): string {
  return JSON.stringify({
    productId: config.productId,
    heightMm: config.heightMm,
    widthMm: config.widthMm,
    depthMm: config.depthMm,
    shelfCount: config.shelfCount,
    spacingMode: config.spacingMode,
    shelfPositionsMm: config.shelfPositionsMm,
    uprightProfile: config.uprightProfile,
    beamProfile: config.beamProfile,
    bracing: config.bracing,
    basePlate: config.basePlate,
    shelfMaterial: config.shelfMaterial,
    frameColor: config.frameColor,
    beamColor: config.beamColor,
  });
}

function readStoredItems(): { items: OrderItem[]; corrupt: boolean } {
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) return { items: [], corrupt: false };
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { items: [], corrupt: true };
    let corrupt = false;
    const items: OrderItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') {
        corrupt = true;
        continue;
      }
      const e = entry as Partial<OrderItem>;
      const config = sanitizeConfig(e.config);
      if (!config) {
        corrupt = true;
        continue;
      }
      items.push({
        id: typeof e.id === 'string' && e.id ? e.id : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        refCode: typeof e.refCode === 'string' && e.refCode ? e.refCode.slice(0, 24) : generateRefCode(),
        config,
        previewDataUrl:
          typeof e.previewDataUrl === 'string' && e.previewDataUrl.length < 180_000
            ? e.previewDataUrl
            : undefined,
        addedAt: typeof e.addedAt === 'string' ? e.addedAt : new Date().toISOString(),
      });
    }
    return { items, corrupt };
  } catch {
    return { items: [], corrupt: true };
  }
}

function readStoredCustomer(): { customer: CustomerDetails; corrupt: boolean } {
  try {
    const raw = localStorage.getItem(CUSTOMER_KEY);
    if (!raw) return { customer: DEFAULT_CUSTOMER, corrupt: false };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { customer: DEFAULT_CUSTOMER, corrupt: true };
    }
    const p = parsed as Partial<CustomerDetails>;
    return {
      customer: {
        name: typeof p.name === 'string' ? p.name.slice(0, CUSTOMER_LIMITS.name) : '',
        phone: typeof p.phone === 'string' ? normalizePhone(p.phone).slice(0, CUSTOMER_LIMITS.phone) : '',
        city: typeof p.city === 'string' ? p.city.slice(0, CUSTOMER_LIMITS.city) : '',
        installationRequired: Boolean(p.installationRequired),
        notes: typeof p.notes === 'string' ? p.notes.slice(0, CUSTOMER_LIMITS.notes) : '',
      },
      corrupt: false,
    };
  } catch {
    return { customer: DEFAULT_CUSTOMER, corrupt: true };
  }
}

const OrderContext = createContext<OrderContextValue | null>(null);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialItems = readStoredItems();
  const initialCustomer = readStoredCustomer();
  const [items, setItems] = useState<OrderItem[]>(initialItems.items);
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer.customer);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<'quota' | 'corrupt' | null>(
    initialItems.corrupt || initialCustomer.corrupt ? 'corrupt' : null
  );

  useEffect(() => {
    try {
      const storable = items.map((item) => ({
        ...item,
        previewDataUrl:
          item.previewDataUrl && item.previewDataUrl.length < 180_000
            ? item.previewDataUrl
            : undefined,
      }));
      localStorage.setItem(ITEMS_KEY, JSON.stringify(storable));
    } catch {
      // Try again without preview images before reporting quota failure
      try {
        localStorage.setItem(
          ITEMS_KEY,
          JSON.stringify(items.map((item) => ({ ...item, previewDataUrl: undefined })))
        );
        setStorageWarning(null);
      } catch {
        setStorageWarning('quota');
      }
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      setStorageWarning('quota');
    }
  }, [customer]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addItem = (config: RackConfiguration, previewDataUrl?: string): void => {
    const fingerprint = configFingerprint(config);
    setItems((prev) => {
      const existing = prev.find((item) => configFingerprint(item.config) === fingerprint);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id
            ? {
                ...item,
                config: {
                  ...item.config,
                  quantity: Math.max(1, Math.min(500, item.config.quantity + config.quantity)),
                },
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          refCode: generateRefCode(),
          config: { ...config, shelfPositionsMm: [...config.shelfPositionsMm] },
          previewDataUrl,
          addedAt: new Date().toISOString(),
        },
      ];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    const clamped = Math.max(1, Math.min(500, Math.round(quantity)));
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, config: { ...item.config, quantity: clamped } } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearOrder = () => setItems([]);

  const updateCustomer = (patch: Partial<CustomerDetails>) => {
    setCustomer((prev) => ({
      ...prev,
      ...patch,
      name: patch.name !== undefined ? patch.name.slice(0, CUSTOMER_LIMITS.name) : prev.name,
      phone: patch.phone !== undefined ? patch.phone.slice(0, CUSTOMER_LIMITS.phone) : prev.phone,
      city: patch.city !== undefined ? patch.city.slice(0, CUSTOMER_LIMITS.city) : prev.city,
      notes: patch.notes !== undefined ? patch.notes.slice(0, CUSTOMER_LIMITS.notes) : prev.notes,
    }));
  };

  const totalUnits = items.reduce((sum, item) => sum + item.config.quantity, 0);

  return (
    <OrderContext.Provider
      value={{
        items,
        totalUnits,
        customer,
        drawerOpen,
        toastMessage,
        storageWarning,
        setDrawerOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearOrder,
        updateCustomer,
        showToast,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used within OrderProvider');
  return ctx;
}
