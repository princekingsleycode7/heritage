"use client";

import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { Sparkle } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: EASE },
});

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-cosmic"
    >
      {/* Gold halo glow */}
      <div aria-hidden className="gold-halo absolute inset-0" />

      {/* Vertical ghost watermark — right edge */}
      <span
        aria-hidden
        className="text-ghost-faint writing-vertical pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 select-none font-serif text-[11rem] font-bold leading-none tracking-[0.08em] lg:block"
      >
        Kúfí Noir
      </span>
      <span
        aria-hidden
        className="text-ghost-gold writing-vertical pointer-events-none absolute left-3 top-24 hidden select-none text-[11px] font-medium uppercase tracking-[0.5em] lg:block"
      >
        Est. MMXXVI — Lagos
      </span>

      {/* ── Headline (z-0, sits behind the product) ─────── */}
      <div className="relative z-0 pt-28 text-center sm:pt-32">
        <motion.p
          {...fadeUp(0.1)}
          className="mb-4 text-[11px] font-medium uppercase tracking-[0.45em] text-gold sm:mb-6"
        >
          Traditional caps — reimagined for the diaspora
        </motion.p>
        <h1 className="font-serif font-medium leading-[0.82]">
          <motion.span
            {...fadeUp(0.25)}
            className="block text-[clamp(4.2rem,15.5vw,14.5rem)] tracking-[-0.02em] text-gold"
          >
            Kúfí Noir
          </motion.span>
          <motion.span
            {...fadeUp(0.45)}
            className="-mt-[1.5vw] block font-normal italic text-cream text-[clamp(1.9rem,6.6vw,6.2rem)]"
          >
            Wear Your Crown
          </motion.span>
        </h1>
      </div>

      {/* ── Product in arch (z-10, overlaps headline) ───── */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.3, delay: 0.55, ease: EASE }}
        className="relative z-10 mx-auto -mt-[7.5vw] w-[clamp(230px,26vw,340px)]"
      >
        {/* offset echo arch */}
        <div
          aria-hidden
          className="absolute -inset-x-5 -top-5 bottom-6 rounded-t-full border border-gold/25"
        />
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/50 bg-cosmic-soft shadow-[0_40px_120px_-20px_rgba(212,177,106,0.25)]">
          <Image
            src="/products/nefertiti-kufi.jpg"
            alt="The Nefertíti Kufi — black wool cap with gold Nefertiti pendant and draped gold chains"
            fill
            priority
            sizes="(min-width: 1024px) 340px, 60vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* ── Angled ribbon ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 1.05, ease: EASE }}
        aria-hidden
        className="pointer-events-none absolute left-[4%] top-[58%] z-20 hidden -rotate-[9deg] select-none md:block"
      >
        <div className="flex items-center gap-6 border-y border-gold/60 bg-cosmic/70 px-10 py-3 backdrop-blur-sm">
          <span className="font-serif text-2xl italic text-gold-soft">
            Diaspora Royalty
          </span>
          <Sparkle className="size-4 text-gold" />
        </div>
      </motion.div>

      {/* ── Lower row: copy + button stack ──────────────── */}
      <div className="relative z-20 mx-auto -mt-4 grid w-full max-w-[1500px] flex-1 grid-cols-1 items-end gap-10 px-6 pb-14 sm:px-10 md:grid-cols-2 md:pb-16">
        <motion.div {...fadeUp(0.8)} className="max-w-sm md:pb-2">
          <p className="text-[15px] leading-relaxed text-cream/80">
            One-of-one kufis cut from black wool and velvet, hand-finished in
            celestial gold. Crowned in Lagos — worn from Atlanta to London.
          </p>
          <p className="mt-5 hidden items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold/80 md:flex">
            <ArrowDown className="size-3.5 animate-bounce" />
            Scroll to explore
          </p>
        </motion.div>

        <motion.nav
          {...fadeUp(0.95)}
          aria-label="Quick actions"
          className="w-full max-w-[360px] justify-self-start border border-gold/40 bg-cosmic/70 backdrop-blur-sm md:justify-self-end"
        >
          <a
            href="#drop"
            className="group flex items-center justify-between border-b border-gold/30 px-6 py-4 text-sm text-cream transition-colors hover:bg-gold/10 hover:text-gold"
          >
            Shop the Drop
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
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
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Hand-finished in Lagos",
  "One-of-one crowns",
  "Diaspora owned",
  "Ships worldwide",
  "Artisans paid 2× market rate",
  "Est. MMXXVI",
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
