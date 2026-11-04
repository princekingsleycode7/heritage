import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { SEED_PRODUCTS, slugify, type Product } from "./products";

/**
 * CATALOG DATA LAYER
 * ───────────────────
 * One module every read and write of the product catalog goes through.
 *
 *  • SUPABASE (default in production) — used as soon as SUPABASE_URL and a
 *    key (service-role preferred) are present in the environment. The SQL
 *    schema lives in supabase/schema.sql.
 *
 *  • JSON FILE (development only) — when Supabase is NOT configured, or when
 *    Supabase is configured but unreachable, the catalog falls back to
 *    data/products.json so the site never breaks. The file is auto-seeded
 *    from SEED_PRODUCTS on first run.
 *
 * Once you go live, keep the Supabase keys set — JSON is only a safety net
 * for development.
 */

export type CatalogSource = "supabase" | "json";

export class CatalogError extends Error {}

const TABLE = "products";
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");
const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

/* ── Supabase client (lazy singleton) ──────────────────── */

let cached: SupabaseClient | null | undefined;

function supabase(): SupabaseClient | null {
  if (cached !== undefined) return cached;
  const url =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    cached = null;
    return cached;
  }
  try {
    cached = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch {
    cached = null;
  }
  return cached;
}

/** Which backend will the catalog use right now? Shown in the admin desk. */
export function getCatalogSource(): CatalogSource {
  return supabase() ? "supabase" : "json";
}

/* ── Normalisation — fills house defaults so partial products (added via
      the admin form) still render the full detail page ───────────────── */

const DEFAULT_LEAD_TIME =
  "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.";

type ProductInput = Partial<Omit<Product, "id" | "slug">> & {
  slug: string;
};

export function normalizeProduct(
  raw: ProductInput & { id?: string }
): Product {
  const name = (raw.name || "Untitled Piece").trim();
  const img = (raw.img || "").trim();
  const slug = slugify(raw.slug || name) || `piece-${Date.now()}`;

  const gallery =
    raw.gallery && raw.gallery.length > 0
      ? raw.gallery
          .filter((g) => g && g.src)
          .map((g) => ({
            src: g.src.trim(),
            label: (g.label || "The Register").trim(),
            alt: (g.alt || raw.alt || name).trim(),
          }))
      : img
        ? [{ src: img, label: "The Register", alt: (raw.alt || name).trim() }]
        : [];

  return {
    id: (raw.id || randomUUID()).trim(),
    slug,
    name,
    lineage: (raw.lineage || "").trim(),
    img,
    badge: raw.badge?.trim() || undefined,
    alt: (raw.alt || name).trim(),
    short: (raw.short || "").trim(),
    opening: (raw.opening || "This is more than a piece. It is presence.").trim(),
    worlds: {
      kicker: raw.worlds?.kicker?.trim() || "One masterpiece, two worlds.",
      delta: {
        title: raw.worlds?.delta?.title?.trim() || `In the Niger Delta — ${name}`,
        body:
          raw.worlds?.delta?.body?.trim() ||
          "Handcrafted in our Okrika atelier — worn at weddings, chieftaincy ceremonies and titled gatherings.",
      },
      world: {
        title: raw.worlds?.world?.title?.trim() || "In the world — a statement piece",
        body:
          raw.worlds?.world?.body?.trim() ||
          "Recognised anywhere as a mark of distinction — presence you can wear.",
      },
    },
    wear: {
      heritage: {
        title: raw.wear?.heritage?.title?.trim() || "Wear it heritage",
        body:
          raw.wear?.heritage?.body?.trim() ||
          "With Etibo or Woko for weddings, rites and traditional ceremonies.",
      },
      corporate: {
        title: raw.wear?.corporate?.title?.trim() || "Wear it corporate",
        body:
          raw.wear?.corporate?.body?.trim() ||
          "With tailoring for galas, boardrooms and formal evenings.",
      },
    },
    details: (raw.details || [])
      .filter((d) => d && d.label)
      .map((d) => ({
        label: d.label.trim(),
        note: (d.note || "").trim(),
        icon: (d.icon || "gem").toLowerCase().trim(),
      })),
    colors:
      raw.colors && raw.colors.length > 0
        ? raw.colors
            .filter((c) => c && c.name)
            .map((c) => ({ name: c.name.trim(), hex: c.hex || "#d4b16a" }))
        : undefined,
    colorsNote: raw.colorsNote?.trim() || undefined,
    closing: (raw.closing || "Crafted for Presence. Worn Worldwide.").trim(),
    availability: (raw.availability || "Made to Order").trim(),
    leadTime: (raw.leadTime || DEFAULT_LEAD_TIME).trim(),
    gallery,
  };
}

/* ── JSON adapter (development fallback) ───────────────── */

async function readJson(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((p) => normalizeProduct(p));
    }
  } catch {
    /* missing or unreadable — seed below */
  }
  const seeded = SEED_PRODUCTS.map((p) => normalizeProduct(p));
  try {
    await writeJson(seeded);
  } catch {
    /* read-only FS — serve the seed from memory */
  }
  return seeded;
}

async function writeJson(products: Product[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf8");
}

/* ── Supabase adapter ──────────────────────────────────── */

type Row = {
  id: string;
  slug: string;
  name: string;
  lineage: string | null;
  img: string;
  badge: string | null;
  alt: string | null;
  short: string | null;
  opening: string | null;
  worlds: Product["worlds"] | null;
  wear: Product["wear"] | null;
  details: Product["details"] | null;
  colors: Product["colors"] | null;
  colors_note: string | null;
  closing: string | null;
  availability: string | null;
  lead_time: string | null;
  gallery: Product["gallery"] | null;
  position: number | null;
};

function rowToProduct(r: Row): Product {
  return normalizeProduct({
    id: r.id,
    slug: r.slug,
    name: r.name,
    lineage: r.lineage ?? "",
    img: r.img,
    badge: r.badge ?? undefined,
    alt: r.alt ?? "",
    short: r.short ?? "",
    opening: r.opening ?? "",
    worlds: r.worlds ?? undefined,
    wear: r.wear ?? undefined,
    details: r.details ?? [],
    colors: r.colors ?? undefined,
    colorsNote: r.colors_note ?? undefined,
    closing: r.closing ?? "",
    availability: r.availability ?? "",
    leadTime: r.lead_time ?? "",
    gallery: r.gallery ?? [],
  });
}

function productToPatch(p: Product) {
  return {
    slug: p.slug,
    name: p.name,
    lineage: p.lineage,
    img: p.img,
    badge: p.badge ?? null,
    alt: p.alt,
    short: p.short,
    opening: p.opening,
    worlds: p.worlds,
    wear: p.wear,
    details: p.details,
    colors: p.colors ?? null,
    colors_note: p.colorsNote ?? null,
    closing: p.closing,
    availability: p.availability,
    lead_time: p.leadTime,
    gallery: p.gallery,
    updated_at: new Date().toISOString(),
  };
}

/* ── Public API ────────────────────────────────────────── */

/** Full catalog, in display order. */
export async function getProducts(): Promise<Product[]> {
  const sb = supabase();
  if (sb) {
    try {
      const { data, error } = await sb
        .from(TABLE)
        .select("*")
        .order("position", { ascending: true });
      if (error) throw error;
      if (data && data.length > 0) return data.map(rowToProduct);
      if (data && data.length === 0) return [];
    } catch (err) {
      console.warn(
        "[catalog] Supabase unavailable — falling back to JSON:",
        err instanceof Error ? err.message : err
      );
    }
  }
  return readJson();
}

/** One product by URL slug. */
export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

/** Assert a slug is not taken by another product. */
async function assertSlugFree(slug: string, exceptId?: string) {
  const products = await getProducts();
  if (products.some((p) => p.slug === slug && p.id !== exceptId)) {
    throw new CatalogError(`The slug "${slug}" is already in the register.`);
  }
}

/** Create a product. Returns the stored, normalised product. */
export async function createProduct(input: ProductInput): Promise<Product> {
  const product = normalizeProduct(input);
  if (!product.img) {
    throw new CatalogError("A main product image is required.");
  }
  await assertSlugFree(product.slug);

  const sb = supabase();
  if (sb) {
    try {
      const { data: last } = await sb
        .from(TABLE)
        .select("position")
        .order("position", { ascending: false })
        .limit(1);
      const position = (last?.[0]?.position ?? 0) + 1;
      const { error } = await sb
        .from(TABLE)
        .insert({ id: product.id, ...productToPatch(product), position });
      if (error) throw error;
      return product;
    } catch (err) {
      if (err instanceof CatalogError) throw err;
      console.warn(
        "[catalog] Supabase create failed — writing to JSON instead:",
        err instanceof Error ? err.message : err
      );
    }
  }

  const products = await readJson();
  // JSON keeps its own id-space; regenerate to avoid collisions with seeds
  const stored: Product = { ...product, id: randomUUID() };
  await writeJson([...products, stored]);
  return stored;
}

/** Update a product by id. Pass the full (edited) product payload. */
export async function updateProduct(
  id: string,
  input: ProductInput
): Promise<Product> {
  const product = normalizeProduct({ ...input, id });
  if (!product.img) {
    throw new CatalogError("A main product image is required.");
  }
  await assertSlugFree(product.slug, id);

  const sb = supabase();
  if (sb) {
    try {
      const { error } = await sb
        .from(TABLE)
        .update(productToPatch(product))
        .eq("id", id)
        .select("id");
      if (error) throw error;
      return product;
    } catch (err) {
      if (err instanceof CatalogError) throw err;
      console.warn(
        "[catalog] Supabase update failed — writing to JSON instead:",
        err instanceof Error ? err.message : err
      );
    }
  }

  const products = await readJson();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) throw new CatalogError("Product not found in the register.");
  const next = [...products];
  next[idx] = product;
  await writeJson(next);
  return product;
}

/** Delete a product by id. Returns true when a row/file entry was removed. */
export async function deleteProduct(id: string): Promise<boolean> {
  const sb = supabase();
  if (sb) {
    try {
      const { data, error } = await sb
        .from(TABLE)
        .delete()
        .eq("id", id)
        .select("id");
      if (error) throw error;
      if (data && data.length > 0) return true;
      // not in Supabase — maybe it only exists in the JSON fallback
    } catch (err) {
      console.warn(
        "[catalog] Supabase delete failed — trying JSON instead:",
        err instanceof Error ? err.message : err
      );
    }
  }
  const products = await readJson();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  await writeJson(next);
  return true;
}

/** Directory where JSON-mode uploads are stored (served via /api/uploads). */
export const uploadDir = UPLOAD_DIR;
