import { NextResponse } from "next/server";
import {
  checkPassword,
  isUsingDefaultPassword,
  sessionCookie,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const password = String(body?.password ?? "");

  if (!password || !checkPassword(password)) {
    return NextResponse.json(
      { error: "Incorrect password. Try again." },
      { status: 401 }
    );
  }

  const res = NextResponse.json({
    ok: true,
    usingDefaultPassword: isUsingDefaultPassword(),
  });
  res.cookies.set(sessionCookie());
  return res;
}
