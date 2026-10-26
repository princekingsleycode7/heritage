"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useBag } from "@/lib/bag-store";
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
  { label: "Our Heritage", href: "#heritage", note: "Lagos hands, gold thread" },
  { label: "Lookbook", href: "#lookbook", note: "FW26 — Diaspora Royalty" },
  { label: "Voices", href: "#voices", note: "From the community" },
  { label: "Join the Line", href: "#join", note: "First access, always" },
];

export function Nav() {
  const count = useBag((s) => s.count);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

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
                  <SheetTitle className="whitespace-nowrap font-serif text-lg tracking-[0.18em] text-cream sm:text-xl">
                    IMPERIAL TREASURES
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation menu
                  </SheetDescription>
                  <p className="mt-1 font-serif text-[13px] italic tracking-wide text-gold">
                    Crafted for presence.
                  </p>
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
                <div className="border-t border-cosmic-line px-7 py-6">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                    Lagos — Atlanta — London
                  </p>
                  <p className="mt-2 font-serif text-sm italic text-gold-soft">
                    Hand-finished for presence.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Center — wordmark */}
        <button
          onClick={() => go("#top")}
          aria-label="Imperial Treasures — back to top"
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-[13px] font-semibold tracking-[0.2em] text-cream transition-colors hover:text-gold sm:text-xl sm:tracking-[0.22em]"
        >
          IMPERIAL&nbsp;TREASURES
        </button>

        {/* Right — shop + bag */}
        <div className="flex flex-1 items-center justify-end gap-5 sm:gap-7">
          <Link
            href="/shop"
            className="flex items-center gap-2 py-2 text-cream transition-colors hover:text-gold"
          >
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.3em] sm:inline">
              Shop
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] sm:hidden">
              Shop
            </span>
          </Link>
          <button
            aria-label={`Shopping bag, ${count} item${count === 1 ? "" : "s"}`}
            onClick={() => go("#drop")}
            className="group relative flex items-center gap-2.5 py-2 text-cream transition-colors hover:text-gold"
          >
            <span className="relative">
              <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
              <AnimatePresence mode="popLayout">
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-ink"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.3em] sm:inline">
              Bag
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
