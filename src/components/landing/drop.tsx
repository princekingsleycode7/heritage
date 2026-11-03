"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { Eyebrow, Reveal } from "./ui";
import { ProductCard } from "./product-card";

export function Drop({ products }: { products: Product[] }) {
  const FEATURED = products.slice(0, 4);
  const N = products.length;
  return (
    <section id="drop" className="relative bg-cosmic py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow index="01" label="The Drop" />
            <h2 className="mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] text-cream">
              This season&apos;s <span className="italic text-gold">crowns</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="pb-2">
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Each piece is cut and finished by hand. When it&apos;s gone, it&apos;s
              history — we don&apos;t restock one-of-ones.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Footer row */}
        <Reveal delay={0.1} className="mt-16 flex flex-col items-center gap-3">
          <Link
            href="/shop"
            className="group flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
          >
            Browse the full collection
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
          </Link>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            The Imperial Register — {N} crowns, men only, one of each
          </p>
        </Reveal>
      </div>
    </section>
  );
}
