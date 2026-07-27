"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { CONTENT } from "@/content/site-copy";
import QtyStepper from "@/components/ui/QtyStepper";
import type { Product } from "@/content/types";

export default function ProductDetailActions({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product.id, qty);
    setQty(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="product-detail-actions">
      <QtyStepper value={qty} onChange={setQty} />
      <button type="button" className={added ? "product-add added" : "product-add"} onClick={handleAdd}>
        {added ? CONTENT.shop.addedLabel : CONTENT.shop.addLabel}
      </button>
    </div>
  );
}
