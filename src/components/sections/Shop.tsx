"use client";

import { useState } from "react";
import { CONTENT } from "@/content/site-copy";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/content/products";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ProductCard from "./ProductCard";

export default function Shop() {
  const [active, setActive] = useState("all");

  const tabs = [
    { id: "all", label: "All", count: PRODUCTS.length },
    ...PRODUCT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      count: PRODUCTS.filter((p) => p.category === cat.id).length,
    })),
  ];

  return (
    <section className="shop" id="shop">
      <div className="wrap">
        <RevealOnScroll className="section-head">
          <span className="eyebrow">{CONTENT.shop.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.shop.headingHtml }} />
          <p>{CONTENT.shop.body}</p>
        </RevealOnScroll>
        <RevealOnScroll className="shop-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={tab.id === active ? "shop-tab active" : "shop-tab"}
              onClick={() => setActive(tab.id)}
            >
              {tab.label} <span className="count">{tab.count}</span>
            </button>
          ))}
        </RevealOnScroll>
        <div className="shop-grid">
          {PRODUCT_CATEGORIES.flatMap((cat) => {
            const productsInCat = PRODUCTS.filter((p) => p.category === cat.id);
            return productsInCat.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                indexInCategory={i + 1}
                categoryLabel={cat.label}
                hidden={active !== "all" && active !== cat.id}
              />
            ));
          })}
        </div>
      </div>
    </section>
  );
}
