 "use client";
import { createContext, useContext, useEffect, useState } from "react";
export type CartItem = {
  key: string;
  product_id: string;
  name: string;
  slug: string;
  price: number;
  image: string | null;
  variant: string | null;
  quantity: number;
  stock: number;
};
type NewItem = Omit<CartItem, "key" | "quantity">;
type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  ready: boolean;
  add: (item: NewItem, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};
const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "lyreigns-cart";
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);
  const add: CartCtx["add"] = (item, qty = 1) => {
    const key = `${item.product_id}::${item.variant ?? ""}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? { ...i, quantity: Math.min(i.quantity + qty, item.stock) }
            : i
        );
      }
      return [...prev, { ...item, key, quantity: Math.min(qty, item.stock) }];
    });
  };
  const setQty: CartCtx["setQty"] = (key, qty) =>
    setItems((prev) =>
      prev.map((i) =>
        i.key === key
          ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock)) }
          : i
      )
    );
  const remove: CartCtx["remove"] = (key) =>
    setItems((prev) => prev.filter((i) => i.key !== key));
  const clear = () => setItems([]);
  const count = items.reduce((n, i) => n + i.quantity, 0);
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);
  return (
    <Ctx.Provider value={{ items, count, total, ready, add, setQty, remove, clear }}>
      {children}
    </Ctx.Provider>
  );
}
export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
