"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Crown } from "lucide-react";
import { ROYALS } from "@/lib/royals";
import { Reveal, Sparkle } from "./ui";

/* ══════════════════════════════════════════════════════════════════
   ROYAL HISTORY — the house showcase.
   The people we crown are not clients; they are the living showcase
   of the house. One full-view panel per legend: the pictures tell the
   story, a subtitle gives the insight, and "read the story" opens the
   page devoted to that figure alone. Sits before Heritage, high in the
   page flow — the proof of the house, early.
   ══════════════════════════════════════════════════════════════════ */

function ShowcasePanel({ story }: { story: (typeof ROYALS)[number] }) {
  const [lead, secondary] = story.showcase;
  const ghost = story.kingdom.split(" ")[0]; // "Opobo"
  const ambience = story.ambience ?? {
    primary: "rgba(94,52,150,0.16)",
    secondary: "rgba(212,177,106,0.09)",
  };

  return (
    <article className="relative flex min-h-svh items-center overflow-hidden bg-black py-20 sm:py-24">
      {/* ambience tint — the colours of the crown itself */}
      <div aria-hidden className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(75% 60% at 18% 78%, ${ambience.primary}, transparent 64%)` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(55% 45% at 86% 16%, ${ambience.secondary}, transparent 60%)` }}
        />
      </div>

      {/* ghost kingdom name behind everything */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[4vw] left-0 select-none whitespace-nowrap font-serif text-[24vw] font-medium italic leading-none text-cream/[0.035]"
      >
        {ghost}
      </span>

      <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* ── the pictures — they tell the story ── */}
        <div className="relative order-1 lg:col-span-7">
          <div className="relative lg:h-[70svh]">
            {/* hairline frame echo behind the lead picture — desktop only */}
            <div
              aria-hidden
              className="absolute -left-3 top-3 hidden h-full w-[58%] border border-gold/25 lg:block"
            />

            {/* lead picture — the crown in profile. Stacked on mobile,
                overlapping collage on desktop. */}
            <Reveal className="relative aspect-[4/5] w-full sm:aspect-[3/4] lg:absolute lg:left-0 lg:top-0 lg:aspect-auto lg:h-full lg:w-[58%]">
              <figure className="group relative h-full w-full overflow-hidden border border-cosmic-line">
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, 92vw"
                  priority={false}
                  style={lead.pos ? { objectPosition: lead.pos } : undefined}
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-start gap-2.5 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <Sparkle className="mt-0.5 size-3 shrink-0 text-gold" />
                  <span className="text-[9.5px] font-medium uppercase leading-relaxed tracking-[0.2em] text-cream/90 sm:text-[10.5px]">
                    {lead.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* secondary picture — the moment, overlapping on desktop */}
            <Reveal
              delay={0.16}
              className="relative ml-auto mt-4 aspect-square w-full max-w-[420px] sm:max-w-[380px] lg:absolute lg:bottom-[6%] lg:right-0 lg:mt-0 lg:w-[42%] lg:max-w-none"
            >
              <figure className="group relative h-full w-full overflow-hidden border border-cosmic-line shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                <Image
                  src={secondary.src}
                  alt={secondary.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 380px, 92vw"
                  style={secondary.pos ? { objectPosition: secondary.pos } : undefined}
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <span className="text-[9.5px] font-medium uppercase leading-relaxed tracking-[0.2em] text-cream/90 sm:text-[10px]">
                    {secondary.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* story numeral — floated beside the collage */}
            <span
              aria-hidden
              className="absolute -top-7 right-1 hidden font-serif text-[7rem] italic leading-none text-gold/25 md:block"
            >
              {story.number}
            </span>
          </div>
        </div>

        {/* ── the words — insight, not narration ── */}
        <div className="order-2 lg:col-span-5 lg:pl-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em] text-gold">
              <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
              Our Legacy — {story.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 inline-flex items-center gap-2.5 bg-gold px-4 py-2">
              <Crown className="size-3.5 text-ink" strokeWidth={2.2} />
              <span className="text-[9.5px] font-bold uppercase tracking-[0.3em] text-ink sm:text-[10.5px]">
                {story.badge}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <h2 className="mt-7 font-serif text-[clamp(2.1rem,4.2vw,3.7rem)] font-medium leading-[1.05] text-cream">
              {story.headline.split(story.headlineAccent)[0]}
              <span className="italic text-gold">{story.headlineAccent}</span>
              {story.headline.split(story.headlineAccent)[1]}
            </h2>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-6 max-w-xl border-l-2 border-gold/50 pl-4 font-serif text-[15px] italic leading-relaxed text-gold-soft sm:text-base">
              {story.standfirst}
            </p>
            <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-cream/70">
              {story.lead}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span>{story.year}</span>
              <span aria-hidden className="text-gold/50">·</span>
              <span>{story.kingdom}</span>
              <span aria-hidden className="text-gold/50">·</span>
              <span>Custom commission</span>
            </p>

            <Link
              href={`/royal-history/${story.slug}`}
              className="group mt-8 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
            >
              Read the story
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export function RoyalHistory() {
  return (
    <section
      id="royal-history"
      aria-label="Royal History — the house showcase, the figures we have crowned"
      className="relative scroll-mt-16 border-y border-cosmic-line"
    >
      <h2 className="sr-only">Royal History — the house showcase</h2>
      {/* top meta strip, in the language of the rest of the house */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 pt-6 sm:px-10">
        <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold/80">
          Royal History
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.4em] text-muted-foreground sm:block">
          The crowns we made for legends
        </span>
      </div>
      {ROYALS.map((story) => (
        <ShowcasePanel key={story.slug} story={story} />
      ))}
    </section>
  );
}
