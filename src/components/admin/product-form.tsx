"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { PRODUCT_ICON_OPTIONS } from "@/lib/product-icons";
import { slugify, type Product } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── form state helpers ────────────────────────────────── */

type Detail = { label: string; note: string; icon: string };
type Color = { name: string; hex: string };
type Shot = { src: string; label: string; alt: string };

type FormState = {
  name: string;
  slug: string;
  slugTouched: boolean;
  lineage: string;
  short: string;
  badge: string;
  availability: string;
  img: string;
  alt: string;
  gallery: Shot[];
  opening: string;
  closing: string;
  leadTime: string;
  worldsKicker: string;
  deltaTitle: string;
  deltaBody: string;
  worldTitle: string;
  worldBody: string;
  heritageTitle: string;
  heritageBody: string;
  corporateTitle: string;
  corporateBody: string;
  details: Detail[];
  colors: Color[];
  colorsNote: string;
};

function fromProduct(p: Product | null): FormState {
  if (!p) {
    return {
      name: "",
      slug: "",
      slugTouched: false,
      lineage: "",
      short: "",
      badge: "",
      availability: "Made to Order",
      img: "",
      alt: "",
      gallery: [],
      opening: "",
      closing: "Crafted for Presence. Worn Worldwide.",
      leadTime: "",
      worldsKicker: "",
      deltaTitle: "",
      deltaBody: "",
      worldTitle: "",
      worldBody: "",
      heritageTitle: "Wear it heritage",
      heritageBody: "",
      corporateTitle: "Wear it corporate",
      corporateBody: "",
      details: [],
      colors: [],
      colorsNote: "",
    };
  }
  return {
    name: p.name,
    slug: p.slug,
    slugTouched: true,
    lineage: p.lineage,
    short: p.short,
    badge: p.badge ?? "",
    availability: p.availability,
    img: p.img,
    alt: p.alt,
    gallery: p.gallery.filter((g) => g.src !== p.img),
    opening: p.opening,
    closing: p.closing,
    leadTime: p.leadTime,
    worldsKicker: p.worlds.kicker,
    deltaTitle: p.worlds.delta.title,
    deltaBody: p.worlds.delta.body,
    worldTitle: p.worlds.world.title,
    worldBody: p.worlds.world.body,
    heritageTitle: p.wear.heritage.title,
    heritageBody: p.wear.heritage.body,
    corporateTitle: p.wear.corporate.title,
    corporateBody: p.wear.corporate.body,
    details: p.details.length
      ? p.details.map((d) => ({ ...d }))
      : [],
    colors: p.colors?.length ? p.colors.map((c) => ({ ...c })) : [],
    colorsNote: p.colorsNote ?? "",
  };
}

function toPayload(f: FormState) {
  return {
    name: f.name,
    slug: f.slug || slugify(f.name),
    lineage: f.lineage,
    badge: f.badge || undefined,
    alt: f.alt || f.name,
    short: f.short,
    img: f.img,
    opening: f.opening,
    closing: f.closing,
    availability: f.availability,
    leadTime: f.leadTime,
    worlds: {
      kicker: f.worldsKicker,
      delta: { title: f.deltaTitle, body: f.deltaBody },
      world: { title: f.worldTitle, body: f.worldBody },
    },
    wear: {
      heritage: { title: f.heritageTitle, body: f.heritageBody },
      corporate: { title: f.corporateTitle, body: f.corporateBody },
    },
    details: f.details.filter((d) => d.label.trim()),
    colors: f.colors.filter((c) => c.name.trim()),
    colorsNote: f.colorsNote || undefined,
    gallery: [
      ...(f.img ? [{ src: f.img, label: "The Register", alt: f.alt || f.name }] : []),
      ...f.gallery.filter((g) => g.src),
    ],
  };
}

/* ── small field building blocks ───────────────────────── */

const inputCls =
  "w-full border border-cosmic-line bg-cosmic px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-gold/60";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
      {children}
    </span>
  );
}

/** Image picker: preview + upload button + manual URL. */
function ImageField({
  value,
  onChange,
  onUploadStart,
  onUploadEnd,
  onError,
  compact,
}: {
  value: string;
  onChange: (url: string) => void;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onError: (msg: string) => void;
  compact?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function pick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    onUploadStart();
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onError(data.error || "Upload failed.");
      } else {
        onChange(data.url as string);
      }
    } catch {
      onError("Upload failed — check your connection.");
    } finally {
      setBusy(false);
      onUploadEnd();
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="flex items-start gap-4">
      <div
        className={`relative shrink-0 overflow-hidden border border-cosmic-line bg-cosmic ${
          compact ? "size-16" : "size-24"
        }`}
      >
        {value ? (
          <Image
            src={value}
            alt="Product image preview"
            fill
            sizes="96px"
            className="object-cover"
            unoptimized
          />
        ) : (
          <ImagePlus className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 text-cream/25" />
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="flex items-center gap-2 border border-gold/40 px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-40"
          >
            {busy ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <ImagePlus className="size-3.5" />
            )}
            Upload
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="flex items-center gap-2 border border-cosmic-line px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/60 transition-colors hover:border-red-900/60 hover:text-red-300"
            >
              <X className="size-3.5" /> Clear
            </button>
          )}
        </div>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="…or paste an image URL / path (e.g. /products/my-crown.jpg)"
          className={inputCls}
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}

function Collapsible({
  title,
  hint,
  children,
  defaultOpen = false,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-cosmic-line bg-cosmic">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cosmic-soft/50"
      >
        <span>
          <span className="block font-serif text-xl text-cream">{title}</span>
          <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-cream/40">
            {hint}
          </span>
        </span>
        <ChevronDown
          className={`size-5 shrink-0 text-gold transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="border-t border-cosmic-line px-6 py-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── the form ──────────────────────────────────────────── */

export function ProductForm({
  product,
  onDone,
  onCancel,
}: {
  product: Product | null;
  onDone: (product: Product, mode: "created" | "updated") => void;
  onCancel: () => void;
}) {
  const [f, setF] = useState<FormState>(() => fromProduct(product));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setF((prev) => ({ ...prev, [key]: value }));

  const editing = Boolean(product);
  const previewUrl = useMemo(() => f.slug || slugify(f.name), [f.slug, f.name]);
  // Only block while saving/uploading — a missing image is reported inline so
  // the owner always sees why the piece cannot be added yet.
  const canSave = f.name.trim().length > 0 && !saving && uploads === 0;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) {
      if (!f.name.trim()) setError("Give the piece a name.");
      else if (!f.img.trim())
        setError("Add a main image — upload one or paste a URL.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(
        editing ? `/api/admin/products/${product!.id}` : "/api/admin/products",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toPayload(f)),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not save the piece.");
        setSaving(false);
        return;
      }
      onDone(data.product as Product, editing ? "updated" : "created");
    } catch {
      setError("Could not reach the desk. Please try again.");
      setSaving(false);
    }
  }

  const essential = (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Label>Name of the piece</Label>
        <input
          value={f.name}
          onChange={(e) => {
            const name = e.target.value;
            setF((prev) => ({
              ...prev,
              name,
              slug: prev.slugTouched ? prev.slug : slugify(name),
            }));
          }}
          placeholder="e.g. The Onyx Sovereign Adé"
          className={inputCls}
        />
      </div>
      <div>
        <Label>Lineage / materials line</Label>
        <input
          value={f.lineage}
          onChange={(e) => set("lineage", e.target.value)}
          placeholder="e.g. Black velvet — gold beadwork, onyx finial"
          className={inputCls}
        />
      </div>
      <div>
        <Label>Badge (optional)</Label>
        <input
          value={f.badge}
          onChange={(e) => set("badge", e.target.value)}
          placeholder="e.g. 1 of 1 · New · House Signature"
          className={inputCls}
        />
      </div>
      <div className="sm:col-span-2">
        <Label>Short description — shown on cards &amp; search results</Label>
        <textarea
          value={f.short}
          onChange={(e) => set("short", e.target.value)}
          rows={2}
          placeholder="One or two sentences on who this crown is for."
          className={`${inputCls} resize-none`}
        />
      </div>
      <div>
        <Label>Availability</Label>
        <input
          value={f.availability}
          onChange={(e) => set("availability", e.target.value)}
          placeholder="Made to Order"
          className={inputCls}
        />
      </div>
      <div>
        <Label>Web address (slug)</Label>
        <input
          value={f.slug}
          onChange={(e) => setF((prev) => ({ ...prev, slug: e.target.value, slugTouched: true }))}
          placeholder="the-onyx-sovereign-ade"
          className={inputCls}
        />
        <span className="mt-2 block text-[11px] text-cream/40">
          Live at <span className="text-gold/70">/shop/{previewUrl || "…"}</span>
        </span>
      </div>
    </div>
  );

  return (
    <motion.form
      onSubmit={save}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="border border-gold/30 bg-cosmic-soft/60 p-6 sm:p-8"
    >
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cosmic-line pb-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
            {editing ? "Edit entry" : "New entry"} — The Imperial Register
          </p>
          <h2 className="mt-2 font-serif text-3xl text-cream">
            {editing ? product!.name : "Add a new piece"}
          </h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 border border-cosmic-line px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/60 transition-colors hover:border-cream/40 hover:text-cream"
        >
          <X className="size-3.5" /> Close
        </button>
      </div>

      <div className="mt-7 space-y-4">
        {/* 1 — essentials */}
        <section className="border border-cosmic-line bg-cosmic p-6">
          <h3 className="font-serif text-xl text-cream">
            1 — The essentials{" "}
            <span className="ml-2 align-middle text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-cream/40">
              five points
            </span>
          </h3>
          <div className="mt-6">{essential}</div>
        </section>

        {/* 2 — imagery */}
        <section className="border border-cosmic-line bg-cosmic p-6">
          <h3 className="font-serif text-xl text-cream">2 — Imagery</h3>
          <div className="mt-6 space-y-7">
            <div>
              <Label>Main image — the card &amp; register face</Label>
              <ImageField
                value={f.img}
                onChange={(url) => setF((prev) => ({ ...prev, img: url }))}
                onUploadStart={() => setUploads((n) => n + 1)}
                onUploadEnd={() => setUploads((n) => Math.max(0, n - 1))}
                onError={setError}
              />
            </div>
            <div>
              <Label>Alt text — describes the image</Label>
              <input
                value={f.alt}
                onChange={(e) => set("alt", e.target.value)}
                placeholder="e.g. Black velvet beaded crown with gold beadwork on red velvet"
                className={inputCls}
              />
            </div>

            <div className="border-t border-cosmic-line pt-6">
              <div className="flex items-center justify-between">
                <Label>Gallery — additional views (optional)</Label>
                <button
                  type="button"
                  onClick={() =>
                    set("gallery", [
                      ...f.gallery,
                      { src: "", label: "", alt: "" },
                    ])
                  }
                  disabled={f.gallery.length >= 6}
                  className="mb-2 flex items-center gap-2 border border-gold/40 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-30"
                >
                  <Plus className="size-3" /> Add view
                </button>
              </div>
              {f.gallery.length === 0 && (
                <p className="text-[12px] text-cream/40">
                  No extra views yet — the main image stands alone.
                </p>
              )}
              <div className="space-y-5">
                {f.gallery.map((shot, i) => (
                  <div
                    key={i}
                    className="border border-cosmic-line bg-cosmic-soft/40 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cream/50">
                        View {String(i + 2).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          set(
                            "gallery",
                            f.gallery.filter((_, j) => j !== i)
                          )
                        }
                        className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40 transition-colors hover:text-red-300"
                      >
                        <Trash2 className="size-3" /> Remove
                      </button>
                    </div>
                    <ImageField
                      compact
                      value={shot.src}
                      onChange={(url) =>
                        set(
                          "gallery",
                          f.gallery.map((g, j) =>
                            j === i ? { ...g, src: url } : g
                          )
                        )
                      }
                      onUploadStart={() => setUploads((n) => n + 1)}
                      onUploadEnd={() => setUploads((n) => Math.max(0, n - 1))}
                      onError={setError}
                    />
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <input
                        value={shot.label}
                        onChange={(e) =>
                          set(
                            "gallery",
                            f.gallery.map((g, j) =>
                              j === i ? { ...g, label: e.target.value } : g
                            )
                          )
                        }
                        placeholder="Label — e.g. Three-quarter view"
                        className={inputCls}
                      />
                      <input
                        value={shot.alt}
                        onChange={(e) =>
                          set(
                            "gallery",
                            f.gallery.map((g, j) =>
                              j === i ? { ...g, alt: e.target.value } : g
                            )
                          )
                        }
                        placeholder="Alt text for accessibility"
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3 — story (optional) */}
        <Collapsible
          title="3 — The story"
          hint="Optional — the house writes this for you if left blank"
        >
          <div className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label>Opening line — the full-bleed hook</Label>
                <input
                  value={f.opening}
                  onChange={(e) => set("opening", e.target.value)}
                  placeholder="e.g. Black is not worn. It is proclaimed."
                  className={inputCls}
                />
              </div>
              <div>
                <Label>Two-worlds kicker</Label>
                <input
                  value={f.worldsKicker}
                  onChange={(e) => set("worldsKicker", e.target.value)}
                  placeholder="One crown, two calendars."
                  className={inputCls}
                />
              </div>
              <div>
                <Label>Closing line — the sign-off band</Label>
                <input
                  value={f.closing}
                  onChange={(e) => set("closing", e.target.value)}
                  placeholder="Crafted for Presence. Worn Worldwide."
                  className={inputCls}
                />
              </div>
            </div>
            <div className="grid gap-5 border-t border-cosmic-line pt-6 sm:grid-cols-2">
              <div>
                <Label>At home — title</Label>
                <input
                  value={f.deltaTitle}
                  onChange={(e) => set("deltaTitle", e.target.value)}
                  placeholder="In the Delta — the Adé"
                  className={inputCls}
                />
                <textarea
                  value={f.deltaBody}
                  onChange={(e) => set("deltaBody", e.target.value)}
                  rows={3}
                  placeholder="What the piece means here at home…"
                  className={`${inputCls} mt-3 resize-none`}
                />
              </div>
              <div>
                <Label>Everywhere else — title</Label>
                <input
                  value={f.worldTitle}
                  onChange={(e) => set("worldTitle", e.target.value)}
                  placeholder="In the world — the State Crown"
                  className={inputCls}
                />
                <textarea
                  value={f.worldBody}
                  onChange={(e) => set("worldBody", e.target.value)}
                  rows={3}
                  placeholder="What the piece means to the world…"
                  className={`${inputCls} mt-3 resize-none`}
                />
              </div>
              <div>
                <Label>Wear it heritage</Label>
                <textarea
                  value={f.heritageBody}
                  onChange={(e) => set("heritageBody", e.target.value)}
                  rows={2}
                  placeholder="With Etibo or Woko for weddings and chieftaincy ceremonies."
                  className={`${inputCls} resize-none`}
                />
              </div>
              <div>
                <Label>Wear it corporate</Label>
                <textarea
                  value={f.corporateBody}
                  onChange={(e) => set("corporateBody", e.target.value)}
                  rows={2}
                  placeholder="With suits and tuxedos for galas and luxury events."
                  className={`${inputCls} resize-none`}
                />
              </div>
            </div>
            <div>
              <Label>Lead-time note (sign-off band)</Label>
              <input
                value={f.leadTime}
                onChange={(e) => set("leadTime", e.target.value)}
                placeholder="Each piece is begun when you reserve it…"
                className={inputCls}
              />
            </div>
          </div>
        </Collapsible>

        {/* 4 — craft details (optional) */}
        <Collapsible
          title="4 — Craft details"
          hint="The four-point spec grid — label, note and an icon"
        >
          <div className="space-y-4">
            {f.details.length === 0 && (
              <p className="text-[12px] text-cream/40">
                No craft rows yet — add up to four.
              </p>
            )}
            {f.details.map((d, i) => (
              <div
                key={i}
                className="grid items-end gap-3 border border-cosmic-line bg-cosmic-soft/40 p-4 sm:grid-cols-[1fr_1.6fr_9rem_auto]"
              >
                <div>
                  <Label>Label</Label>
                  <input
                    value={d.label}
                    onChange={(e) =>
                      set(
                        "details",
                        f.details.map((row, j) =>
                          j === i ? { ...row, label: e.target.value } : row
                        )
                      )
                    }
                    placeholder="e.g. Hand-knotted Beadwork"
                    className={inputCls}
                  />
                </div>
                <div>
                  <Label>Note</Label>
                  <input
                    value={d.note}
                    onChange={(e) =>
                      set(
                        "details",
                        f.details.map((row, j) =>
                          j === i ? { ...row, note: e.target.value } : row
                        )
                      )
                    }
                    placeholder="e.g. Thousands of beads, set one pass at a time."
                    className={inputCls}
                  />
                </div>
                <div>
                  <Label>Icon</Label>
                  <select
                    value={d.icon}
                    onChange={(e) =>
                      set(
                        "details",
                        f.details.map((row, j) =>
                          j === i ? { ...row, icon: e.target.value } : row
                        )
                      )
                    }
                    className={inputCls}
                  >
                    {PRODUCT_ICON_OPTIONS.map((name) => (
                      <option key={name} value={name} className="bg-cosmic">
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    set(
                      "details",
                      f.details.filter((_, j) => j !== i)
                    )
                  }
                  className="flex items-center justify-center gap-1.5 border border-cosmic-line px-3 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40 transition-colors hover:border-red-900/60 hover:text-red-300"
                >
                  <Trash2 className="size-3" />
                </button>
              </div>
            ))}
            {f.details.length < 4 && (
              <button
                type="button"
                onClick={() =>
                  set("details", [
                    ...f.details,
                    { label: "", note: "", icon: "gem" },
                  ])
                }
                className="flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                <Plus className="size-3" /> Add craft row
              </button>
            )}
          </div>
        </Collapsible>

        {/* 5 — colours (optional) */}
        <Collapsible
          title="5 — Colourways"
          hint="Optional — swatches shown on the detail page"
        >
          <div className="space-y-4">
            {f.colors.map((c, i) => (
              <div
                key={i}
                className="flex items-end gap-3 border border-cosmic-line bg-cosmic-soft/40 p-4"
              >
                <div className="flex-1">
                  <Label>Colour name</Label>
                  <input
                    value={c.name}
                    onChange={(e) =>
                      set(
                        "colors",
                        f.colors.map((row, j) =>
                          j === i ? { ...row, name: e.target.value } : row
                        )
                      )
                    }
                    placeholder="e.g. Imperial Red"
                    className={inputCls}
                  />
                </div>
                <div>
                  <Label>Swatch</Label>
                  <input
                    type="color"
                    value={c.hex || "#d4b16a"}
                    onChange={(e) =>
                      set(
                        "colors",
                        f.colors.map((row, j) =>
                          j === i ? { ...row, hex: e.target.value } : row
                        )
                      )
                    }
                    className="h-[46px] w-20 cursor-pointer border border-cosmic-line bg-cosmic p-1"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    set("colors", f.colors.filter((_, j) => j !== i))
                  }
                  className="flex items-center justify-center gap-1.5 border border-cosmic-line px-3 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40 transition-colors hover:border-red-900/60 hover:text-red-300"
                >
                  <Trash2 className="size-3" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                set("colors", [...f.colors, { name: "", hex: "#d4b16a" }])
              }
              className="flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <Plus className="size-3" /> Add colourway
            </button>
            <div className="border-t border-cosmic-line pt-4">
              <Label>Colours note</Label>
              <input
                value={f.colorsNote}
                onChange={(e) => set("colorsNote", e.target.value)}
                placeholder="e.g. Available in other colours on request."
                className={inputCls}
              />
            </div>
          </div>
        </Collapsible>
      </div>

      {/* footer actions */}
      {error && (
        <p
          role="alert"
          className="mt-6 border border-red-900/50 bg-red-950/40 px-4 py-3 text-[12.5px] text-red-300"
        >
          {error}
        </p>
      )}
      <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-cosmic-line pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="border border-cosmic-line px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.3em] text-cream/60 transition-colors hover:border-cream/40 hover:text-cream"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!canSave}
          className="flex items-center gap-3 bg-gold px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saving && <Loader2 className="size-3.5 animate-spin" />}
          {editing ? "Save changes" : "Add to the Register"}
        </button>
      </div>
    </motion.form>
  );
}
