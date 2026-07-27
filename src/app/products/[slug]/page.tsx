import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, getProductById, getCategoryById } from "@/content/products";
import { PROFILE } from "@/content/profile";
import { fmtPrice } from "@/lib/format";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import ProductDetailActions from "./ProductDetailActions";
import RelatedProducts from "./RelatedProducts";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductById(slug);
  if (!product) return {};

  const url = `/products/${product.id}`;
  const image = product.image || PROFILE.profilePicture;

  return {
    title: product.title,
    description: product.body,
    alternates: { canonical: url },
    openGraph: {
      title: product.title,
      description: product.body,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.body,
      images: [image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductById(slug);
  if (!product) notFound();

  const category = getCategoryById(product.category);
  const canonicalUrl = `${SITE_URL}/products/${product.id}`;
  const image = product.image || PROFILE.profilePicture;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.body,
    image: `${SITE_URL}${image}`,
    sku: product.id,
    category: category?.label,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <section className="product-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="wrap">
        <div className="product-detail-grid">
          <div className="product-detail-media">
            <span className="product-tag">{product.tag}</span>
            <Image src={image} alt={product.title} fill sizes="(max-width: 900px) 100vw, 560px" priority />
          </div>
          <div className="product-detail-copy">
            {category && <span className="eyebrow">{category.label}</span>}
            <h1>{product.title}</h1>
            <span className="product-price">{fmtPrice(product.price)}</span>
            <p className="body-text">{product.body}</p>
            <ProductDetailActions product={product} />
            <Link href="/#shop" className="btn btn-ghost product-detail-back">
              ← Back to the shop
            </Link>
          </div>
        </div>

        <RelatedProducts currentId={product.id} categoryId={product.category} />
      </div>
    </section>
  );
}
