import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  // maxAge 0 clears the cookie
  res.cookies.set(sessionCookie(0));
  return res;
}
