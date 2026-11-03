import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { getCatalogSource, uploadDir } from "@/lib/catalog";
import { requireAdmin } from "@/lib/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BUCKET = "product-images";
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED = new Set(["jpg", "jpeg", "png", "webp", "avif", "gif"]);

/**
 * Product image upload.
 *  • Supabase configured → uploads to the public `product-images` Storage
 *    bucket and returns its public URL (works in production).
 *  • Otherwise (development) → stores the file under data/uploads and serves
 *    it through /api/uploads/<name>.
 */
export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are allowed." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image is too large — keep it under 8 MB." },
        { status: 400 }
      );
    }

    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    if (!ALLOWED.has(ext)) {
      return NextResponse.json(
        { error: "Use a JPG, PNG, WEBP, AVIF or GIF image." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base = path
      .basename(file.name, `.${ext}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);
    const name = `${Date.now()}-${base || "piece"}-${randomUUID().slice(0, 8)}.${ext}`;

    // ── Supabase Storage (production path) ──
    const source = getCatalogSource();
    if (source === "supabase") {
      const { createClient } = await import("@supabase/supabase-js");
      const url =
        process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      const sb = createClient(url as string, key as string, {
        auth: { persistSession: false },
      });
      const { error } = await sb.storage
        .from(BUCKET)
        .upload(name, buffer, { contentType: file.type, upsert: false });
      if (error) throw error;
      const { data } = sb.storage.from(BUCKET).getPublicUrl(name);
      return NextResponse.json({ url: data.publicUrl, storage: "supabase" });
    }

    // ── Local development path ──
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, name), buffer);
    return NextResponse.json({
      url: `/api/uploads/${name}`,
      storage: "local",
    });
  } catch (err) {
    console.error("[admin-upload]", err);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
