import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;
let cachedKeySignature = "";

/** Returns the configured Supabase URL + key pair, or null if not set. */
export function getSupabaseConfig(): { url: string; key: string; isServiceRole: boolean } | null {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const anonKey = (
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  const key = serviceKey || anonKey;
  if (!url || !key) return null;
  return { url, key, isServiceRole: Boolean(serviceKey) };
}

/** Lazy singleton Supabase client that reacts if env credentials change. */
export function getSupabaseServerClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    cachedClient = null;
    cachedKeySignature = "";
    return null;
  }
  const sig = `${cfg.url}::${cfg.key}`;
  if (cachedClient && cachedKeySignature === sig) {
    return cachedClient;
  }
  try {
    cachedClient = createClient(cfg.url, cfg.key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    cachedKeySignature = sig;
  } catch {
    cachedClient = null;
    cachedKeySignature = "";
  }
  return cachedClient;
}
