import { Nav } from "@/components/landing/nav";
import { Hero, GoldMarquee } from "@/components/landing/hero";
import { Drop } from "@/components/landing/drop";
import { RoyalHistory } from "@/components/landing/royal-history";
import { Heritage, Voices } from "@/components/landing/heritage";
import { Lookbook } from "@/components/landing/lookbook";
import { CrownRack } from "@/components/landing/rack";
import { StudsCuffsTeaser } from "@/components/landing/studs-cuffs";
import { Join, Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { getProducts } from "@/lib/catalog";
import { getAccessories } from "@/lib/accessories-catalog";

export default async function Home() {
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
          <Hero />
          <GoldMarquee />
          <Drop products={products} />
          <RoyalHistory />
          <Heritage />
          <Lookbook />
          <CrownRack products={products} />
          <StudsCuffsTeaser accessories={accessories} />
          <Voices />
          <Join />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
