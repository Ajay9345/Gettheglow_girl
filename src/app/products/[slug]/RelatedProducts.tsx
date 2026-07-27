import { PRODUCTS, getCategoryById } from "@/content/products";
import ProductCard from "@/components/sections/ProductCard";

export default function RelatedProducts({ currentId, categoryId }: { currentId: string; categoryId: string }) {
  const category = getCategoryById(categoryId);
  const related = PRODUCTS.filter((p) => p.category === categoryId && p.id !== currentId);
  if (!related.length || !category) return null;

  return (
    <div className="related-products">
      <h2 className="related-products-heading">More {category.label}</h2>
      <div className="shop-grid">
        {related.map((p, i) => (
          <ProductCard key={p.id} product={p} indexInCategory={i + 1} categoryLabel={category.label} />
        ))}
      </div>
    </div>
  );
}
