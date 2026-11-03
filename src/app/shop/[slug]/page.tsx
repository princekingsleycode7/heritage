import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { ProductDetail } from "@/components/landing/product-detail";
import { getProductBySlug, getProducts } from "@/lib/catalog";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not found — Imperial Treasures" };
  return {
    title: `${product.name} — Imperial Treasures`,
    description: product.short,
    openGraph: {
      title: `${product.name} — Imperial Treasures`,
      description: product.short,
      images: [{ url: product.img }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const number = products.findIndex((p) => p.slug === slug) + 1;
  const related = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cosmic text-cream">
        <div aria-hidden className="grain-overlay" />
        <Nav />
        <main className="flex-1 pb-20 lg:pb-0">
          <ProductDetail product={product} number={number} related={related} />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
