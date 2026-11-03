"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useBag, useBagCount } from "@/lib/bag-store";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const MENU_LINKS = [
  { label: "The Shop", href: "/shop", note: "Browse every crown" },
  { label: "The Drop", href: "#drop", note: "This season's crowns" },
  { label: "The Crown Rack", href: "#rack", note: "Every crown on one rail" },
  { label: "Royal History", href: "#royal-history", note: "The figures we have crowned" },
  { label: "Our Heritage", href: "#heritage", note: "Okrika hands, gold thread" },
  { label: "Lookbook", href: "#lookbook", note: "FW26 — Diaspora Royalty" },
  { label: "Voices", href: "#voices", note: "From the community" },
  { label: "Join the Line", href: "#join", note: "First access, always" },
];

export function Nav() {
  const count = useBagCount();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Pull the persisted bag back in after mount. The store ships empty on
    // the first render (skipHydration), so SSR and client agree — then the
    // Shop → Bag swap plays as a smooth animation.
    useBag.persist.rehydrate();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    // Cross-route: menu anchors live on the home page
    if (!href.startsWith("#")) {
      router.push(href);
      return;
    }
    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }
    // Prefer Lenis for buttery in-page glides; fall back to router jump
    if (window.__lenis) {
      // Anchor to GSAP's pin-spacer so pinned sections resolve stably
      const el = document.querySelector(href);
      const stable = el?.closest(".pin-spacer") ?? el;
      if (stable) {
        window.__lenis.scrollTo(stable as HTMLElement, {
          duration: 1.6,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.__lenis.scrollTo(href, {
          duration: 1.6,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-cosmic-line bg-cosmic/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:h-[72px] sm:px-10"
      >
        {/* Left — menu */}
        <div className="flex flex-1 items-center gap-3 sm:gap-5">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                suppressHydrationWarning
                className="group flex items-center gap-3 py-2 text-cream transition-colors hover:text-gold"
              >
                <span className="flex w-6 flex-col gap-[5px]">
                  <span className="h-px w-full bg-current transition-all group-hover:w-4" />
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current transition-all group-hover:w-3" />
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.3em] sm:inline">
                  Menu
                </span>
              </button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-full max-w-sm border-cosmic-line bg-cosmic p-0 sm:max-w-md"
            >
              <div className="flex h-full flex-col">
                <SheetHeader className="border-b border-cosmic-line px-7 py-6 text-left">
                  <SheetTitle className="sr-only">
                    Imperial Treasures — site menu
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation menu
                  </SheetDescription>
                  <div className="flex items-center gap-4">
                    <span className="relative block size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/35">
                      <Image
                        src="/brand/logo-mark.png"
                        alt="Imperial Treasures emblem — a father and son crafting a golden crown"
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span>
                      <span className="block whitespace-nowrap font-serif text-lg tracking-[0.18em] text-cream sm:text-xl">
                        IMPERIAL TREASURES
                      </span>
                      <span className="mt-1 block font-serif text-[13px] italic tracking-wide text-gold">
                        Crafted for presence.
                      </span>
                    </span>
                  </div>
                </SheetHeader>
                <ul className="flex-1 overflow-y-auto px-7 py-6">
                  {MENU_LINKS.map((link, i) => (
                    <li key={link.href} className="border-b border-cosmic-line/60 last:border-0">
                      <button
                        onClick={() => go(link.href)}
                        className="group flex w-full items-baseline justify-between py-5 text-left"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="text-[10px] tracking-[0.2em] text-gold/70">
                            0{i + 1}
                          </span>
                          <span className="font-serif text-2xl text-cream transition-colors group-hover:text-gold">
                            {link.label}
                          </span>
                        </span>
                        <span className="hidden text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
                          {link.note}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                {count > 0 && (
                  <div className="px-7 pb-5">
                    <button
                      onClick={() => go("/checkout")}
                      className="group flex w-full items-center justify-between border border-gold/40 bg-gold/10 px-5 py-4 transition-colors hover:bg-gold/20"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
                        Your bag — {count} crown{count === 1 ? "" : "s"}
                      </span>
                      <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold">
                        Checkout
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                  </div>
                )}
                <div className="border-t border-cosmic-line px-7 py-6">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                    Okrika — London — Atlanta
                  </p>
                  <p className="mt-2 font-serif text-sm italic text-gold-soft">
                    Hand-finished for presence.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Center — house mark + wordmark */}
        <button
          onClick={() => go("#top")}
          aria-label="Imperial Treasures — back to top"
          className="group absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap"
        >
          <span className="relative block size-9 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/35 transition-shadow group-hover:shadow-[0_0_16px_rgba(212,177,106,0.35)] sm:size-10">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="font-serif text-[11px] font-semibold tracking-[0.2em] text-cream transition-colors group-hover:text-gold sm:text-lg sm:tracking-[0.22em]">
            IMPERIAL&nbsp;TREASURES
          </span>
        </button>

        {/* Right — unified shop/bag slot: Shop until something lands in the
            bag, then it hands over to the bag icon with the count */}
        <div className="flex flex-1 items-center justify-end">
          <div className="relative flex h-9 w-14 items-center justify-end sm:w-20">
            <AnimatePresence mode="wait" initial={false}>
              {count > 0 ? (
                <motion.div
                  key="bag"
                  initial={{ opacity: 0, x: 18, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 18, scale: 0.8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-end"
                >
                  <Link
                    href="/checkout"
                    aria-label={`Shopping bag, ${count} item${count === 1 ? "" : "s"} — checkout`}
                    className="group relative flex items-center py-2 text-cream transition-colors hover:text-gold"
                  >
                    <ShoppingBag className="size-[20px]" strokeWidth={1.5} />
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={count}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 22 }}
                        className="absolute -right-2.5 -top-1.5 flex size-[18px] items-center justify-center rounded-full bg-gold text-[10px] font-bold text-ink shadow-[0_0_12px_rgba(212,177,106,0.45)]"
                      >
                        {count}
                      </motion.span>
                    </AnimatePresence>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="shop"
                  initial={{ opacity: 0, x: -18, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -18, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-end"
                >
                  <Link
                    href="/shop"
                    className="group flex items-center gap-2 py-2 text-cream transition-colors hover:text-gold"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.3em]">
                      Shop
                    </span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>
    </header>
  );
}
