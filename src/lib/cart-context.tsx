"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getProductById } from "@/content/products";
import { buildOrderMessage, buildWhatsAppUrl } from "./whatsapp";
import type { CartEntry, CheckoutContact } from "./whatsapp";

const CART_KEY = "gtgg_cart";
const CONTACT_KEY = "gtgg_checkout_contact";

const defaultContact: CheckoutContact = {
  name: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  payment: "Cash on Delivery",
};

type Panel = "bag" | "checkout";

interface CartContextValue {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;

  isOpen: boolean;
  panel: Panel;
  openCart: () => void;
  closeCart: () => void;
  showBagPanel: () => void;
  showCheckoutPanel: () => void;

  contact: CheckoutContact;
  placeOrder: (contact: CheckoutContact, notes: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [contact, setContact] = useState<CheckoutContact>(defaultContact);
  const [isOpen, setIsOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>("bag");
  const [hydrated, setHydrated] = useState(false);

  // Cart/contact live in localStorage — read once on mount (can't run on
  // the server), then persist on every change from then on.
  useEffect(() => {
    // Hydrating from localStorage on mount — the standard SSR-safe pattern
    // for client-only persisted state (can't read localStorage during the
    // server render, so the first client render must start empty and
    // sync in an effect rather than a lazy useState initializer).
    try {
      const raw = localStorage.getItem(CART_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage, which doesn't exist during SSR, so this can't be a lazy useState initializer
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore malformed/blocked storage
    }
    try {
      const raw = localStorage.getItem(CONTACT_KEY);
      if (raw) setContact((c) => ({ ...c, ...JSON.parse(raw) }));
    } catch {
      // ignore malformed/blocked storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // ignore blocked storage (private mode, etc.)
    }
  }, [items, hydrated]);

  const entries: CartEntry[] = useMemo(
    () =>
      Object.keys(items)
        .map((id) => ({ product: getProductById(id), qty: items[id] }))
        .filter((e): e is CartEntry => Boolean(e.product)),
    [items]
  );
  const count = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.qty * e.product.price, 0);

  function addToCart(id: string, qty = 1) {
    setItems((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }));
  }
  function setQty(id: string, qty: number) {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(20, qty);
      return next;
    });
  }
  function removeFromCart(id: string) {
    setItems((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function openCart() {
    setPanel("bag");
    setIsOpen(true);
  }
  function closeCart() {
    setIsOpen(false);
  }
  function showBagPanel() {
    setPanel("bag");
  }
  function showCheckoutPanel() {
    setPanel("checkout");
  }

  function placeOrder(nextContact: CheckoutContact, notes: string) {
    try {
      localStorage.setItem(CONTACT_KEY, JSON.stringify(nextContact));
    } catch {
      // ignore blocked storage
    }
    setContact(nextContact);
    const message = buildOrderMessage(entries, subtotal, nextContact, notes);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    setItems({});
    showBagPanel();
    closeCart();
  }

  const value: CartContextValue = {
    entries,
    count,
    subtotal,
    addToCart,
    setQty,
    removeFromCart,
    isOpen,
    panel,
    openCart,
    closeCart,
    showBagPanel,
    showCheckoutPanel,
    contact,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
