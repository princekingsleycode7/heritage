"use client";

import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useBag } from "@/lib/bag-store";
import { Eyebrow, Reveal } from "./ui";

type Product = {
  id: string;
  name: string;
  lineage: string;
  price: number;
  img: string;
  badge?: string;
  soldOut?: boolean;
  alt: string;
};

const PRODUCTS: Product[] = [
  {
    id: "nefertiti",
    name: "Nefertíti Kufi",
    lineage: "Black wool — gold pendant & chain drape",
    price: 185,
    img: "/products/nefertiti-kufi.jpg",
    badge: "1 of 1",
    alt: "Black wool kufi with gold Nefertiti pendant and draped gold chains on a gold stand",
  },
  {
    id: "ade-royal",
    name: "Àdé Royal Crown",
    lineage: "Brushed twill — crowned gold crest",
    price: 165,
    img: "/products/ade-royal.jpg",
    badge: "New",
    alt: "Black cap with ornate metallic gold royal crown emblem on a dark stone pedestal",
  },
  {
    id: "sankofa",
    name: "Sankofa Wide Crown",
    lineage: "Black felt — chain brim, gold bird pin",
    price: 175,
    img: "/products/sankofa-crown.jpg",
    alt: "Black wide-brim felt crown with gold chain and sankofa bird pin on a velvet bust",
  },
  {
    id: "oba",
    name: "Obá Emblem Cap",
    lineage: "Black velvet — laurel plaque, fringe",
    price: 195,
    img: "/products/oba-emblem.jpg",
    badge: "Low stock",
    alt: "Black velvet cap with gold laurel Oba emblem and chain fringe on an antique gold stand",
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { toast } = useToast();
  const addToBag = useBag((s) => s.addToBag);

  const handleAdd = () => {
    if (product.soldOut) return;
    addToBag(product.name);
    toast({
      title: "Added to your bag",
      description: `${product.name} — $${product.price}. The crown fits.`,
    });
  };

  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group relative"
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden border border-cosmic-line bg-cosmic-soft">
          <Image
            src={product.img}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-ink">
              {product.badge}
            </span>
          )}

          {/* Quick add */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full p-3 transition-transform duration-400 ease-out group-hover:translate-y-0 max-md:translate-y-0">
            <button
              onClick={handleAdd}
              disabled={product.soldOut}
              aria-label={`Add ${product.name} to bag — $${product.price}`}
              className="flex w-full items-center justify-center gap-2 bg-cream/95 py-3.5 text-[12px] font-bold uppercase tracking-[0.25em] text-ink backdrop-blur transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus className="size-4" strokeWidth={2.5} />
              {product.soldOut ? "Sold out" : `Add to bag — $${product.price}`}
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-start justify-between gap-4 pt-4">
          <div>
            <h3 className="font-serif text-xl text-cream transition-colors group-hover:text-gold">
              {product.name}
            </h3>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {product.lineage}
            </p>
          </div>
          <p className="font-serif text-lg text-gold">${product.price}</p>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Drop() {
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
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Footer row */}
        <Reveal delay={0.1} className="mt-16 flex justify-center">
          <a
            href="#lookbook"
            className="group flex items-center gap-3 border-b border-gold/50 pb-2 text-[12px] font-medium uppercase tracking-[0.35em] text-gold transition-colors hover:text-gold-bright"
          >
            View the full archive
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
