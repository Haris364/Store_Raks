import React, { createContext, useContext, useEffect, useState } from 'react';
import { CustomerDetails, OrderItem, RackConfiguration } from '../types/rack';

interface OrderContextValue {
  items: OrderItem[];
  totalUnits: number;
  customer: CustomerDetails;
  drawerOpen: boolean;
  toastMessage: string | null;
  setDrawerOpen: (open: boolean) => void;
  addItem: (config: RackConfiguration, previewDataUrl?: string) => OrderItem;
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

const OrderContext = createContext<OrderContextValue | null>(null);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<OrderItem[]>(() => {
    try {
      const raw = localStorage.getItem(ITEMS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [customer, setCustomer] = useState<CustomerDetails>(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_KEY);
      if (raw) {
        return { ...DEFAULT_CUSTOMER, ...JSON.parse(raw) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_CUSTOMER;
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Persist without huge base64 strings if storage quota is tight
      const storable = items.map((item) => ({
        ...item,
        previewDataUrl:
          item.previewDataUrl && item.previewDataUrl.length < 180_000
            ? item.previewDataUrl
            : undefined,
      }));
      localStorage.setItem(ITEMS_KEY, JSON.stringify(storable));
    } catch {
      // ignore quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // ignore
    }
  }, [customer]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addItem = (config: RackConfiguration, previewDataUrl?: string): OrderItem => {
    const newItem: OrderItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      refCode: generateRefCode(),
      config: { ...config, shelfPositionsMm: [...config.shelfPositionsMm] },
      previewDataUrl,
      addedAt: new Date().toISOString(),
    };
    setItems((prev) => [...prev, newItem]);
    return newItem;
  };

  const updateQuantity = (id: string, quantity: number) => {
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
    setCustomer((prev) => ({ ...prev, ...patch }));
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
