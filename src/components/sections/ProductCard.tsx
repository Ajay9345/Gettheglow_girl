"use client";

import { useState } from "react";
import Image from "next/image";
import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import { fmtPrice } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import QtyStepper from "@/components/ui/QtyStepper";
import TiltCard from "@/components/ui/TiltCard";
import type { Product } from "@/content/types";

export default function ProductCard({
  product,
  indexInCategory,
  categoryLabel,
  hidden = false,
}: {
  product: Product;
  indexInCategory: number;
  categoryLabel: string;
  hidden?: boolean;
}) {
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
    <TiltCard
      as="article"
      className={hidden ? "product-card is-hidden" : "product-card"}
      index={indexInCategory - 1}
    >
      <span className="product-tag">{product.tag}</span>
      <div className="product-media">
        <Image
          src={product.image || PROFILE.profilePicture}
          alt={product.title}
          fill
          sizes="(max-width: 980px) 100vw, 380px"
        />
      </div>
      <div className="product-overlay" />
      <div className="product-body">
        <span className="product-index">
          0{indexInCategory} / {categoryLabel}
        </span>
        <h3>{product.title}</h3>
        <p>{product.body}</p>
        <span className="product-price">{fmtPrice(product.price)}</span>
        <div className="product-actions">
          <QtyStepper value={qty} onChange={setQty} />
          <button type="button" className={added ? "product-add added" : "product-add"} onClick={handleAdd}>
            {added ? CONTENT.shop.addedLabel : CONTENT.shop.addLabel}
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
