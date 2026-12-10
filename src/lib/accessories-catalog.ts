import "server-only";

import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { SEED_ACCESSORIES, type Accessory } from "./accessories";
import { slugify } from "./products";
import { getSupabaseServerClient } from "./supabase-server";

const TABLE = "accessories";
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "accessories.json");

const DEFAULT_LEAD_TIME =
  "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.";

type AccessoryInput = Partial<Omit<Accessory, "id" | "slug">> & {
  slug?: string;
  id?: string;
};

export function normalizeAccessory(raw: AccessoryInput): Accessory {
  const name = (raw.name || "Untitled Piece").trim();
  const img = (raw.img || "").trim();
  const slug = slugify(raw.slug || name) || `accessory-${Date.now()}`;

  const gallery =
    raw.gallery && raw.gallery.length > 0
      ? raw.gallery
          .filter((g) => g && g.src)
          .map((g) => ({
            src: g.src.trim(),
            label: (g.label || "The Set").trim(),
            alt: (g.alt || raw.alt || name).trim(),
          }))
      : img
        ? [{ src: img, label: "The Set", alt: (raw.alt || name).trim() }]
        : [];

  return {
    id: (raw.id || randomUUID()).trim(),
    slug,
    name,
    line: (raw.line || "").trim(),
    img,
    badge: raw.badge?.trim() || undefined,
    alt: (raw.alt || name).trim(),
    short: (raw.short || "").trim(),
    opening: (raw.opening || "Crafted for Presence. Worn Worldwide.").trim(),
    worlds: {
      kicker: raw.worlds?.kicker?.trim() || "One detail, two wardrobes.",
      delta: {
        title: raw.worlds?.delta?.title?.trim() || `In the Delta — ${name}`,
        body:
          raw.worlds?.delta?.body?.trim() ||
          "Rooted in the Niger Delta tradition of closing Etibo and Senator attire with hand-finished collar and cuff studs.",
      },
      world: {
        title: raw.worlds?.world?.title?.trim() || "In the world — finishing presence",
        body:
          raw.worlds?.world?.body?.trim() ||
          "Contemporary elegance and individuality for modern tailoring and formalwear.",
      },
    },
    wear: {
      heritage: {
        title: raw.wear?.heritage?.title?.trim() || "Wear it heritage",
        body:
          raw.wear?.heritage?.body?.trim() ||
          "With Etibo, Woko, Senator kaftans, or traditional regalia for celebrations.",
      },
      corporate: {
        title: raw.wear?.corporate?.title?.trim() || "Wear it corporate",
        body:
          raw.wear?.corporate?.body?.trim() ||
          "With French-cuff shirts and evening tailoring for galas and formal rooms.",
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

export async function readAccessoriesJson(): Promise<Accessory[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((a) => normalizeAccessory(a));
    }
  } catch {
    /* missing or unreadable — seed below */
  }
  const seeded = SEED_ACCESSORIES.map((a) => normalizeAccessory(a));
  try {
    await writeAccessoriesJson(seeded);
  } catch {
    /* read-only FS — serve from memory */
  }
  return seeded;
}

export async function writeAccessoriesJson(accessories: Accessory[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(accessories, null, 2), "utf8");
}

type AccessoryRow = {
  id: string;
  slug: string;
  name: string;
  line: string | null;
  img: string;
  badge: string | null;
  alt: string | null;
  short: string | null;
  opening: string | null;
  worlds: Accessory["worlds"] | null;
  wear: Accessory["wear"] | null;
  details: Accessory["details"] | null;
  colors: Accessory["colors"] | null;
  colors_note: string | null;
  closing: string | null;
  availability: string | null;
  lead_time: string | null;
  gallery: Accessory["gallery"] | null;
  position: number | null;
};

function rowToAccessory(r: AccessoryRow): Accessory {
  return normalizeAccessory({
    id: r.id,
    slug: r.slug,
    name: r.name,
    line: r.line ?? "",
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

export function accessoryToRow(a: Accessory, position: number) {
  return {
    id: a.id,
    slug: a.slug,
    name: a.name,
    line: a.line,
    img: a.img,
    badge: a.badge ?? null,
    alt: a.alt,
    short: a.short,
    opening: a.opening,
    worlds: a.worlds,
    wear: a.wear,
    details: a.details,
    colors: a.colors ?? null,
    colors_note: a.colorsNote ?? null,
    closing: a.closing,
    availability: a.availability,
    lead_time: a.leadTime,
    gallery: a.gallery,
    position,
    updated_at: new Date().toISOString(),
  };
}

/** Full Studs & Cuffs catalog, in display order. */
export async function getAccessories(): Promise<Accessory[]> {
  const sb = getSupabaseServerClient();
  if (sb) {
    try {
      const { data, error } = await sb
        .from(TABLE)
        .select("*")
        .order("position", { ascending: true });
      if (error) throw error;
      if (data && data.length > 0) return data.map(rowToAccessory);
      if (data && data.length === 0) return [];
    } catch (err) {
      console.warn(
        "[accessories-catalog] Supabase unavailable — falling back to JSON:",
        err instanceof Error ? err.message : err
      );
    }
  }
  return readAccessoriesJson();
}

/** One Studs & Cuffs piece by URL slug. */
export async function getAccessoryBySlug(slug: string): Promise<Accessory | null> {
  const list = await getAccessories();
  return list.find((a) => a.slug === slug) ?? null;
}
