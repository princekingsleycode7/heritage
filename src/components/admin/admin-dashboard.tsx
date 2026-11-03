"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Crown,
  Database,
  ExternalLink,
  HardDrive,
  LogOut,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Product } from "@/lib/products";
import type { CatalogSource } from "@/lib/catalog";
import { ProductForm } from "./product-form";

const EASE = [0.22, 1, 0.36, 1] as const;

type Status =
  | { kind: "ok"; text: string; href?: string }
  | { kind: "error"; text: string };

export function AdminDashboard({
  initialProducts,
  source,
  usingDefaultPassword,
}: {
  initialProducts: Product[];
  source: CatalogSource;
  usingDefaultPassword: boolean;
}) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.refresh();
  }

  async function remove(id: string) {
    if (confirmId !== id) {
      setConfirmId(id);
      setTimeout(() => setConfirmId((c) => (c === id ? null : c)), 4000);
      return;
    }
    setConfirmId(null);
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "DELETE",
    }).catch(() => null);
    if (!res || !res.ok) {
      const data = res ? await res.json().catch(() => ({})) : {};
      setStatus({
        kind: "error",
        text: data.error || "Could not remove the piece.",
      });
      return;
    }
    setProducts((list) => list.filter((p) => p.id !== id));
    setStatus({ kind: "ok", text: "Piece removed from the register." });
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-10 sm:py-14">
      {/* ── header ── */}
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-cosmic-line pb-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center border border-gold/40 bg-cosmic-soft">
            <Crown className="size-5 text-gold" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
              Imperial Treasures
            </p>
            <h1 className="mt-1 font-serif text-3xl font-medium leading-none text-cream">
              The Atelier Desk
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span
            title={
              source === "supabase"
                ? "Catalog is live on Supabase"
                : "Development mode — catalog is the local JSON file"
            }
            className={`flex items-center gap-2 border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] ${
              source === "supabase"
                ? "border-emerald-800/60 bg-emerald-950/30 text-emerald-300"
                : "border-amber-800/50 bg-amber-950/20 text-amber-300/90"
            }`}
          >
            {source === "supabase" ? (
              <Database className="size-3.5" />
            ) : (
              <HardDrive className="size-3.5" />
            )}
            {source === "supabase" ? "Supabase" : "Local JSON — dev"}
          </span>
          <Link
            href="/shop"
            target="_blank"
            className="flex items-center gap-2 border border-cosmic-line px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70 transition-colors hover:border-gold/50 hover:text-gold"
          >
            View shop <ExternalLink className="size-3" />
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-2 border border-cosmic-line px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70 transition-colors hover:border-red-900/60 hover:text-red-300"
          >
            Log out <LogOut className="size-3" />
          </button>
        </div>
      </header>

      {/* ── notes ── */}
      {usingDefaultPassword && (
        <p className="mt-6 border border-amber-900/40 bg-amber-950/25 px-4 py-3 text-[12px] leading-relaxed text-amber-300/90">
          Development mode — set{" "}
          <code className="bg-amber-950/60 px-1 py-0.5">ADMIN_PASSWORD</code> in
          your environment (and your Supabase keys) before going live. Until
          then the catalog is stored in the local JSON file.
        </p>
      )}

      {status && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className={`mt-6 flex flex-wrap items-center gap-2 border px-4 py-3 text-[12.5px] ${
            status.kind === "ok"
              ? "border-emerald-800/60 bg-emerald-950/25 text-emerald-300"
              : "border-red-900/50 bg-red-950/30 text-red-300"
          }`}
        >
          {status.kind === "ok" && <CheckCircle2 className="size-4 shrink-0" />}
          {status.text}
          {status.kind === "ok" && status.href && (
            <Link
              href={status.href}
              target="_blank"
              className="ml-1 inline-flex items-center gap-1.5 underline underline-offset-4"
            >
              see it live <ExternalLink className="size-3" />
            </Link>
          )}
          <button
            onClick={() => setStatus(null)}
            className="ml-auto text-[10px] font-bold uppercase tracking-[0.2em] opacity-60 hover:opacity-100"
          >
            Dismiss
          </button>
        </motion.p>
      )}

      {/* ── register toolbar ── */}
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
            The Imperial Register
          </p>
          <h2 className="mt-2 font-serif text-2xl text-cream">
            {products.length} {products.length === 1 ? "piece" : "pieces"} in
            the catalog
          </h2>
        </div>
        <button
          onClick={() => {
            setEditing("new");
            setStatus(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 bg-gold px-6 py-3 text-[10px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright"
        >
          <Plus className="size-4" /> Add product
        </button>
      </div>

      {/* ── form (add / edit) ── */}
      <AnimatePresence>
        {editing && (
          <div className="mt-8">
            <ProductForm
              product={editing === "new" ? null : editing}
              onCancel={() => setEditing(null)}
              onDone={(product, mode) => {
                setEditing(null);
                setProducts((list) => {
                  const exists = list.some((p) => p.id === product.id);
                  return exists
                    ? list.map((p) => (p.id === product.id ? product : p))
                    : [...list, product];
                });
                setStatus({
                  kind: "ok",
                  text:
                    mode === "created"
                      ? `“${product.name}” is now in the register and live on the shop.`
                      : `“${product.name}” has been updated.`,
                  href: `/shop/${product.slug}`,
                });
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        )}
      </AnimatePresence>

      {/* ── product list ── */}
      <div className="mt-8 border border-cosmic-line">
        {products.length === 0 ? (
          <p className="px-6 py-16 text-center text-sm text-cream/50">
            The register is empty — add your first piece.
          </p>
        ) : (
          <ul>
            {products.map((p, i) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center gap-4 border-b border-cosmic-line px-4 py-4 transition-colors last:border-b-0 hover:bg-cosmic-soft/40 sm:gap-6 sm:px-6"
              >
                <span className="hidden font-serif text-sm italic text-gold/60 sm:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative size-14 shrink-0 overflow-hidden border border-cosmic-line bg-cosmic">
                  {p.img && (
                    <Image
                      src={p.img}
                      alt={p.alt || p.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-lg text-cream">
                    {p.name}
                    {p.badge && (
                      <span className="ml-3 align-middle text-[9px] font-sans font-bold uppercase tracking-[0.25em] text-gold">
                        {p.badge}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] uppercase tracking-[0.18em] text-cream/40">
                    /shop/{p.slug} · {p.availability}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/shop/${p.slug}`}
                    target="_blank"
                    className="flex items-center gap-2 border border-cosmic-line px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <ExternalLink className="size-3" />
                    <span className="hidden sm:inline">View</span>
                  </Link>
                  <button
                    onClick={() => {
                      setEditing(p);
                      setStatus(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex items-center gap-2 border border-cosmic-line px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <Pencil className="size-3" />
                    <span className="hidden sm:inline">Edit</span>
                  </button>
                  <button
                    onClick={() => remove(p.id)}
                    className={`flex items-center gap-2 border px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                      confirmId === p.id
                        ? "border-red-700 bg-red-950/60 text-red-200"
                        : "border-cosmic-line text-cream/60 hover:border-red-900/60 hover:text-red-300"
                    }`}
                  >
                    <Trash2 className="size-3" />
                    <span className="hidden sm:inline">
                      {confirmId === p.id ? "Confirm?" : "Delete"}
                    </span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-8 text-center text-[10.5px] uppercase tracking-[0.3em] text-cream/30">
        Pieces added here appear on the home page, the shop and WhatsApp
        enquiries — no prices, by house rule.{" "}
        <motion.span
          aria-hidden
          className="inline-block"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: EASE }}
        >
          ✦
        </motion.span>
      </p>
    </div>
  );
}
