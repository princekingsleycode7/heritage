import type { Metadata } from "next";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { CheckoutContent } from "@/components/landing/checkout";

export const metadata: Metadata = {
  title: "Checkout — Imperial Treasures",
  description:
    "Complete your order — card or crypto, insured worldwide courier, presentation case and certificate of origin with every crown.",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-svh flex-col bg-cosmic text-cream">
      <div aria-hidden className="grain-overlay" />
      <Nav />
      <main className="flex-1">
        <CheckoutContent />
      </main>
      <Footer />
    </div>
  );
}
