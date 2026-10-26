import { Nav } from "@/components/landing/nav";
import { Hero, GoldMarquee } from "@/components/landing/hero";
import { Drop } from "@/components/landing/drop";
import { Heritage, Voices } from "@/components/landing/heritage";
import { Lookbook } from "@/components/landing/lookbook";
import { Join, Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col bg-cosmic text-cream">
      <div aria-hidden className="grain-overlay" />
      <Nav />
      <main className="flex-1">
        <Hero />
        <GoldMarquee />
        <Drop />
        <Heritage />
        <Lookbook />
        <Voices />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
