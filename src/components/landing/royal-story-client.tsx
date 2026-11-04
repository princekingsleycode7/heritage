"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Crown, Landmark } from "lucide-react";
import { ROYALS, type RoyalStory } from "@/lib/royals";
import { waCommission } from "@/lib/contact";
import { Reveal, Sparkle } from "./ui";

/* ══════════════════════════════════════════════════════════════════
   ROYAL STORY — the full page devoted to one figure of the showcase.
   Picture-led editorial: full-bleed hero, the film, the chapters,
   the gallery, the piece, the credits.
   ══════════════════════════════════════════════════════════════════ */

function CaptionChip({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="absolute inset-x-0 bottom-0 flex items-start gap-2.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 sm:p-5">
      <Sparkle className="mt-0.5 size-3 shrink-0 text-gold" />
      <span className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-cream/90 sm:text-[11px]">
        {children}
      </span>
    </figcaption>
  );
}

export function RoyalStoryView({ story }: { story: RoyalStory }) {
  const heroTint = story.ambience?.primary ?? "rgba(94,52,150,0.18)";
  return (
    <main className="flex-1 pb-24">
      {/* ── full-bleed hero: the throne, the seal, the orb ── */}
      <section className="relative h-[86svh] min-h-[540px] overflow-hidden">
        <Image
          src={story.hero.src}
          alt={story.hero.alt}
          fill
          priority
          sizes="100vw"
          style={story.hero.pos ? { objectPosition: story.hero.pos } : undefined}
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/45" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: `radial-gradient(70% 50% at 50% 100%, ${heroTint}, transparent 70%)` }}
        />

        {/* back to the showcase */}
        <Link
          href="/#royal-history"
          className="group absolute left-6 top-24 z-10 inline-flex items-center gap-2.5 border border-cream/15 bg-black/40 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.3em] text-cream/85 backdrop-blur transition-colors hover:border-gold/50 hover:text-gold sm:left-10"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
          Royal History
        </Link>

        <div className="absolute inset-x-0 bottom-0 z-[1]">
          <div className="mx-auto max-w-[1500px] px-6 pb-12 sm:px-10 sm:pb-16">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.45em] text-gold">
                <Sparkle className="size-3" />
                {story.title}
              </p>
              <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[1.02] text-cream">
                {story.name}
              </h1>
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[10.5px] uppercase tracking-[0.28em] text-cream/70">
                <span className="inline-flex items-center gap-2">
                  <Landmark className="size-3.5 text-gold" strokeWidth={1.6} />
                  {story.kingdom}
                </span>
                <span aria-hidden className="text-gold/50">·</span>
                <span>{story.year}</span>
                <span aria-hidden className="text-gold/50">·</span>
                <span>Custom commission</span>
              </p>
            </Reveal>
          </div>
        </div>

        {/* what you are looking at */}
        <p className="absolute bottom-6 right-6 z-[1] hidden max-w-xs text-right text-[10px] font-medium uppercase leading-relaxed tracking-[0.2em] text-cream/75 sm:right-10 sm:block">
          {story.hero.caption}
        </p>
      </section>

      {/* ── opening words ── */}
      <section className="relative bg-cosmic py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <div className="mx-auto inline-flex items-center gap-2.5 bg-gold px-4 py-2">
              <Crown className="size-3.5 text-ink" strokeWidth={2.2} />
              <span className="text-[9.5px] font-bold uppercase tracking-[0.3em] text-ink sm:text-[10.5px]">
                {story.badge}
              </span>
            </div>
            <h2 className="mt-8 font-serif text-[clamp(1.9rem,3.8vw,3.2rem)] font-medium leading-[1.08] text-cream">
              {story.headline.split(story.headlineAccent)[0]}
              <span className="italic text-gold">{story.headlineAccent}</span>
              {story.headline.split(story.headlineAccent)[1]}
            </h2>
            <p className="mx-auto mt-7 max-w-xl border-y border-gold/25 py-6 font-serif text-lg italic leading-relaxed text-gold-soft sm:text-xl">
              {story.standfirst}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── the film ── */}
      {story.video && (
        <section className="relative bg-black pb-20 sm:pb-28">
          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <Reveal>
              <div className="relative aspect-video overflow-hidden border border-cosmic-line shadow-[0_50px_120px_-40px_rgba(0,0,0,1)]">
                <video
                  src={story.video.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                  aria-label={story.video.caption}
                />
              </div>
              <p className="mt-4 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                <Sparkle className="size-3 text-gold" />
                {story.video.caption}
                <Sparkle className="size-3 text-gold" />
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── the chapters ── */}
      <section className="relative border-t border-cosmic-line bg-cosmic py-20 sm:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          {story.chapters.map((chapter, ci) => (
            <div
              key={chapter.heading}
              className={`grid grid-cols-1 gap-10 lg:grid-cols-12 ${
                ci > 0 ? "mt-20 border-t border-cosmic-line pt-20 sm:mt-24 sm:pt-24" : ""
              }`}
            >
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="font-serif text-5xl italic leading-none text-gold/30">
                    {String(ci + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-[clamp(1.7rem,2.6vw,2.4rem)] font-medium leading-tight text-cream">
                    {chapter.heading}
                  </h3>
                </Reveal>
              </div>
              <div className="space-y-6 lg:col-span-7 lg:col-start-6">
                {chapter.paragraphs.map((p, pi) => (
                  <Reveal key={pi} delay={0.08 * pi}>
                    <p
                      className={`leading-[1.9] text-cream/78 text-[15.5px] sm:text-[17px] ${
                        pi === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[3.4em] first-letter:leading-[0.85] first-letter:text-gold"
                          : ""
                      }`}
                    >
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── the gallery ── */}
      <section className="relative border-t border-cosmic-line bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {story.gallery.slice(0, 2).map((pic, i) => (
              <Reveal key={pic.src + i} delay={i * 0.1}>
                <figure className="group relative aspect-[4/5] overflow-hidden border border-cosmic-line sm:aspect-[5/5]">
                  <Image
                    src={pic.src}
                    alt={pic.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    style={pic.pos ? { objectPosition: pic.pos } : undefined}
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <CaptionChip>{pic.caption}</CaptionChip>
                </figure>
              </Reveal>
            ))}
          </div>
          {story.gallery[2] && (
            <Reveal delay={0.12} className="mt-5">
              <figure className="group relative aspect-[16/9] overflow-hidden border border-cosmic-line sm:aspect-[21/9]">
                <Image
                  src={story.gallery[2].src}
                  alt={story.gallery[2].alt}
                  fill
                  sizes="100vw"
                  style={
                    story.gallery[2].pos ? { objectPosition: story.gallery[2].pos } : undefined
                  }
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
                <CaptionChip>{story.gallery[2].caption}</CaptionChip>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── the piece + credits ── */}
      <section className="relative border-t border-cosmic-line bg-cosmic py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
              <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
              The Piece
            </p>
            <h3 className="mt-5 font-serif text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.05] text-cream">
              {story.piece.name}
            </h3>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.9] text-cream/72">
              {story.piece.description}
            </p>
            <a
              href={waCommission}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright"
            >
              Commission your crown
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
              <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
              Credits
            </p>
            <dl className="mt-6 space-y-5 border-t border-cosmic-line pt-6">
              {story.credits.map((c) => (
                <div key={c.label} className="grid grid-cols-[90px_1fr] gap-4 sm:grid-cols-[130px_1fr]">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    {c.label}
                  </dt>
                  <dd className="font-serif text-[14.5px] italic leading-relaxed text-cream/88">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 border-l-2 border-gold/40 pl-4 text-[11px] leading-relaxed tracking-wide text-cream/55">
              {story.seoCaption}
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export function RoyalStoryClient({ slug }: { slug: string }) {
  const story = ROYALS.find((r) => r.slug === slug);
  if (!story) return null;
  return <RoyalStoryView story={story} />;
}
