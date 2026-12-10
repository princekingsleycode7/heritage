"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Package, Plane, ShieldCheck } from "lucide-react";
import { waProductInquiry } from "@/lib/contact";
import type { Product } from "@/lib/products";
import type { Accessory } from "@/lib/accessories";
import { StudsCuffsShop } from "./studs-cuffs";
import { GoldMarquee } from "./hero";
import { Eyebrow, Reveal, Sparkle } from "./ui";
import { ProductCard } from "./product-card";

const SERVICE = [
  {
    icon: MessageCircle,
    title: "Order by WhatsApp",
    body: "No checkout, no card details. Message the house directly about any piece — we reply personally.",
  },
  {
    icon: Plane,
    title: "Ships worldwide from Rivers State",
    body: "Tracked delivery in 5–9 days, insured door to door — Rivers State, London, Atlanta and beyond.",
  },
  {
    icon: Package,
    title: "Presented for the throne",
    body: "Each piece arrives in a lined presentation case with its certificate of origin.",
  },
];

export function ShopContent({
  products,
  accessories,
}: {
  products: Product[];
  accessories: Accessory[];
}) {
  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <span
          aria-hidden
          className="text-ghost-faint pointer-events-none absolute -top-8 right-4 hidden select-none font-serif text-[15rem] font-bold leading-none lg:block"
        >
          01
        </span>
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="ER" label="The Imperial Register" />
            <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.8rem,6.5vw,5.6rem)] font-medium leading-[0.95] text-cream">
              Every crown in <span className="italic text-gold">the house</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-cream/75">
              The full line of men&apos;s traditional headwear — {products.length}{" "}
              pieces, handcrafted in our Okrika atelier on the Niger Delta. One
              of each, registered and numbered. When a piece finds its owner,
              it never returns.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="flex items-center gap-2">
                <Sparkle className="size-3 text-gold" /> {String(products.length).padStart(2, "0")} pieces
              </span>
              <span className="flex items-center gap-2">
                <Sparkle className="size-3 text-gold" /> Made to order
              </span>
              <span className="flex items-center gap-2">
                <Sparkle className="size-3 text-gold" /> Ships worldwide
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <GoldMarquee />

      {/* ── Product grid ── */}
      <section className="relative bg-cosmic py-20 sm:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                aspect="aspect-[4/5]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            ))}

            {/* Register teaser fills the 6th cell */}
            <Reveal delay={0.4}>
              <div className="flex h-full flex-col justify-between border border-gold/30 bg-cosmic-soft p-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
                    The Imperial Register
                  </p>
                  <p className="mt-5 font-serif text-2xl leading-snug text-cream">
                    Missed a drop?{" "}
                    <span className="italic text-gold">
                      Join the line
                    </span>{" "}
                    and hear first when the next crown leaves the atelier.
                  </p>
                </div>
                <Link
                  href="/#join"
                  className="group mt-8 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
                >
                  Join the Royal Line
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── The register list ── */}
      <section className="border-t border-cosmic-line bg-cosmic-soft py-20 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="02" label="The Register" />
            <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1] text-cream">
              Numbered, <span className="italic text-gold">by hand</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-cream/65">
              Prices are discussed personally, piece by piece. Find the crown
              you need, then message the house on WhatsApp.
            </p>
          </Reveal>

          <div className="mt-12 border-t border-cosmic-line">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-cosmic-line py-6 transition-colors hover:bg-cosmic sm:grid-cols-[3rem_1fr_1fr_auto_auto] sm:gap-6 sm:px-4">
                  <span className="font-serif text-sm italic text-gold/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={`/shop/${p.slug}`}
                    className="min-w-0"
                    aria-label={`View ${p.name} — details and enquiry`}
                  >
                    <h3 className="font-serif text-lg text-cream transition-colors group-hover:text-gold sm:text-xl">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="col-span-3 pl-8 text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:col-span-1 sm:pl-0">
                    {p.lineage}
                  </p>
                  <p className="whitespace-nowrap font-serif text-sm italic text-gold/90">
                    {p.availability}
                  </p>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/shop/${p.slug}`}
                      className="hidden border border-cosmic-line px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70 transition-colors hover:border-gold/50 hover:text-gold lg:block"
                    >
                      View
                    </Link>
                    <a
                      href={waProductInquiry(p.name, p.lineage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${p.name} on WhatsApp`}
                      className="flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
                    >
                      <MessageCircle className="size-3.5" strokeWidth={2.2} />
                      Enquire
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Subsidiary brand: Studs and Cuffs ── */}
      <StudsCuffsShop accessories={accessories} />

      {/* ── Service notes ── */}
      <section className="bg-cosmic py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-px border border-cosmic-line bg-cosmic-line px-0 sm:grid-cols-3 sm:mx-10 lg:mx-auto lg:max-w-[1400px]">
          {SERVICE.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="bg-cosmic">
              <div className="px-8 py-10">
                <s.icon className="size-5 text-gold" strokeWidth={1.5} />
                <h3 className="mt-5 font-serif text-xl text-cream">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14 flex justify-center">
          <Link
            href="/"
            className="group flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1.5" />
            Back to the story
          </Link>
        </Reveal>
      </section>
    </>
  );
}
