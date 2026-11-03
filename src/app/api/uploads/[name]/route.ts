import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { uploadDir } from "@/lib/catalog";

export const runtime = "nodejs";

const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
};

/**
 * Serves images uploaded through the admin in JSON (development) mode.
 * In production, uploads live in Supabase Storage and bypass this route.
 */
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ name: string }> }
) {
  const { name } = await ctx.params;
  // Only plain file names — no traversal.
  if (!/^[a-z0-9][a-z0-9._-]*$/i.test(name) || name.includes("..")) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const ext = (name.split(".").pop() || "").toLowerCase();
  if (!MIME[ext]) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const file = await fs.readFile(path.join(uploadDir, name));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": MIME[ext],
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
