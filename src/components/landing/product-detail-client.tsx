"use client";

import { PRODUCTS, productBySlug } from "@/lib/products";
import { ProductDetail } from "./product-detail";

/**
 * Client-side bridge for the product route. The icon components inside
 * `product.details` are function references that cannot cross the
 * server→client boundary, so the server page passes only the slug and the
 * lookup happens here, entirely on the client.
 */
export function ProductDetailClient({ slug }: { slug: string }) {
  const product = productBySlug(slug);
  if (!product) return null; // the server page already called notFound()

  const number = PRODUCTS.findIndex((p) => p.slug === slug) + 1;
  const related = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);

  return <ProductDetail product={product} number={number} related={related} />;
}
