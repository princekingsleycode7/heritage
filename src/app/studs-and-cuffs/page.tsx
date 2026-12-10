import type { Metadata } from "next";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { StudsCuffsPageContent } from "@/components/landing/studs-cuffs";
import { getAccessories } from "@/lib/accessories-catalog";
import { SUBSIDIARY } from "@/lib/accessories";

export const metadata: Metadata = {
  title: "Studs & Cuffs by Imperial Treasures — Accessories & Cufflinks",
  description:
    "Studs and Cuffs by Imperial Treasures — chain-linked traditional tunic studs, crystal cufflinks, and finishing accessories crafted in Okrika, Rivers State.",
  openGraph: {
    title: "Studs & Cuffs by Imperial Treasures",
    description: SUBSIDIARY.teaser.lead,
    images: [{ url: SUBSIDIARY.logo }],
  },
};

export default async function StudsAndCuffsPage() {
  const accessories = await getAccessories();

  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cosmic text-cream">
        <div aria-hidden className="grain-overlay" />
        <Nav />
        <main className="flex-1">
          <StudsCuffsPageContent accessories={accessories} />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
