"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* Scroll-reveal wrapper */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Small uppercase section eyebrow, e.g. "01 — The Drop" */
export function Eyebrow({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] ${
        dark ? "text-ink/70" : "text-gold"
      }`}
    >
      <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
      {index} — {label}
    </p>
  );
}

/* Four-point sparkle star used across the layout */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 0c.9 6.9 4.6 10.9 12 12-7.4 1.1-11.1 5.1-12 12-.9-6.9-4.6-10.9-12-12C7.4 10.9 11.1 6.9 12 0Z" />
    </svg>
  );
}
