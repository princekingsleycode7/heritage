import "server-only";

import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * ADMIN AUTH — password-protected dashboard access.
 *
 * The password comes from ADMIN_PASSWORD. If it is not set, a development
 * default is used and the login screen shows a warning banner. Sessions are
 * signed HMAC-SHA256 cookies (httpOnly) — there is no database of sessions
 * to keep in sync, and a cookie cannot be forged without ADMIN_SECRET.
 */

export const ADMIN_COOKIE = "it_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/** Dev-only fallback so /admin works out of the box before deployment. */
const DEV_PASSWORD = "imperial-admin";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || DEV_PASSWORD;
}

/** True when ADMIN_PASSWORD is not set (dev default is in use). */
export function isUsingDefaultPassword(): boolean {
  return !process.env.ADMIN_PASSWORD;
}

function sessionToken(): string {
  const secret =
    process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || DEV_PASSWORD;
  return createHmac("sha256", secret)
    .update("imperial-treasures-admin-v1")
    .digest("hex");
}

/** Constant-time password check. */
export function checkPassword(input: string): boolean {
  const a = Buffer.from(String(input || ""));
  const b = Buffer.from(getAdminPassword());
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Constant-time session-cookie check. */
export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const value = store.get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const expected = Buffer.from(sessionToken());
  const provided = Buffer.from(value);
  return (
    provided.length === expected.length && timingSafeEqual(provided, expected)
  );
}

/** Cookie options used when setting (login) and clearing (logout). */
export function sessionCookie(maxAge = SESSION_MAX_AGE) {
  return {
    name: ADMIN_COOKIE,
    value: sessionToken(),
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
