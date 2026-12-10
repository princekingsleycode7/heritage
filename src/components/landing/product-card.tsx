"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { waProductInquiry } from "@/lib/contact";
import type { Product } from "@/lib/products";
import { Reveal } from "./ui";

/**
 * Shared product card — used by the Drop grid (home) and the Shop page.
 * No checkout: the call to action is a personal WhatsApp enquiry.
 */
export function ProductCard({
  product,
  index,
  aspect = "aspect-square",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  hrefPrefix = "/shop",
}: {
  product: Product;
  index: number;
  aspect?: string;
  sizes?: string;
  hrefPrefix?: string;
}) {
  const detailHref = `${hrefPrefix}/${product.slug}`;
  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group relative"
      >
        {/* Image — click through to the piece's own page */}
        <div
          className={`relative ${aspect} overflow-hidden border border-cosmic-line bg-cosmic-soft`}
        >
          <Link
            href={detailHref}
            aria-label={`View ${product.name} — details and enquiry`}
            className="absolute inset-0 z-0"
          >
            <Image
              src={product.img}
              alt={product.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </Link>
          {product.badge && (
            <span className="pointer-events-none absolute left-4 top-4 z-10 bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-ink">
              {product.badge}
            </span>
          )}

          {/* Quick enquiry */}
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full p-3 transition-transform duration-400 ease-out group-hover:translate-y-0 max-md:translate-y-0">
            <a
              href={waProductInquiry(product.name, product.lineage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="flex w-full items-center justify-center gap-2 bg-cream/95 py-3.5 text-[12px] font-bold uppercase tracking-[0.25em] text-ink backdrop-blur transition-colors hover:bg-gold"
            >
              <MessageCircle className="size-4" strokeWidth={2.5} />
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        {/* Meta */}
        <Link
          href={detailHref}
          className="flex items-start justify-between gap-4 pt-4"
        >
          <div>
            <h3 className="font-serif text-xl text-cream transition-colors group-hover:text-gold">
              {product.name}
            </h3>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-gold/80">
              {product.lineage}
            </p>
          </div>
          <p className="whitespace-nowrap font-serif text-sm italic text-gold/90">
            {product.availability}
          </p>
        </Link>
      </motion.article>
    </Reveal>
  );
}
