"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useBag } from "@/lib/bag-store";
import type { Product } from "@/lib/products";
import { Reveal } from "./ui";

/**
 * Shared product card — used by the Drop grid (home) and the Shop page.
 */
export function ProductCard({
  product,
  index,
  aspect = "aspect-square",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: {
  product: Product;
  index: number;
  aspect?: string;
  sizes?: string;
}) {
  const { toast } = useToast();
  const addToBag = useBag((s) => s.addToBag);

  const handleAdd = () => {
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
        <div
          className={`relative ${aspect} overflow-hidden border border-cosmic-line bg-cosmic-soft`}
        >
          <Image
            src={product.img}
            alt={product.alt}
            fill
            sizes={sizes}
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
              aria-label={`Add ${product.name} to bag — $${product.price}`}
              className="flex w-full items-center justify-center gap-2 bg-cream/95 py-3.5 text-[12px] font-bold uppercase tracking-[0.25em] text-ink backdrop-blur transition-colors hover:bg-gold"
            >
              <Plus className="size-4" strokeWidth={2.5} />
              Add to bag — ${product.price}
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
