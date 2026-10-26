"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Eyebrow, Reveal, Sparkle } from "./ui";

const STATS = [
  { value: "38", label: "Artisans in the atelier" },
  { value: "2×", label: "Market rate, always paid" },
  { value: "12.4k", label: "Crowns shipped worldwide" },
  { value: "1 of 1", label: "Every single piece" },
];

export function Heritage() {
  return (
    <section id="heritage" className="relative bg-cosmic-soft py-24 sm:py-32">
      {/* ghost section number */}
      <span
        aria-hidden
        className="text-ghost-faint pointer-events-none absolute -top-6 right-6 hidden select-none font-serif text-[16rem] font-bold leading-none lg:block"
      >
        02
      </span>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-2">
        {/* Collage */}
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden border border-cosmic-line">
            <Image
              src="/lookbook/story-craft.jpg"
              alt="Artisan hands stitching gold embroidery onto a black kufi cap"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* overlapping portrait */}
          <div className="absolute -bottom-10 -right-2 hidden w-44 overflow-hidden border border-gold/40 shadow-2xl sm:block lg:-right-8 lg:w-56">
            <div className="relative aspect-[3/4]">
              <Image
                src="/lookbook/lb-kente-man.png"
                alt="Man wearing a black and gold kente kufi with matching stole"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          </div>
          {/* caption chip */}
          <div className="absolute left-5 top-5 flex items-center gap-2.5 bg-cosmic/80 px-4 py-2 backdrop-blur">
            <Sparkle className="size-3 text-gold" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-soft">
              Lagos Atelier — 2026
            </span>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow index="02" label="Our Heritage" />
            <h2 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.02] text-cream">
              From Lagos hands to <span className="italic text-gold">your crown</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-cream/75">
              <p>
                Your grandfather called it fila. Your grandmother tied hers into
                a gele fit for Sunday best. For centuries the kufi has marked
                moments that mattered — weddings, naming days, the first prayer
                of the year. We grew up watching our people take it off at the
                door, and put it back on like armor.
              </p>
              <p>
                Kúfí Noir carries that ritual across the water. Every cap is cut
                in our Lagos atelier from black wool and velvet, then finished
                by hand with celestial gold — pendants, chains, and emblems cast
                by jewellers who learned their trade at the bench, not a
                factory line. No two leave the workshop alike.
              </p>
              <p>
                And we pay our 38 artisans twice the market rate, because
                heritage should enrich the hands that hold it. When you wear
                one of our crowns, you&apos;re not wearing a callback — you&apos;re
                wearing the source.
              </p>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-px border border-cosmic-line bg-cosmic-line sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-cosmic-soft px-5 py-5">
                  <dt className="order-2 mt-1.5 block text-[10px] uppercase leading-snug tracking-[0.18em] text-muted-foreground">
                    {s.label}
                  </dt>
                  <dd className="order-1 font-serif text-2xl text-gold sm:text-[1.7rem]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.28}>
            <a
              href="#lookbook"
              className="group mt-10 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
            >
              See it worn
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Community voices ──────────────────────────────── */

const VOICES = [
  {
    quote:
      "The Nefertíti kufi is a whole conversation starter. Wore it to a day party in Atlanta and got stopped five times before I hit the bar.",
    name: "Amara J.",
    city: "Atlanta",
    piece: "Nefertíti Kufi",
  },
  {
    quote:
      "Finally headwear that carries our history without shouting. The goldwork is unreal up close — you can feel it was done by hand.",
    name: "Kwame A.",
    city: "London",
    piece: "Obá Emblem Cap",
  },
  {
    quote:
      "Ordered one for my dad's 60th, ended up keeping it for myself. It hits different when the crown is actually yours. He got his own.",
    name: "Nia W.",
    city: "Toronto",
    piece: "Àdé Royal Crown",
  },
];

export function Voices() {
  return (
    <section id="voices" className="relative bg-cosmic py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <Reveal className="mb-14 text-center">
          <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
            <Sparkle className="size-3" />
            03 — Voices from the line
            <Sparkle className="size-3" />
          </p>
          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.02] text-cream">
            Crowned in <span className="italic text-gold">your city</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {VOICES.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col border border-cosmic-line bg-cosmic-soft p-8 transition-colors duration-500 hover:border-gold/40">
                <div
                  aria-label="Five star rating"
                  className="flex items-center gap-1.5 text-gold"
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Sparkle key={s} className="size-3" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1">
                  <p className="font-serif text-lg italic leading-relaxed text-cream/90">
                    &ldquo;{v.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-7 border-t border-cosmic-line pt-5">
                  <p className="text-sm font-semibold tracking-wide text-cream">
                    {v.name}
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      — {v.city}
                    </span>
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/80">
                    <Sparkles className="size-3" />
                    Wears the {v.piece}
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
