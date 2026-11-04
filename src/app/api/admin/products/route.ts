import { NextResponse } from "next/server";
import { createProduct, getCatalogSource, getProducts } from "@/lib/catalog";
import {
  catalogError,
  requireAdmin,
  revalidateStorefront,
} from "@/lib/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** List the catalog (admin view). */
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const products = await getProducts();
  return NextResponse.json({
    products,
    source: getCatalogSource(),
  });
}

/** Create a product. */
export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await req.json();
    const product = await createProduct(body ?? {});
    revalidateStorefront();
    return NextResponse.json({ product, source: getCatalogSource() });
  } catch (err) {
    return catalogError(err);
  }
}
