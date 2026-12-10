import { NextResponse } from "next/server";
import { syncJsonToSupabase } from "@/lib/catalog";
import {
  catalogError,
  requireAdmin,
  revalidateStorefront,
} from "@/lib/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Sync local JSON catalogs (products.json + accessories.json) into Supabase. */
export async function POST() {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const result = await syncJsonToSupabase();
    revalidateStorefront();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return catalogError(err);
  }
}
