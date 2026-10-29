"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Eyebrow, Reveal, Sparkle } from "./ui";

const STATS = [
  { value: "37", label: "Years of crafting crowns" },
  { value: "2", label: "Generations of creativity" },
  { value: "1", label: "Enduring legacy" },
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
              The Okrika Atelier — Rivers State
            </span>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow index="02" label="Our Heritage" />
            <h2 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.02] text-cream">
              Rooted in Culture.{" "}
              <span className="italic text-gold">Crafted for Presence.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-cream/75">
              <p>
                Imperial Treasures is built on a legacy of craftsmanship,
                cultural heritage, and creativity, with roots in Okrika,
                Rivers State, Nigeria. What began with the vision and expertise
                of a master craftsman continues to evolve, preserving
                traditional knowledge while embracing a global vision.
              </p>
              <p>
                From royal crowns and traditional headgears to ceremonial
                staffs and distinctive accessories, we create exceptional
                pieces inspired by culture, individuality, and timeless
                craftsmanship. Every creation reflects our commitment to
                quality, detail, and the art of making pieces that command
                presence.
              </p>
              <p>
                Our vision extends beyond borders, bringing the richness of
                African craftsmanship to Nigeria, across Africa, and the
                world. Through every creation, we honour our heritage,
                celebrate our artistry, and build a legacy that transcends
                generations.
              </p>
            </div>
          </Reveal>

          {/* Founder signature — two generations, one house */}
          <Reveal delay={0.16}>
              <div className="mt-8 flex items-start gap-4 border-l-2 border-gold/40 pl-5">
                <Sparkle className="mt-1.5 size-3 shrink-0 text-gold" />
                <div>
                  <p className="font-serif text-[15px] italic leading-relaxed text-cream/85">
                    Founded by master craftsman Kobiri Adoki — carried forward
                    today by his son, Victory Kobiri Adoki Jr.
                  </p>
                  <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.3em] text-gold/80">
                    Two generations, one house
                  </p>
                </div>
              </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-3 gap-px border border-cosmic-line bg-cosmic-line">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col bg-cosmic-soft px-4 py-5 sm:px-5">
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
      "The Sovereign Adé is a whole conversation starter. Wore it to a day party in Atlanta and got stopped five times before I hit the bar.",
    name: "Amara J.",
    city: "Atlanta",
    piece: "Sovereign Adé",
  },
  {
    quote:
      "Finally headwear that carries our history without shouting. The beadwork is unreal up close — you can feel it was done by hand.",
    name: "Kwame A.",
    city: "London",
    piece: "Coral Rite Crown",
  },
  {
    quote:
      "Ordered one for my dad's 60th, ended up keeping it for myself. It hits different when the crown is actually yours. He got his own.",
    name: "Nia W.",
    city: "Toronto",
    piece: "Crimson Regalia Adé",
  },
];

const COMMUNITY = [
  {
    img: "/community/set-02.jpg",
    caption: "The Oba — in gold",
    alt: "Traditional ruler in a golden beaded crown and black-and-gold embroidered robe with coral bead necklaces at an outdoor gathering",
    span: "lg:col-span-7",
  },
  {
    img: "/community/set-04.jpg",
    caption: "Throne room — red regalia",
    alt: "Traditional ruler standing in a palace throne room wearing a red and gold beaded crown with coral beads",
    span: "lg:col-span-5",
  },
  {
    img: "/community/set-01.jpg",
    caption: "Royal father — seated",
    alt: "Elder traditional ruler seated in red and gold robes wearing a purple and gold beaded crown",
    span: "lg:col-span-5",
  },
  {
    img: "/community/set-03.jpg",
    caption: "King & queen — coral rite",
    alt: "King in white robes with a gold beaded crown and queen in coral red attire seated together at a ceremony",
    span: "lg:col-span-7",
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

        {/* ── The community — first set ── */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
          {COMMUNITY.map((c, i) => (
            <Reveal
              key={c.img}
              delay={i * 0.08}
              className={c.span ?? "lg:col-span-6"}
            >
              <figure className="group relative h-56 overflow-hidden border border-cosmic-line sm:h-72 lg:h-[420px]">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cosmic/85 via-transparent to-cosmic/20"
                />
                <span
                  aria-hidden
                  className="absolute right-4 top-3 font-serif text-2xl italic text-cream/40"
                >
                  0{i + 1}
                </span>
                <figcaption className="absolute bottom-4 left-4 flex items-center gap-2.5 bg-cosmic/70 px-3.5 py-2 backdrop-blur">
                  <Sparkle className="size-3 shrink-0 text-gold" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-soft">
                    {c.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mb-16 flex justify-center">
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            Set 01 — the crowns in the wild
            <span className="h-px w-10 bg-gold/40" aria-hidden />
            more from the community soon
          </p>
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
