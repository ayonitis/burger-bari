"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProductById } from "@/data/menu";
import { DELIVERY_FEE } from "@/data/site";
import { cartStore } from "@/lib/cart-store";
import type { CartLine } from "@/types";

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string) => void;
  increaseItem: (productId: string) => void;
  decreaseItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = getProductById(item.productId);
        if (!product) return [];
        return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
      }),
    [items],
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const addItem = useCallback((productId: string) => cartStore.add(productId), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const deliveryFee = lines.length > 0 ? DELIVERY_FEE : 0;
    return {
      lines,
      itemCount,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      isOpen,
      openCart,
      closeCart,
      addItem,
      increaseItem: cartStore.increase,
      decreaseItem: cartStore.decrease,
      removeItem: cartStore.remove,
      clearCart: cartStore.clear,
    };
  }, [lines, isOpen, openCart, closeCart, addItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
