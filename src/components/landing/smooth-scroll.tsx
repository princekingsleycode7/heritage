"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

let pluginsRegistered = false;

/**
 * Lenis smooth-scroll provider, synced with GSAP's ticker + ScrollTrigger.
 * Also routes in-page anchor clicks through Lenis so every jump glides.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!pluginsRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      pluginsRegistered = true;
    }

    const lenis = new Lenis({
      lerp: 0.09, // inertia — low = smoother, longer glide
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    window.__lenis = lenis;

    // Keep ScrollTrigger perfectly in sync with Lenis' smoothed scroll
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Buttery anchor navigation
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      // GSAP pinning makes the section position:fixed while active — anchor to
      // its stable pin-spacer wrapper so jumps resolve identically from anywhere
      const stable =
        (target as HTMLElement).closest(".pin-spacer") ?? target;
      lenis.scrollTo(stable as HTMLElement, {
        duration: 1.6,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = undefined;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
