import { WHATSAPP_NUMBER } from "@/content/profile";
import { fmtPrice } from "./format";
import type { Product } from "@/content/types";

export interface CartEntry {
  product: Product;
  qty: number;
}

export interface CheckoutContact {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  payment: string;
}

export function buildOrderMessage(
  entries: CartEntry[],
  total: number,
  contact: CheckoutContact,
  notes: string
): string {
  const lines = entries.map(
    (e) =>
      `- ${e.product.title} x${e.qty} (${fmtPrice(e.product.price)} each) = ${fmtPrice(e.qty * e.product.price)}`
  );

  return (
    "Hi Get The Glow Girl! I'd like to order:\n\n" +
    lines.join("\n") +
    "\n\nTotal: " +
    fmtPrice(total) +
    "\n\nName: " +
    contact.name +
    "\nPhone: " +
    contact.phone +
    "\nDelivery address: " +
    contact.address +
    ", " +
    contact.city +
    " - " +
    contact.pincode +
    "\nPayment preference: " +
    contact.payment +
    (notes ? "\nNotes: " + notes : "")
  );
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
