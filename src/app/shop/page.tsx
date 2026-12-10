import type { Metadata } from "next";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { ShopContent } from "@/components/landing/shop";
import { getProducts } from "@/lib/catalog";
import { getAccessories } from "@/lib/accessories-catalog";

export const metadata: Metadata = {
  title: "Shop the Collection — Imperial Treasures",
  description:
    "Browse the full Imperial Register — one-of-one royal crowns for men, hand-beaded in Okrika, Rivers State, and shipped worldwide.",
};

export default async function ShopPage() {
  const [products, accessories] = await Promise.all([
    getProducts(),
    getAccessories(),
  ]);

  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cosmic text-cream">
        <div aria-hidden className="grain-overlay" />
        <Nav />
        <main className="flex-1">
          <ShopContent products={products} accessories={accessories} />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
