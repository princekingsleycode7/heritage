"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  MessageCircle,
  Package,
  Plane,
  Users,
} from "lucide-react";
import { SUBSIDIARY, type Accessory } from "@/lib/accessories";
import { waProductInquiry } from "@/lib/contact";
import { GoldMarquee } from "./hero";
import { Eyebrow, Reveal, Sparkle } from "./ui";

/* ══════════════════════════════════════════════════════════════════
   STUDS AND CUFFS BY IMPERIAL TREASURES — the subsidiary brand.
   Brief teaser on the home page; category section in /shop;
   dedicated boutique & register at /studs-and-cuffs.
   ══════════════════════════════════════════════════════════════════ */

function BrandLabel() {
  return (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
      <Sparkle className="size-3" />
      {SUBSIDIARY.eyebrow}
      <Sparkle className="size-3" />
    </p>
  );
}

const CATEGORY_NOTES = [
  { icon: Users, label: "For men & women" },
  { icon: Gift, label: "Gift ready" },
  { icon: Plane, label: "Ships worldwide" },
];

function AccessoryCard({
  item,
  index,
}: {
  item: Accessory;
  index: number;
}) {
  const detailHref = `/studs-and-cuffs/${item.slug}`;
  return (
    <Reveal delay={index * 0.06}>
      <article className="group flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden border border-cosmic-line bg-cosmic-soft">
          <Link
            href={detailHref}
            aria-label={`View ${item.name} — story and details`}
            className="absolute inset-0 z-0"
          >
            <Image
              src={item.img}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </Link>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cosmic/60 via-transparent to-transparent"
          />
          {item.badge && (
            <span className="pointer-events-none absolute left-4 top-4 z-10 bg-cosmic/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.3em] text-gold backdrop-blur">
              {item.badge}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <Link href={detailHref} className="group/title">
            <h3 className="font-serif text-lg leading-snug text-cream transition-colors group-hover/title:text-gold">
              {item.name}
            </h3>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {item.line}
            </p>
          </Link>
          <p className="mt-3 flex-1 text-[13px] leading-relaxed text-cream/65">
            {item.short}
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-cosmic-line pt-4">
            <Link
              href={detailHref}
              className="text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70 transition-colors hover:text-gold"
            >
              View story
            </Link>
            <a
              href={waProductInquiry(item.name, item.line)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${item.name} on WhatsApp`}
              className="flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <MessageCircle className="size-3.5" strokeWidth={2.2} />
              Enquire
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Home teaser — brief: logo + copy on the left, three pieces on the right
   ══════════════════════════════════════════════════════════════════ */

export function StudsCuffsTeaser({
  accessories,
}: {
  accessories: Accessory[];
}) {
  const trio = accessories.slice(0, 3);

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
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <div className="relative h-20 w-24 shrink-0 overflow-hidden border border-gold/40 bg-black shadow-[0_12px_36px_-12px_rgba(212,177,106,0.35)]">
                <Image
                  src={SUBSIDIARY.logo}
                  alt={SUBSIDIARY.logoAlt}
                  fill
                  sizes="96px"
                  className="object-contain p-1"
                />
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] font-medium leading-[1.04] text-cream">
                Studs and Cuffs{" "}
                <span className="block italic text-gold">
                  by Imperial Treasures
                </span>
              </h2>
            </div>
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
              href="/studs-and-cuffs"
              className="group mt-9 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
            >
              Explore Studs &amp; Cuffs
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        {/* Three pieces — brief preview */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {trio.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08}>
              <Link href={`/studs-and-cuffs/${a.slug}`} className="group block">
                <figure>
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
                    <p className="font-serif text-[13px] leading-snug text-cream transition-colors group-hover:text-gold sm:text-sm">
                      {a.name}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {a.line}
                    </p>
                  </figcaption>
                </figure>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Shop category — embedded section inside /shop
   ══════════════════════════════════════════════════════════════════ */

export function StudsCuffsShop({
  accessories,
}: {
  accessories: Accessory[];
}) {
  return (
    <section
      id="studs-and-cuffs"
      className="relative scroll-mt-16 border-t border-cosmic-line bg-cosmic py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <BrandLabel />
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="relative h-24 w-32 shrink-0 overflow-hidden border border-gold/40 bg-black">
                <Image
                  src={SUBSIDIARY.logo}
                  alt={SUBSIDIARY.logoAlt}
                  fill
                  sizes="128px"
                  className="object-contain p-1.5"
                />
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.02] text-cream">
                Studs and Cuffs{" "}
                <span className="block italic text-gold">
                  by Imperial Treasures
                </span>
              </h2>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {CATEGORY_NOTES.map((n) => (
                <span key={n.label} className="flex items-center gap-2">
                  <n.icon className="size-3.5 text-gold" strokeWidth={1.5} />
                  {n.label}
                </span>
              ))}
            </p>
            <Link
              href="/studs-and-cuffs"
              className="group mt-7 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[11px] font-medium uppercase tracking-[0.32em] text-gold transition-colors hover:text-gold-bright"
            >
              Visit dedicated Studs &amp; Cuffs boutique
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
          <Reveal delay={0.12} className="lg:pt-10">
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
          {accessories.map((a, i) => (
            <AccessoryCard key={a.id} item={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Dedicated Boutique Page — /studs-and-cuffs
   ══════════════════════════════════════════════════════════════════ */

const SERVICE = [
  {
    icon: MessageCircle,
    title: "Order by WhatsApp",
    body: "No checkout, no card details. Message the atelier directly about any stud, cufflink, or placket chain set.",
  },
  {
    icon: Plane,
    title: "Ships worldwide from Rivers State",
    body: "Tracked courier delivery in 5–9 days, insured door to door — Okrika, Port Harcourt, London, Atlanta, and beyond.",
  },
  {
    icon: Package,
    title: "Velvet-lined presentation box",
    body: "Every Studs & Cuffs piece arrives seated in a custom presentation chest with house care notes.",
  },
];

export function StudsCuffsPageContent({
  accessories,
}: {
  accessories: Accessory[];
}) {
  return (
    <>
      {/* ── Hero with Official Logo Crest ── */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="gold-halo pointer-events-none absolute inset-0" aria-hidden />
        <span
          aria-hidden
          className="text-ghost-faint pointer-events-none absolute -top-6 right-4 hidden select-none font-serif text-[14rem] font-bold italic leading-none lg:block"
        >
          S&amp;C
        </span>

        <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow index="SC" label={SUBSIDIARY.eyebrow} />
                <h1 className="mt-6 font-serif text-[clamp(2.6rem,5.8vw,5rem)] font-medium leading-[0.96] text-cream">
                  Studs &amp; Cuffs{" "}
                  <span className="block italic text-gold">
                    by Imperial Treasures
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 max-w-xl space-y-4 text-[15px] leading-relaxed text-cream/75">
                  <p>{SUBSIDIARY.shop.lead}</p>
                  <p>{SUBSIDIARY.shop.body}</p>
                </div>
                <p className="mt-6 inline-block border-l-2 border-gold/50 pl-4 font-serif text-[14px] italic text-gold-soft">
                  {SUBSIDIARY.shop.close}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Sparkle className="size-3 text-gold" />{" "}
                    {String(accessories.length).padStart(2, "0")} pieces
                  </span>
                  {CATEGORY_NOTES.map((n) => (
                    <span key={n.label} className="flex items-center gap-2">
                      <n.icon className="size-3.5 text-gold" strokeWidth={1.5} />
                      {n.label}
                    </span>
                  ))}
                </p>
              </Reveal>
            </div>

            {/* Official Studs & Cuffs Crest Logo Showcase */}
            <Reveal delay={0.12}>
              <div className="relative border border-gold/40 bg-black p-6 shadow-[0_30px_90px_-24px_rgba(212,177,106,0.28)] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-3 border border-gold/20"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={SUBSIDIARY.logo}
                    alt={SUBSIDIARY.logoAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-contain"
                  />
                </div>
                <p className="mt-5 flex items-center justify-center gap-3 text-center text-[10px] font-medium uppercase tracking-[0.35em] text-gold/80">
                  <Sparkle className="size-3" />
                  Official House Division Mark
                  <Sparkle className="size-3" />
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GoldMarquee />

      {/* ── Collection Grid ── */}
      <section className="relative bg-cosmic py-20 sm:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="01" label="The Accessories Collection" />
              <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.02] text-cream">
                Chain studs, cufflinks &amp;{" "}
                <span className="italic text-gold">finishing jewels</span>
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-cream/65">
              Select any piece to read its design aesthetic, heritage story,
              and styling notes for Etibo, Senator wear, or black-tie tailoring.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {accessories.map((a, i) => (
              <AccessoryCard key={a.id} item={a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Register Table ── */}
      <section className="border-t border-cosmic-line bg-cosmic-soft py-20 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="02" label="The Studs & Cuffs Register" />
            <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1] text-cream">
              Crafted for{" "}
              <span className="italic text-gold">throat &amp; cuff</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-cream/65">
              Enquire personally over WhatsApp to pair any stud or cufflink set
              with your chosen crown or bespoke Etibo attire.
            </p>
          </Reveal>

          <div className="mt-12 border-t border-cosmic-line">
            {accessories.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.04}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-cosmic-line py-6 transition-colors hover:bg-cosmic sm:grid-cols-[3rem_1fr_1fr_auto_auto] sm:gap-6 sm:px-4">
                  <span className="font-serif text-sm italic text-gold/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link href={`/studs-and-cuffs/${a.slug}`} className="min-w-0">
                    <h3 className="font-serif text-lg text-cream transition-colors group-hover:text-gold sm:text-xl">
                      {a.name}
                    </h3>
                  </Link>
                  <p className="col-span-3 pl-8 text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:col-span-1 sm:pl-0">
                    {a.line}
                  </p>
                  <p className="whitespace-nowrap font-serif text-sm italic text-gold/90">
                    {a.availability}
                  </p>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/studs-and-cuffs/${a.slug}`}
                      className="hidden border border-cosmic-line px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70 transition-colors hover:border-gold/50 hover:text-gold lg:block"
                    >
                      View
                    </Link>
                    <a
                      href={waProductInquiry(a.name, a.line)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${a.name} on WhatsApp`}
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

      {/* ── Service notes ── */}
      <section className="bg-cosmic py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-px border border-cosmic-line bg-cosmic-line px-0 sm:mx-10 sm:grid-cols-3 lg:mx-auto lg:max-w-[1400px]">
          {SERVICE.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="bg-cosmic">
              <div className="px-8 py-10">
                <s.icon className="size-5 text-gold" strokeWidth={1.5} />
                <h3 className="mt-5 font-serif text-xl text-cream">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14 flex flex-wrap justify-center gap-8">
          <Link
            href="/shop"
            className="group flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1.5" />
            Explore the Crowns
          </Link>
          <Link
            href="/"
            className="group flex items-center gap-3 border-b border-cosmic-line pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-cream/70 transition-colors hover:border-gold/50 hover:text-gold"
          >
            Back to the house
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
