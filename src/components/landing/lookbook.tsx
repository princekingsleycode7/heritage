"use client";

import Image from "next/image";
import { Eyebrow, Reveal } from "./ui";

const SHOTS = [
  {
    img: "/lookbook/lb-woman.jpg",
    title: "Nefertíti Drape",
    place: "Atlanta, GA",
    tall: true,
  },
  {
    img: "/lookbook/lb-kente-man.png",
    title: "Kente Portrait",
    place: "Accra → New York",
    tall: true,
  },
  {
    img: "/products/sankofa-crown.jpg",
    title: "Sankofa, Starfield",
    place: "Studio — FW26",
    tall: false,
  },
  {
    img: "/products/oba-emblem.jpg",
    title: "The Obá Court",
    place: "Okrika Atelier",
    tall: false,
  },
  {
    img: "/lookbook/story-craft.jpg",
    title: "Gold in Hand",
    place: "Rivers State, NG",
    tall: false,
  },
];

export function Lookbook() {
  return (
    <section id="lookbook" className="relative bg-cosmic py-24 sm:py-32">
      <div className="mx-auto mb-12 flex max-w-[1500px] flex-wrap items-end justify-between gap-6 px-6 sm:px-10">
        <Reveal>
          <Eyebrow index="04" label="Lookbook" />
          <h2 className="mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] text-cream">
            Kings &amp; queens of the <span className="italic text-gold">diaspora</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="pb-2">
          <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            FW26 — shot on the community
          </p>
        </Reveal>
      </div>

      {/* Horizontal scroll rail */}
      <Reveal delay={0.1}>
        <div
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 sm:px-10"
          role="list"
          aria-label="Lookbook gallery"
        >
          {SHOTS.map((shot) => (
            <figure
              key={shot.title}
              role="listitem"
              className="group relative w-[78vw] shrink-0 snap-start overflow-hidden border border-cosmic-line bg-cosmic-soft sm:w-[420px]"
            >
              <div
                className={`relative ${shot.tall ? "aspect-[3/4]" : "aspect-square"}`}
              >
                <Image
                  src={shot.img}
                  alt={`${shot.title} — ${shot.place}`}
                  fill
                  sizes="(min-width: 640px) 420px, 78vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic/90 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                {/* caption */}
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-serif text-xl italic text-gold-soft">
                      {shot.title}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-cream/70">
                      {shot.place}
                    </p>
                  </div>
                  <span className="mb-1 hidden h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-16 sm:block" />
                </figcaption>
              </div>
            </figure>
          ))}

          {/* End card */}
          <a
            href="#drop"
            className="group relative flex w-[78vw] shrink-0 snap-start items-center justify-center border border-gold/40 bg-cosmic-soft transition-colors hover:bg-gold/10 sm:w-[420px]"
            aria-label="Shop the pieces from the lookbook"
          >
            <div className="text-center">
              <p className="font-serif text-3xl italic text-gold">Shop the rail</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.35em] text-cream/70">
                Every look is live
              </p>
            </div>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
