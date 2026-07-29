import type { Product, ProductCategory } from "./types";

/* Shop categories — id must stay unique and match a "category" value
   used below in PRODUCTS. Order here controls display order on the site. */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: "herbal", label: "Herbal Mask" },
  { id: "fruit", label: "Fruit Based Mask" },
  { id: "vegetable", label: "Vegetable Based Mask" },
  { id: "nuts", label: "Nuts & Nutritional Mask" },
  { id: "protein", label: "Protein Mask" },
];

/* Shop products — id must stay unique (it's both the cart key and the
   /products/[id] route segment). "category" must match one of
   PRODUCT_CATEGORIES above. "image" is optional — falls back to
   PROFILE.profilePicture if omitted. */
export const PRODUCTS: Product[] = [
  {
    id: "pink-pickle-mask",
    title: "Pink Pickle Hair Mask",
    tag: "Scalp Reset",
    price: 349,
    image: "/assets/products/p1.PNG",
    category: "herbal",
    body: "A scalp-first ritual built on hibiscus, amla, bhringraj, onion seed and rosemary. Community favourite for calming an irritated scalp and restoring that healthy, happy shine.",
  },
  {
    id: "kiwi-apricot-mask",
    title: "Kiwi Apricot Hair Mask",
    tag: "Brightening & Repair",
    price: 379,
    image: "/assets/products/p2.PNG",
    category: "fruit",
    body: "A fruit-forward blend of amla, kiwi, avocado and apricot — vitamin-rich and antioxidant-packed to brighten dull strands and repair damage from the inside out.",
  },
  {
    id: "beetroot-carrot-mask",
    title: "Beetroot Carrot Hair Mask",
    tag: "Volume & Vitality",
    price: 359,
    image: "/assets/products/p3.PNG",
    category: "vegetable",
    body: "Carrot, beetroot, sweet potato and spinach come together in this vegetable-rich mask — packed with beta-carotene and iron to add volume and revive tired, thinning strands.",
  },
  {
    id: "coco-milk-mask",
    title: "Coco Milk Hair Mask",
    tag: "Deep Nourish",
    price: 429,
    image: "/assets/products/p1.PNG",
    category: "nuts",
    body: "Rich, coconut-milk-forward and deeply hydrating — the mask our glow girls reach for when hair needs a moisture reset, not just a rinse.",
  },
  {
    id: "hair-oil",
    title: "Hair Oil",
    tag: "Strength & Shine",
    price: 399,
    image: "/assets/products/p2.PNG",
    category: "nuts",
    body: "A lightweight, non-greasy oil that strengthens and nourishes hair from root to tip. A community favourite for daily shine and scalp health.",
  },
  {
    id: "protein-mask",
    title: "Protein Hair Mask",
    tag: "Strength & Growth",
    price: 399,
    image: "/assets/products/p3.PNG",
    category: "protein",
    body: "Built on egg white, green peas, milk, goat milk and white chickpea — our most-requested mask for hair that feels weak or thinning, rebuilding the strand from root to tip.",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryById(id: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.id === id);
}
