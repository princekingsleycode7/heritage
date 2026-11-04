"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertTriangle, Lock } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AdminLogin({
  usingDefaultPassword,
}: {
  usingDefaultPassword: boolean;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Incorrect password. Try again.");
        setBusy(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Could not reach the desk. Please try again.");
      setBusy(false);
    }
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="border border-cosmic-line bg-cosmic-soft/80 p-7 backdrop-blur-sm"
    >
      <label
        htmlFor="admin-password"
        className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold"
      >
        House Password
      </label>
      <div className="relative mt-3">
        <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-cream/40" />
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••"
          autoFocus
          autoComplete="current-password"
          className="w-full border border-cosmic-line bg-cosmic py-3.5 pl-11 pr-4 text-[15px] text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-gold/60"
        />
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 border border-red-900/50 bg-red-950/40 px-3.5 py-2.5 text-[12px] leading-snug text-red-300"
          role="alert"
        >
          {error}
        </motion.p>
      )}

      <button
        type="submit"
        disabled={busy || !password}
        className="mt-5 w-full bg-gold py-3.5 text-[11px] font-bold uppercase tracking-[0.35em] text-ink transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy ? "Opening…" : "Enter the Desk"}
      </button>

      {usingDefaultPassword && (
        <p className="mt-5 flex gap-2.5 border border-amber-900/40 bg-amber-950/30 px-3.5 py-3 text-[11.5px] leading-relaxed text-amber-300/90">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <span>
            Development mode — the password is the default{" "}
            <code className="bg-amber-950/60 px-1 py-0.5">imperial-admin</code>.
            Set <code className="bg-amber-950/60 px-1 py-0.5">ADMIN_PASSWORD</code>{" "}
            in your environment before going live.
          </span>
        </p>
      )}
    </motion.form>
  );
}
