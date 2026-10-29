"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, Plane, Users } from "lucide-react";
import { ACCESSORIES, SUBSIDIARY, type Accessory } from "@/lib/accessories";
import { useBag } from "@/lib/bag-store";
import { useToast } from "@/hooks/use-toast";
import { Reveal, Sparkle } from "./ui";

/* ══════════════════════════════════════════════════════════════════
   STUDS AND CUFFS BY IMPERIAL TREASURES — the subsidiary brand.
   Brief teaser on the home page; full category section in /shop.
   ══════════════════════════════════════════════════════════════════ */

/* ── shared: small label row used by both sections ── */
function BrandLabel() {
  return (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
      <Sparkle className="size-3" />
      {SUBSIDIARY.eyebrow}
      <Sparkle className="size-3" />
    </p>
  );
}

/* ── shared: quick-add used by the shop cards ── */
function useQuickAdd() {
  const addToBag = useBag((s) => s.addToBag);
  const { toast } = useToast();
  return (a: Accessory) => {
    const added = addToBag({
      id: a.id,
      name: a.name,
      lineage: a.line,
      price: a.price,
      img: a.img,
    });
    toast(
      added
        ? {
            title: "Added to your bag",
            description: `${a.name} — $${a.price}. The finishing touch, secured.`,
          }
        : {
            title: "Already in your bag",
            description: `${a.name} is reserved — checkout when you're ready.`,
          }
    );
  };
}

/* ══════════════════════════════════════════════════════════════════
   Home teaser — brief: copy on the left, three pieces on the right,
   one CTA into the shop category.
   ══════════════════════════════════════════════════════════════════ */

export function StudsCuffsTeaser() {
  const trio = ACCESSORIES.slice(0, 3);

  return (
    <section
      id="studs-and-cuffs"
      className="relative scroll-mt-20 bg-cosmic-soft py-24 sm:py-32"
    >
      {/* ghost section mark */}
      <span
        aria-hidden
        className="text-ghost-faint pointer-events-none absolute -top-4 right-6 hidden select-none font-serif text-[12rem] font-bold italic leading-none lg:block"
      >
        S&amp;C
      </span>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
        {/* Copy — brief */}
        <div>
          <Reveal>
            <BrandLabel />
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.04] text-cream">
              Studs and Cuffs{" "}
              <span className="italic text-gold">by Imperial Treasures</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/75">
              {SUBSIDIARY.teaser.lead}
            </p>
            <p className="mt-4 max-w-xl border-l-2 border-gold/40 pl-4 font-serif text-[14px] italic leading-relaxed text-cream/85">
              {SUBSIDIARY.teaser.close}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/shop#studs-and-cuffs"
              className="group mt-9 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
            >
              Explore the accessories
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        {/* Three pieces — brief preview */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {trio.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08}>
              <figure className="group">
                <div className="relative aspect-[4/5] overflow-hidden border border-cosmic-line">
                  <Image
                    src={a.img}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cosmic/50 via-transparent to-transparent"
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="font-serif text-[13px] leading-snug text-cream sm:text-sm">
                    {a.name}
                  </p>
                  <p className="mt-0.5 font-serif text-[12px] text-gold sm:text-[13px]">
                    ${a.price}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Shop category — full section in /shop with quick add-to-bag.
   ══════════════════════════════════════════════════════════════════ */

const CATEGORY_NOTES = [
  { icon: Users, label: "For men & women" },
  { icon: Gift, label: "Gift ready" },
  { icon: Plane, label: "Ships worldwide" },
];

export function StudsCuffsShop() {
  const quickAdd = useQuickAdd();

  return (
    <section
      id="studs-and-cuffs"
      className="relative scroll-mt-16 border-t border-cosmic-line bg-cosmic py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <BrandLabel />
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.02] text-cream">
              Studs and Cuffs{" "}
              <span className="italic text-gold">by Imperial Treasures</span>
            </h2>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {CATEGORY_NOTES.map((n) => (
                <span key={n.label} className="flex items-center gap-2">
                  <n.icon className="size-3.5 text-gold" strokeWidth={1.5} />
                  {n.label}
                </span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:pt-14">
            <div className="space-y-4 text-[15px] leading-relaxed text-cream/75">
              <p>{SUBSIDIARY.shop.lead}</p>
              <p>{SUBSIDIARY.shop.body}</p>
            </div>
            <p className="mt-5 inline-block border border-gold/30 bg-cosmic-soft px-4 py-2.5 font-serif text-[13px] italic text-gold-soft">
              {SUBSIDIARY.shop.close}
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {ACCESSORIES.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.07}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden border border-cosmic-line">
                  <Image
                    src={a.img}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cosmic/60 via-transparent to-transparent"
                  />
                  {a.badge && (
                    <span className="absolute left-4 top-4 bg-cosmic/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.3em] text-gold backdrop-blur">
                      {a.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <h3 className="font-serif text-lg leading-snug text-cream transition-colors group-hover:text-gold">
                    {a.name}
                  </h3>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {a.line}
                  </p>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-cream/65">
                    {a.short}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-cosmic-line pt-4">
                    <p className="font-serif text-lg text-gold">${a.price}</p>
                    <button
                      onClick={() => quickAdd(a)}
                      aria-label={`Add ${a.name} to bag — $${a.price}`}
                      className="border border-gold/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
