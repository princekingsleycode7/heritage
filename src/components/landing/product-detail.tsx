"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Crown,
  Globe2,
  Package,
  Plane,
  ShoppingBag,
  Waves,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useBag } from "@/lib/bag-store";
import type { Product } from "@/lib/products";
import { Eyebrow, Reveal, Sparkle } from "./ui";
import { ProductCard } from "./product-card";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── small building blocks ─────────────────────────────── */

function Chapter({
  index,
  label,
  title,
  center = false,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p
        className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold ${
          center ? "justify-center" : ""
        }`}
      >
        <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
        {index} — {label}
        {center && (
          <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
        )}
      </p>
      <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.02] text-cream">
        {title}
      </h2>
    </Reveal>
  );
}

/* ── main ──────────────────────────────────────────────── */

export function ProductDetail({
  product,
  number,
  related,
}: {
  product: Product;
  number: number;
  related: Product[];
}) {
  const { toast } = useToast();
  const addToBag = useBag((s) => s.addToBag);
  const [active, setActive] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const no = String(number).padStart(2, "0");

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 2400);
    return () => clearTimeout(t);
  }, [justAdded]);

  const handleAdd = () => {
    const added = addToBag({
      id: product.id,
      name: product.name,
      lineage: product.lineage,
      price: product.price,
      img: product.img,
    });
    if (added) {
      setJustAdded(true);
      toast({
        title: "Added to your bag",
        description: `${product.name} — $${product.price}. The crown fits.`,
      });
    } else {
      toast({
        title: "Already in your bag",
        description: `${product.name} is reserved — checkout when you're ready.`,
      });
    }
  };

  const gallery = product.gallery;

  return (
    <>
      {/* ════ 00 — Stage: gallery + reservation panel ════ */}
      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-36">
        <span
          aria-hidden
          className="text-ghost-faint pointer-events-none absolute -top-8 right-4 hidden select-none font-serif text-[15rem] font-bold leading-none lg:block"
        >
          {no}
        </span>

        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          {/* breadcrumb */}
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              <Link
                href="/shop"
                className="flex items-center gap-2 transition-colors hover:text-gold"
              >
                <ArrowLeft className="size-3" />
                The Register
              </Link>
              <span aria-hidden className="text-gold/50">/</span>
              <span className="truncate text-cream/70">{product.name}</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* ── Gallery ── */}
            <Reveal delay={0.05}>
              <div className="relative aspect-[4/5] overflow-hidden border border-cosmic-line bg-cosmic-soft">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={gallery[active].src}
                    initial={{ opacity: 0, scale: 1.045 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={gallery[active].src}
                      alt={gallery[active].alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                {/* hairline frame + counter */}
                <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold/15" />
                <span className="absolute right-5 top-5 font-serif text-sm italic text-cream/60">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(gallery.length).padStart(2, "0")}
                </span>
                {/* label chip */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2.5 bg-cosmic/80 px-4 py-2 backdrop-blur">
                  <Sparkle className="size-3 text-gold" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-soft">
                    {gallery[active].label}
                  </span>
                </div>
              </div>

              {/* thumbnails */}
              <div className="mt-4 flex gap-3" role="tablist" aria-label="Product views">
                {gallery.map((g, i) => (
                  <button
                    key={g.src}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`View — ${g.label}`}
                    onClick={() => setActive(i)}
                    className={`relative aspect-square w-20 shrink-0 overflow-hidden border transition-all duration-300 sm:w-24 ${
                      i === active
                        ? "border-gold opacity-100"
                        : "border-cosmic-line opacity-55 hover:opacity-90"
                    }`}
                  >
                    <Image src={g.src} alt="" fill sizes="96px" className="object-cover" />
                  </button>
                ))}
              </div>
            </Reveal>

            {/* ── Reservation panel ── */}
            <div className="lg:pt-4">
              <Reveal delay={0.1}>
                <Eyebrow index={no} label="The Imperial Register" />
                <h1 className="mt-5 font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[0.98] text-cream">
                  {product.name}
                </h1>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/75">
                  {product.short}
                </p>
              </Reveal>

              {/* price + availability */}
              <Reveal delay={0.16}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <p className="font-serif text-4xl text-gold">${product.price}</p>
                  <span className="border border-gold/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">
                    {product.availability}
                  </span>
                </div>
              </Reveal>

              {/* colours */}
              {product.colors && (
                <Reveal delay={0.2}>
                  <div className="mt-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                      Pictured in
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {product.colors.map((c) => (
                        <span key={c.name} className="group flex items-center gap-2.5">
                          <span
                            aria-hidden
                            className="size-4 rounded-full border border-cream/25 shadow-[inset_0_0_6px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-[11px] uppercase tracking-[0.2em] text-cream/75 transition-colors group-hover:text-gold">
                            {c.name}
                          </span>
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-[11px] italic leading-relaxed text-muted-foreground">
                      {product.colorsNote}
                    </p>
                  </div>
                </Reveal>
              )}

              {/* CTA */}
              <Reveal delay={0.24}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <motion.button
                    onClick={handleAdd}
                    whileTap={{ scale: 0.98 }}
                    className={`relative flex h-14 flex-1 items-center justify-center gap-3 overflow-hidden text-[12px] font-bold uppercase tracking-[0.3em] transition-colors duration-500 ${
                      justAdded
                        ? "bg-gold-bright text-ink"
                        : "bg-gold text-ink hover:bg-gold-bright"
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {justAdded ? (
                        <motion.span
                          key="added"
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -14, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="flex items-center gap-2.5"
                        >
                          <Check className="size-4" strokeWidth={3} />
                          Reserved — in your bag
                        </motion.span>
                      ) : (
                        <motion.span
                          key="add"
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -14, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="flex items-center gap-2.5"
                        >
                          <ShoppingBag className="size-4" strokeWidth={2} />
                          Add to bag — ${product.price}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <Link
                    href="/checkout"
                    className="group flex h-14 items-center justify-center gap-3 border border-gold/40 px-8 text-[12px] font-bold uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold/10"
                  >
                    Checkout
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>

              {/* assurance */}
              <Reveal delay={0.3}>
                <ul className="mt-9 space-y-3.5 border-t border-cosmic-line pt-8">
                  {[
                    {
                      icon: Plane,
                      text: "Insured worldwide courier — tracked, door to door.",
                    },
                    {
                      icon: Package,
                      text: "Presentation case and certificate of origin with every piece.",
                    },
                    {
                      icon: Sparkle,
                      text: "Hand-finished in Okrika, Rivers State — 37 years of craft.",
                    },
                  ].map((row) => (
                    <li
                      key={row.text}
                      className="flex items-center gap-3.5 text-[13px] leading-snug text-cream/70"
                    >
                      <row.icon
                        className="size-4 shrink-0 text-gold/80"
                        strokeWidth={1.5}
                      />
                      {row.text}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 01 — The Presence (opening statement) ════ */}
      <section className="relative overflow-hidden border-y border-cosmic-line bg-cosmic-soft py-24 text-center sm:py-36">
        <span
          aria-hidden
          className="text-ghost-gold pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[18vw] font-bold italic leading-none"
        >
          Presence
        </span>
        <div className="gold-halo absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-10">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em] text-gold">
              <Sparkle className="size-3" />
              01 — The Presence
              <Sparkle className="size-3" />
            </p>
            <h2 className="mt-8 font-serif text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.02] text-cream">
              {product.opening.split(". ").map((line, i, arr) => (
                <span key={i}>
                  {i === arr.length - 1 ? (
                    <span className="italic text-gold">{line}</span>
                  ) : (
                    <>
                      {line}.{" "}
                    </>
                  )}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>
      </section>

      {/* ════ 02 — Two Worlds ════ */}
      <section className="bg-cosmic py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Chapter
            index="02"
            label="Two Worlds"
            center
            title={<span className="mx-auto">{product.worlds.kicker}</span>}
          />
          <div className="mt-14 grid gap-px border border-cosmic-line bg-cosmic-line md:grid-cols-2">
            {[
              {
                icon: Waves,
                tag: "Here at home",
                ...product.worlds.delta,
              },
              {
                icon: Globe2,
                tag: "Everywhere else",
                ...product.worlds.world,
              },
            ].map((w, i) => (
              <Reveal key={w.tag} delay={0.1 + i * 0.12} className="bg-cosmic">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="group flex h-full flex-col px-8 py-12 transition-colors duration-500 hover:bg-gold/[0.04] sm:px-12 sm:py-14"
                >
                  <div className="flex items-center justify-between">
                    <w.icon
                      className="size-6 text-gold transition-transform duration-500 group-hover:scale-110"
                      strokeWidth={1.25}
                    />
                    <span className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                      {w.tag}
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-2xl italic leading-snug text-gold-soft sm:text-[1.7rem]">
                    {w.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-cream/70">
                    {w.body}
                  </p>
                  <span
                    aria-hidden
                    className="mt-8 block h-px w-12 bg-gold/40 transition-all duration-500 group-hover:w-20 group-hover:bg-gold"
                  />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 03 — The Wearing ════ */}
      <section className="border-y border-cosmic-line bg-cosmic-soft py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Chapter
            index="03"
            label="The Wearing"
            title={
              <>
                Two rooms, <span className="italic text-gold">one piece</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { numeral: "I", icon: Crown, ...product.wear.heritage },
              { numeral: "II", icon: Briefcase, ...product.wear.corporate },
            ].map((w, i) => (
              <Reveal key={w.numeral} delay={0.1 + i * 0.12}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="group relative h-full border border-cosmic-line bg-cosmic p-8 transition-colors duration-500 hover:border-gold/40 sm:p-10"
                >
                  <span
                    aria-hidden
                    className="absolute right-7 top-6 font-serif text-4xl italic text-gold/25 transition-colors duration-500 group-hover:text-gold/50"
                  >
                    {w.numeral}
                  </span>
                  <w.icon
                    className="size-6 text-gold"
                    strokeWidth={1.25}
                  />
                  <h3 className="mt-7 font-serif text-[1.55rem] text-cream">
                    {w.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-cream/70">
                    {w.body}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 04 — The Details ════ */}
      <section className="bg-cosmic py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Chapter
            index="04"
            label="The Details"
            title={
              <>
                Made by hand, <span className="italic text-gold">judged by hand</span>
              </>
            }
          />
          <div className="mt-14 grid gap-px border border-cosmic-line bg-cosmic-line sm:grid-cols-2 lg:grid-cols-4">
            {product.details.map((d, i) => (
              <Reveal key={d.label} delay={i * 0.08} className="bg-cosmic">
                <div className="group h-full px-7 py-10 transition-colors duration-500 hover:bg-gold/[0.04]">
                  <d.icon
                    className="size-5 text-gold transition-transform duration-500 group-hover:-translate-y-1"
                    strokeWidth={1.25}
                  />
                  <h3 className="mt-6 text-[12px] font-bold uppercase tracking-[0.25em] text-cream">
                    {d.label}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-cream/65">
                    {d.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <Sparkle className="size-3 text-gold" />
              Beads, cowries, shells and stones — carefully selected, never mass-made
            </p>
          </Reveal>
        </div>
      </section>

      {/* ════ 05 — Made to Order (sign-off) ════ */}
      <section className="relative overflow-hidden bg-gold py-24 text-ink sm:py-28">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[11vw] font-bold italic leading-none text-ink/5"
        >
          {product.availability}
        </span>
        <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.4em] text-ink/70">
              <Sparkle className="size-3" />
              05 — {product.availability}
              <Sparkle className="size-3" />
            </p>
            <h2 className="mt-7 font-serif text-[clamp(2.4rem,6vw,4.6rem)] font-medium leading-[1]">
              {product.closing}
            </h2>
            <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink/75">
              {product.leadTime}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={handleAdd}
                className="flex items-center gap-3 bg-ink px-8 py-4 text-[12px] font-bold uppercase tracking-[0.3em] text-gold transition-colors hover:bg-cosmic-soft"
              >
                <ShoppingBag className="size-4" strokeWidth={2} />
                Reserve this piece — ${product.price}
              </button>
              <Link
                href="/shop"
                className="group flex items-center gap-3 border-b border-ink/50 pb-1 text-[12px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:border-ink"
              >
                Back to the Register
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════ 06 — Continue through the Register ════ */}
      <section className="bg-cosmic py-24 sm:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="06" label="The Register" />
            <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1] text-cream">
              Continue <span className="italic text-gold">through the house</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} aspect="aspect-[4/5]" />
            ))}
          </div>
        </div>
      </section>

      {/* ════ Mobile buy bar ════ */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cosmic-line bg-cosmic/92 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="min-w-0">
            <p className="truncate font-serif text-[15px] text-cream">
              {product.name}
            </p>
            <p className="font-serif text-sm text-gold">
              ${product.price}
              <span className="ml-2 font-sans text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                {product.availability}
              </span>
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="flex h-11 shrink-0 items-center gap-2.5 bg-gold px-5 text-[11px] font-bold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-gold-bright"
          >
            {justAdded ? (
              <Check className="size-4" strokeWidth={3} />
            ) : (
              <ShoppingBag className="size-4" strokeWidth={2} />
            )}
            {justAdded ? "Added" : "Add to bag"}
          </button>
        </div>
      </div>
    </>
  );
}
