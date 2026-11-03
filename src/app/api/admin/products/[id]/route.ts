import { NextResponse } from "next/server";
import { deleteProduct, updateProduct } from "@/lib/catalog";
import {
  catalogError,
  requireAdmin,
  revalidateStorefront,
} from "@/lib/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** Update a product by id. */
export async function PATCH(req: Request, ctx: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const product = await updateProduct(id, body ?? {});
    revalidateStorefront();
    return NextResponse.json({ product });
  } catch (err) {
    return catalogError(err);
  }
}

/** Delete a product by id. */
export async function DELETE(_req: Request, ctx: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { id } = await ctx.params;
    const removed = await deleteProduct(id);
    if (!removed) {
      return NextResponse.json(
        { error: "That piece is not in the register." },
        { status: 404 }
      );
    }
    revalidateStorefront();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return catalogError(err);
  }
}
