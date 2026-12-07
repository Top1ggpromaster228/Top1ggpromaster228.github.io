import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readStorageJson, writeStorageJson } from '../utils/storage';
import type { PreOrderItem, TakeawayOrder } from '../types/restaurant';

const TAKEAWAY_STORAGE_KEY = 'terra_bistro_takeaway_orders';

export interface CreateTakeawayInput {
  guestName: string;
  phone: string;
  pickupDate: string;
  pickupTime: string;
  items: PreOrderItem[];
  total: number;
}

interface TakeawayContextValue {
  orders: TakeawayOrder[];
  createOrder: (input: CreateTakeawayInput) => TakeawayOrder;
  cancelOrder: (orderId: string) => void;
}

const TakeawayContext = createContext<TakeawayContextValue | null>(null);

function loadStoredOrders(): TakeawayOrder[] {
  const parsed = readStorageJson<TakeawayOrder[]>(TAKEAWAY_STORAGE_KEY, []);
  return Array.isArray(parsed) ? parsed : [];
}

function generateOrderCode(existing: TakeawayOrder[]): string {
  let code = '';
  do {
    code = `PK-${Math.floor(1000 + Math.random() * 9000)}`;
  } while (existing.some((order) => order.code === code));
  return code;
}

export function TakeawayProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<TakeawayOrder[]>(loadStoredOrders);

  useEffect(() => {
    writeStorageJson(TAKEAWAY_STORAGE_KEY, orders);
  }, [orders]);

  const createOrder = (input: CreateTakeawayInput): TakeawayOrder => {
    const order: TakeawayOrder = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code: generateOrderCode(orders),
      guestName: input.guestName.trim(),
      phone: input.phone.trim(),
      pickupDate: input.pickupDate,
      pickupTime: input.pickupTime,
      items: input.items,
      total: input.total,
      createdAt: new Date().toISOString(),
    };

    setOrders((current) => [order, ...current]);
    return order;
  };

  const cancelOrder = (orderId: string) => {
    setOrders((current) => current.filter((order) => order.id !== orderId));
  };

  return (
    <TakeawayContext.Provider value={{ orders, createOrder, cancelOrder }}>
      {children}
    </TakeawayContext.Provider>
  );
}

export function useTakeaway(): TakeawayContextValue {
  const context = useContext(TakeawayContext);
  if (!context) {
    throw new Error('useTakeaway must be used inside TakeawayProvider');
  }
  return context;
}
