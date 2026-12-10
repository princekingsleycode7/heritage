import "server-only";

import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "./admin-auth";
import { CatalogError } from "./catalog";

/** Returns a 401 response when the caller is not the admin, else null. */
export async function requireAdmin(): Promise<NextResponse | null> {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "Not authorised. Please sign in again." },
      { status: 401 }
    );
  }
  return null;
}

/** Bust the cached storefront pages after any catalog mutation. */
export function revalidateStorefront() {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/shop/[slug]", "page");
  revalidatePath("/studs-and-cuffs");
  revalidatePath("/studs-and-cuffs/[slug]", "page");
}

/** Map catalog errors to clean API responses. */
export function catalogError(err: unknown): NextResponse {
  if (err instanceof CatalogError) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
  console.error("[admin-api]", err);
  return NextResponse.json(
    { error: "Something went wrong at the atelier. Please try again." },
    { status: 500 }
  );
}
