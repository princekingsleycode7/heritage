"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Instagram, MessageCircle, Twitter, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import { waGeneral } from "@/lib/contact";
import { Reveal, Sparkle } from "./ui";

/* ── Newsletter — Celestial Gold section ─────────────── */

export function Join() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError("Enter a valid email so the crown can find you.");
      return;
    }
    setError(null);
    setDone(true);
  };

  return (
    <section id="join" className="relative overflow-hidden bg-gold py-24 text-ink sm:py-32">
      {/* ghost wordmark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[11vw] font-bold leading-none text-ink/5"
      >
        IMPERIAL TREASURES
      </span>

      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.4em] text-ink/70">
            <Sparkle className="size-3" />
            05 — The Royal Line
            <Sparkle className="size-3" />
          </p>
          <h2 className="mt-6 font-serif text-[clamp(2.6rem,6.5vw,5.5rem)] font-medium leading-[0.98]">
            First dibs on the <span className="italic">one-of-ones</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink/75">
            Drops sell through in hours — the line hears first. Early access,
            artisan stories, and nothing else. No noise, just crowns.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 border border-ink/30 bg-ink px-6 py-5 text-cream"
              role="status"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-gold">
                <Check className="size-4 text-ink" strokeWidth={3} />
              </span>
              <p className="text-sm tracking-wide">
                You&apos;re on the Royal Line. Watch your inbox — the next drop
                is close.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate className="mx-auto mt-10 max-w-xl">
              {/* unified royal bar — same field language as the checkout */}
              <div
                className={`flex flex-col border-2 bg-cream shadow-[inset_0_2px_6px_rgba(8,10,15,0.10)] transition-shadow focus-within:shadow-[inset_0_2px_6px_rgba(8,10,15,0.10),0_0_0_3px_rgba(8,10,15,0.18)] sm:flex-row ${
                  error ? "border-[#8f2f1d]" : "border-ink"
                }`}
              >
                <label htmlFor="royal-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="royal-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="you@example.com"
                  aria-invalid={!!error}
                  aria-describedby={error ? "royal-email-error" : undefined}
                  className="h-14 min-w-0 flex-1 bg-transparent px-5 text-[15px] text-ink placeholder:text-ink/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group flex h-14 shrink-0 items-center justify-center gap-3 border-t-2 border-ink bg-ink px-8 text-[12px] font-bold uppercase tracking-[0.3em] text-gold transition-colors hover:bg-cosmic-soft sm:border-t-0 sm:border-l-2"
                >
                  Claim your spot
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/55">
                One email per drop — unsubscribe anytime
              </p>
            </form>
          )}
          {error && !done && (
            <p
              id="royal-email-error"
              role="alert"
              className="mx-auto mt-3 flex w-fit items-center gap-2 border border-ink/40 bg-ink px-4 py-2 text-[13px] font-medium text-cream"
            >
              <AlertCircle className="size-3.5 text-gold" />
              {error}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────── */

const FOOTER_COLS = [
  {
    title: "Shop",
    links: [
      { label: "All Crowns", href: "/shop" },
      { label: "Studs & Cuffs", href: "/shop#studs-and-cuffs" },
      { label: "The Drop", href: "/#drop" },
      { label: "The Crown Rack", href: "/#rack" },
      { label: "Lookbook", href: "/#lookbook" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "Our Heritage", href: "/#heritage" },
      { label: "Voices", href: "/#voices" },
      { label: "Join the Line", href: "/#join" },
      { label: "Journal", href: "/#heritage" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Shipping & Returns", href: "/#join" },
      { label: "Size Guide", href: "/shop" },
      { label: "Bead Care", href: "/#heritage" },
      { label: "FAQ", href: "/#join" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-cosmic-line bg-cosmic">
      <div className="mx-auto max-w-[1500px] px-6 py-16 sm:px-10">
        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="relative mb-4 block size-14 overflow-hidden rounded-full ring-1 ring-gold/35">
              <Image
                src="/brand/logo-mark.png"
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <p className="font-serif text-lg tracking-[0.16em] text-cream">
              IMPERIAL TREASURES
            </p>
            <p className="mt-3 max-w-[26ch] text-[13px] leading-relaxed text-muted-foreground">
              Imperial crowns and traditional headwear for men, hand-beaded in
              Okrika, Rivers State. Crafted for presence.
            </p>
            <div className="mt-6 flex items-center gap-4 text-cream/70">
              <a
                href="#top"
                aria-label="Instagram"
                className="transition-colors hover:text-gold"
              >
                <Instagram className="size-[18px]" strokeWidth={1.5} />
              </a>
              <a
                href="#top"
                aria-label="Twitter / X"
                className="transition-colors hover:text-gold"
              >
                <Twitter className="size-[18px]" strokeWidth={1.5} />
              </a>
              <a
                href="#top"
                aria-label="YouTube"
                className="transition-colors hover:text-gold"
              >
                <Youtube className="size-[18px]" strokeWidth={1.5} />
              </a>
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp — order directly from the house"
                className="transition-colors hover:text-gold"
              >
                <MessageCircle className="size-[18px]" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.35em] text-gold">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-cream/70 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Giant wordmark */}
        <p
          aria-hidden
          className="text-ghost-gold mt-16 select-none text-center font-serif text-[clamp(2.6rem,10vw,9.5rem)] font-bold leading-[0.92] tracking-[0.06em]"
        >
          IMPERIAL
          <span className="block italic">TREASURES</span>
        </p>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cosmic-line pt-8 text-[11px] uppercase tracking-[0.25em] text-muted-foreground sm:flex-row">
          <p>© 2026 Imperial Treasures — Okrika · Rivers State · Worldwide</p>
          <p className="flex items-center gap-2">
            <Sparkle className="size-3 text-gold" />
            Crafted for presence
          </p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-gold">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-gold">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
