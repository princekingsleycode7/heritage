"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { Sparkle } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: EASE },
});

const HERO_IMG = "/hero/diaspora-royalty.jpg";
const HERO_ALT =
  "Two men in ornate black traditional attire with celestial-gold embroidered kufi caps, photographed against a black backdrop";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-cosmic"
    >
      {/* Gold halo glow */}
      <div aria-hidden className="gold-halo absolute inset-0" />

      {/* ── Main hero portrait — full-height right panel (lg+) ── */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.25, ease: EASE }}
        className="absolute inset-y-0 right-0 z-0 hidden w-[47%] lg:block"
      >
        <Image
          src={HERO_IMG}
          alt={HERO_ALT}
          fill
          priority
          sizes="47vw"
          className="object-cover object-[50%_14%]"
        />
        {/* seam blend — left edge melts into page bg */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-cosmic/90 via-cosmic/25 to-transparent"
        />
        {/* bottom blend into next section */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-cosmic via-cosmic/60 to-transparent"
        />
        {/* top blend under the nav */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cosmic/70 to-transparent"
        />
        {/* gallery hairline frame */}
        <div aria-hidden className="absolute inset-5 border border-gold/20" />
        {/* corner sparkle */}
        <span aria-hidden className="absolute right-9 top-9">
          <Sparkle className="size-4 text-gold/70" />
        </span>
      </motion.div>

      <span
        aria-hidden
        className="text-ghost-gold writing-vertical pointer-events-none absolute left-3 top-24 hidden select-none text-[11px] font-medium uppercase tracking-[0.5em] lg:block"
      >
        Okrika — Rivers State
      </span>

      {/* ── Left column: headline → mobile portrait → copy + CTAs ── */}
      <div className="relative z-10 flex flex-1 flex-col px-6 pb-12 pt-28 sm:px-10 sm:pt-32 lg:justify-between lg:w-[54%] lg:pb-14 lg:pt-40">
        {/* Headline */}
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp(0.1)}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.45em] text-gold sm:mb-6 lg:text-[10px] lg:tracking-[0.32em]"
          >
            Traditional crowns — crafted for presence
          </motion.p>
          <h1 className="font-serif font-medium leading-[0.85]">
            <motion.span
              {...fadeUp(0.25)}
              className="block text-[clamp(4rem,10.5vw,9.25rem)] tracking-[-0.02em] text-gold"
            >
              Imperial
            </motion.span>
            <motion.span
              {...fadeUp(0.45)}
              className="-mt-[0.5vw] block font-normal italic text-cream text-[clamp(2.6rem,7vw,6.2rem)]"
            >
              Treasures
            </motion.span>
          </h1>
        </div>

        {/* Mobile / tablet portrait — arch card in flow */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.55, ease: EASE }}
          className="relative z-10 mx-auto mt-12 w-[min(80vw,360px)] lg:hidden"
        >
          {/* offset echo arch */}
          <div
            aria-hidden
            className="absolute -inset-x-5 -top-5 bottom-8 rounded-t-full border border-gold/25"
          />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/50 bg-cosmic-soft shadow-[0_40px_120px_-20px_rgba(212,177,106,0.28)]">
            <Image
              src={HERO_IMG}
              alt={HERO_ALT}
              fill
              priority
              sizes="(min-width: 512px) 360px, 80vw"
              className="object-cover object-[50%_10%]"
            />
          </div>
          {/* caption chip */}
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap border border-gold/40 bg-cosmic px-4 py-2">
            <Sparkle className="size-3 text-gold" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold-soft">
              FW26 — Diaspora Royalty
            </span>
          </div>
        </motion.div>

        {/* Copy + CTA stack */}
        <div className="mx-auto mt-14 w-full max-w-md text-center lg:mx-0 lg:mt-10 lg:max-w-[430px] lg:text-left">
          <motion.p
            {...fadeUp(0.8)}
            className="text-[15px] leading-relaxed text-cream/80"
          >
            One-of-one royal crowns, hand-beaded in our Okrika atelier,
            Rivers State — traditional headwear for men of presence. Crowned
            in the Niger Delta, worn from London to Atlanta.
          </motion.p>

          <motion.nav
            {...fadeUp(0.95)}
            aria-label="Quick actions"
            className="mx-auto mt-8 w-full max-w-[380px] border border-gold/40 bg-cosmic/70 backdrop-blur-sm lg:mx-0"
          >
            <Link
              href="/shop"
              className="group flex items-center justify-between border-b border-gold/30 px-6 py-4 text-sm text-cream transition-colors hover:bg-gold/10 hover:text-gold"
            >
              Explore the Collection
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#lookbook"
              className="group flex items-center justify-between border-b border-gold/30 bg-gold px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
            >
              View Lookbook
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#heritage"
              className="group flex items-center justify-between px-6 py-4 text-sm text-cream transition-colors hover:bg-gold/10 hover:text-gold"
            >
              Our Story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.nav>

          <motion.p
            {...fadeUp(1.1)}
            aria-hidden
            className="mt-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold/80 md:flex md:justify-center lg:justify-start"
          >
            <ArrowDown className="size-3.5 animate-bounce" />
            Scroll to explore
          </motion.p>
        </div>
      </div>

      {/* ── Angled ribbon — bridges text column and portrait (lg+) ── */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 1.05, ease: EASE }}
        aria-hidden
        className="pointer-events-none absolute left-[46%] top-[63%] z-20 hidden -rotate-[9deg] select-none lg:block"
      >
        <div className="flex items-center gap-6 border-y border-gold/60 bg-cosmic/70 px-10 py-3 backdrop-blur-sm">
          <span className="font-serif text-2xl italic text-gold-soft">
            Diaspora Royalty
          </span>
          <Sparkle className="size-4 text-gold" />
        </div>
      </motion.div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Imperial Treasures",
  "Crafted for presence",
  "One-of-one crowns",
  "Hand-finished in Okrika",
  "Ships worldwide",
  "Est. 1989",
];

export function GoldMarquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-ink/20 bg-gold py-3.5"
    >
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.35em] text-ink"
          >
            {item}
            <Sparkle className="size-3.5" />
          </span>
        ))}
      </div>
    </div>
  );
}
