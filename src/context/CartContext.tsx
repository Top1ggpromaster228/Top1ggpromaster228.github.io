import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readStorageJson, writeStorageJson } from '../utils/storage';
import type { Dish, PreOrderItem } from '../types/restaurant';

const CART_STORAGE_KEY = 'terra_bistro_cart';

interface CartContextValue {
  items: PreOrderItem[];
  totalCount: number;
  totalPrice: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addDish: (dish: Dish) => void;
  updateQuantity: (dishId: string, delta: number) => void;
  removeDish: (dishId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): PreOrderItem[] {
  const parsed = readStorageJson<PreOrderItem[]>(CART_STORAGE_KEY, []);
  return Array.isArray(parsed) ? parsed : [];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PreOrderItem[]>(loadStoredCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    writeStorageJson(CART_STORAGE_KEY, items);
  }, [items]);

  const addDish = (dish: Dish) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.dishId === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dishId === dish.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          dishId: dish.id,
          name: dish.name,
          price: dish.price,
          quantity: 1,
          image: dish.image,
        },
      ];
    });
  };

  const updateQuantity = (dishId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.dishId === dishId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeDish = (dishId: string) => {
    setItems((prev) => prev.filter((item) => item.dishId !== dishId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        totalPrice,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addDish,
        updateQuantity,
        removeDish,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
