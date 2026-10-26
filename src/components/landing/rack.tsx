"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useBag } from "@/lib/bag-store";
import { Sparkle } from "./ui";

type RackPiece = {
  id: string;
  name: string;
  lineage: string;
  price: number;
  img: string;
  alt: string;
};

const PIECES: RackPiece[] = [
  {
    id: "nefertiti",
    name: "Nefertíti Kufi",
    lineage: "Black wool — gold pendant drape",
    price: 185,
    img: "/products/nefertiti-kufi.jpg",
    alt: "Black wool kufi with gold Nefertiti pendant and draped gold chains on a gold stand",
  },
  {
    id: "zuri",
    name: "Zùrì Velvet Kufi",
    lineage: "Black velvet — gold crescent brooch",
    price: 158,
    img: "/products/zuri-velvet.jpg",
    alt: "Black velvet dome kufi with a polished gold crescent-moon brooch and embroidered bands",
  },
  {
    id: "ade-royal",
    name: "Àdé Royal Crown",
    lineage: "Brushed twill — crowned gold crest",
    price: 165,
    img: "/products/ade-royal.jpg",
    alt: "Black cap with ornate metallic gold royal crown emblem on a dark stone pedestal",
  },
  {
    id: "iyawo",
    name: "Ìyàwó Ivory Lace",
    lineage: "Ivory lace — gold thread stitch",
    price: 172,
    img: "/products/iyawo-ivory.jpg",
    alt: "Ivory lace kufi with gold thread stitching displayed on a black velvet bust",
  },
  {
    id: "sankofa",
    name: "Sankofa Wide Crown",
    lineage: "Black felt — chain brim, bird pin",
    price: 175,
    img: "/products/sankofa-crown.jpg",
    alt: "Black wide-brim felt crown with gold chain and sankofa bird pin on a velvet bust",
  },
  {
    id: "osun",
    name: "Ọ̀ṣun Bronze Weave",
    lineage: "Bronze weave — cowrie detail",
    price: 168,
    img: "/products/osun-bronze.jpg",
    alt: "Bronze and black woven pattern kufi with cowrie-shell detail on an antique brass stand",
  },
  {
    id: "oba",
    name: "Obá Emblem Cap",
    lineage: "Black velvet — laurel plaque",
    price: 195,
    img: "/products/oba-emblem.jpg",
    alt: "Black velvet cap with gold laurel Oba emblem and chain fringe on an antique gold stand",
  },
];

const N = PIECES.length;

/* Intro (0 → INTRO_END) dissolves while the camera dollies in; the rail then
   slides across the remaining timeline so each piece lands dead-centre. */
const INTRO_END = 0.16;

function RackItem({
  piece,
  index,
  active,
}: {
  piece: RackPiece;
  index: number;
  active: boolean;
}) {
  return (
    <div
      data-rack-item
      className="relative w-[min(64vw,300px)] shrink-0 md:w-[clamp(240px,24vw,360px)]"
    >
      {/* hanging wire from the rail */}
      <div
        aria-hidden
        className={`mx-auto w-px bg-gradient-to-b from-gold/50 to-gold/10 transition-all duration-700 ${
          active ? "h-12 opacity-100 md:h-14" : "h-8 opacity-40"
        }`}
      />

      {/* piece card */}
      <div
        className={`relative aspect-[4/5] overflow-hidden border bg-cosmic-soft transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? "scale-100 border-gold/60 opacity-100 shadow-[0_30px_80px_-20px_rgba(212,177,106,0.28)]"
            : "scale-[0.86] border-cosmic-line opacity-40 brightness-[0.65] blur-[2px]"
        }`}
      >
        <Image
          src={piece.img}
          alt={piece.alt}
          fill
          sizes="(min-width: 768px) 26vw, 64vw"
          className="object-cover"
        />
        <span
          aria-hidden
          className={`pointer-events-none absolute right-3 top-1 font-serif text-5xl italic transition-colors duration-700 ${
            active ? "text-gold/30" : "text-cream/10"
          }`}
        >
          {index + 1}
        </span>
      </div>

      {/* studio floor shadow */}
      <div
        aria-hidden
        className={`mx-auto mt-3 h-5 w-2/3 rounded-[100%] bg-black/70 blur-md transition-opacity duration-700 ${
          active ? "opacity-80" : "opacity-25"
        }`}
      />

      {/* gold name chip — active piece only */}
      <div
        className={`pointer-events-none absolute left-1/2 top-[calc(100%-2rem)] z-20 -translate-x-1/2 transition-all duration-500 ${
          active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 whitespace-nowrap bg-gold px-4 py-2">
          <Sparkle className="size-3 shrink-0 text-ink" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-ink md:text-[11px] md:tracking-[0.3em]">
            {piece.name}
          </span>
          <span className="text-[10px] font-semibold text-ink/70 md:text-[11px]">
            ${piece.price}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CrownRack() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const { toast } = useToast();
  const addToBag = useBag((s) => s.addToBag);

  const handleAdd = useCallback(() => {
    const piece = PIECES[activeRef.current];
    addToBag(piece.name);
    toast({
      title: "Added to your bag",
      description: `${piece.name} — $${piece.price}. The crown fits.`,
    });
  }, [addToBag, toast]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const scene = sceneRef.current;
    const intro = introRef.current;
    const track = trackRef.current;
    if (!section || !scene || !intro || !track) return;

    /* Distance between two neighbouring pieces — measured, so any
       responsive width / gap stays pixel-exact. */
    const step = () => {
      const items = track.querySelectorAll<HTMLElement>("[data-rack-item]");
      if (items.length < 2) return 0;
      return items[1].offsetLeft - items[0].offsetLeft;
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerWidth < 768 ? 230 : 280}%`,
          pin: true,
          scrub: 1, // catch-up lag = the buttery, weighted feel
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const rackP = Math.min(
              1,
              Math.max(0, (p - INTRO_END) / (1 - INTRO_END))
            );
            const idx = Math.round(rackP * (N - 1));
            if (idx !== activeRef.current) {
              activeRef.current = idx;
              setActive(idx);
            }
          },
        },
      });

      /* 1 — intro veil dissolves */
      tl.to(
        intro,
        { autoAlpha: 0, filter: "blur(12px)", scale: 1.06, duration: INTRO_END },
        0
      );

      /* 2 — dolly: the studio resolves from wide + soft to sharp */
      tl.fromTo(
        scene,
        { scale: 1.15, filter: "blur(14px)" },
        { scale: 1, filter: "blur(0px)", duration: INTRO_END + 0.04 },
        0
      );

      /* 3 — the rail slides: piece i centres exactly at p = INTRO_END + rackP */
      tl.to(
        track,
        { x: () => -step() * (N - 1), duration: 1 - INTRO_END },
        INTRO_END
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="rack"
      ref={sectionRef}
      aria-label="The Crown Rack — every cap on one rail"
      className="relative h-svh overflow-hidden bg-cosmic"
    >
      {/* studio ambience */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_118%,rgba(212,177,106,0.14),transparent_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cosmic-soft/70 to-transparent" />
      </div>

      {/* giant ghost headline behind the rail */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[13%] z-0 select-none text-center font-serif leading-[0.82] text-[#181c27]"
      >
        <span className="block text-[clamp(4.5rem,16vw,14rem)] font-medium tracking-[-0.02em]">
          crown
        </span>
        <span className="-mt-[1.5vw] block text-[clamp(4.5rem,16vw,14rem)] font-medium italic tracking-[-0.02em]">
          rack
        </span>
      </div>

      {/* top meta */}
      <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-24 sm:px-10 sm:pt-28">
        <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold/80">
          The Crown Rack
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.4em] text-muted-foreground sm:block">
          Seven pieces — one rail
        </span>
      </div>

      {/* ── the scene: rail + hanging pieces (dolly target) ── */}
      <div ref={sceneRef} className="absolute inset-0 z-10 will-change-transform">
        {/* rail */}
        <div
          aria-hidden
          className="absolute left-[3%] right-[3%] top-[36%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent md:top-[30%]"
        />
        <div
          aria-hidden
          className="absolute left-[3%] top-[36%] hidden h-20 w-px bg-gradient-to-b from-gold/30 to-transparent sm:block md:top-[30%]"
        />
        <div
          aria-hidden
          className="absolute right-[3%] top-[36%] hidden h-20 w-px bg-gradient-to-b from-gold/30 to-transparent sm:block md:top-[30%]"
        />

        {/* sliding track */}
        <div
          ref={trackRef}
          className="absolute left-0 top-[36%] flex w-max items-start gap-[9vw] pl-[calc(50vw-min(32vw,150px))] pr-[calc(50vw-min(32vw,150px))] will-change-transform md:top-[30%] md:gap-[6vw] md:pl-[calc(50vw-clamp(120px,12vw,180px))] md:pr-[calc(50vw-clamp(120px,12vw,180px))]"
        >
          {PIECES.map((piece, i) => (
            <RackItem
              key={piece.id}
              piece={piece}
              index={i}
              active={i === active}
            />
          ))}
        </div>
      </div>

      {/* ── intro veil (dissolves on entry) ── */}
      <div
        ref={introRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-cosmic/60 px-6 text-center"
      >
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.5em] text-gold">
          Curated archive — Lagos
        </p>
        <h2 className="font-serif text-[clamp(3rem,9vw,7.5rem)] font-medium leading-[0.9] text-cream">
          The Crown <span className="italic text-gold">Rack</span>
        </h2>
        <div className="mt-7 flex items-center gap-3 bg-gold px-5 py-2.5">
          <Sparkle className="size-3.5 text-ink" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink md:text-[11px]">
            Every cap we make — FW26
          </span>
        </div>
        <p className="mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          Scroll to walk the rail
          <ArrowDown className="size-3.5 animate-bounce" />
        </p>
      </div>

      {/* ── control bar ── */}
      <div className="absolute inset-x-0 bottom-0 z-30 border-t border-cosmic-line bg-cosmic/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto_1fr] items-stretch gap-2 px-3 py-3 sm:gap-4 sm:px-8">
          <button
            onClick={handleAdd}
            aria-label={`Add ${PIECES[active].name} to bag — $${PIECES[active].price}`}
            className="group flex items-center justify-center gap-2.5 bg-gold px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-gold-bright sm:w-fit sm:justify-self-start sm:px-6 sm:text-[11px] sm:tracking-[0.3em]"
          >
            <Plus
              className="size-4 transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={2.5}
            />
            <span className="hidden sm:inline">Add to bag</span>
            <span className="sm:hidden">Add</span>
          </button>

          {/* rolling counter */}
          <div
            aria-label={`Piece ${active + 1} of ${N}`}
            className="flex items-center gap-2.5 px-2 text-[12px] tracking-[0.25em] text-muted-foreground"
          >
            <span className="inline-flex h-[1.5em] flex-col overflow-hidden font-serif text-base leading-[1.5] text-gold">
              <span
                className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateY(-${active * 1.5}em)` }}
              >
                {PIECES.map((_, i) => (
                  <span key={i} className="flex h-[1.5em] items-center">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ))}
              </span>
            </span>
            <span aria-hidden>—</span>
            <span>{String(N).padStart(2, "0")}</span>
          </div>

          <a
            href="#drop"
            className="flex items-center justify-center gap-2 border border-gold/40 px-4 py-3.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold/10 sm:w-fit sm:justify-self-end sm:px-6 sm:text-[11px] sm:tracking-[0.3em]"
          >
            <span className="hidden sm:inline">View piece</span>
            <span className="sm:hidden">View</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
