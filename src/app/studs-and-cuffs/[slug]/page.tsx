import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { ProductDetail } from "@/components/landing/product-detail";
import type { Accessory } from "@/lib/accessories";
import { getAccessories, getAccessoryBySlug } from "@/lib/accessories-catalog";
import type { Product } from "@/lib/products";

function toProductShape(a: Accessory): Product {
  return {
    id: a.id,
    slug: a.slug,
    name: a.name,
    lineage: a.line,
    img: a.img,
    badge: a.badge,
    alt: a.alt,
    short: a.short,
    opening: a.opening,
    worlds: a.worlds,
    wear: a.wear,
    details: a.details,
    colors: a.colors,
    colorsNote: a.colorsNote,
    closing: a.closing,
    availability: a.availability,
    leadTime: a.leadTime,
    gallery: a.gallery,
  };
}

export async function generateStaticParams() {
  const accessories = await getAccessories();
  return accessories.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getAccessoryBySlug(slug);
  if (!item) return { title: "Not found — Studs & Cuffs by Imperial Treasures" };
  return {
    title: `${item.name} — Studs & Cuffs by Imperial Treasures`,
    description: item.short,
    openGraph: {
      title: `${item.name} — Studs & Cuffs by Imperial Treasures`,
      description: item.short,
      images: [{ url: item.img }],
    },
  };
}

export default async function AccessoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const list = await getAccessories();
  const item = list.find((a) => a.slug === slug);
  if (!item) notFound();

  const number = list.findIndex((a) => a.slug === slug) + 1;
  const related = list.filter((a) => a.slug !== slug).slice(0, 3).map(toProductShape);

  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cosmic text-cream">
        <div aria-hidden className="grain-overlay" />
        <Nav />
        <main className="flex-1 pb-20 lg:pb-0">
          <ProductDetail
            product={toProductShape(item)}
            number={number}
            related={related}
            backHref="/studs-and-cuffs"
            backLabel="Studs & Cuffs"
            registerLabel="Studs & Cuffs by Imperial Treasures"
            hrefPrefix="/studs-and-cuffs"
          />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
