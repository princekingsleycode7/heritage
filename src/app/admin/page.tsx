import type { Metadata } from "next";
import { Crown } from "lucide-react";
import {
  isAdminAuthenticated,
  isUsingDefaultPassword,
} from "@/lib/admin-auth";
import { getCatalogSource, getProducts } from "@/lib/catalog";
import { getAccessories } from "@/lib/accessories-catalog";
import { getSupabaseConfig } from "@/lib/supabase-server";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Atelier Desk — Imperial Treasures",
  robots: { index: false, follow: false },
};

/**
 * /admin — password-protected catalog dashboard.
 * Server component: decides between the login screen and the dashboard.
 */
export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return (
      <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-cosmic px-6 py-16 text-cream">
        <div aria-hidden className="grain-overlay" />
        <div
          aria-hidden
          className="gold-halo pointer-events-none absolute inset-0"
        />
        <div className="relative w-full max-w-sm">
          <div className="mb-10 flex flex-col items-center text-center">
            <span className="flex size-14 items-center justify-center border border-gold/40 bg-cosmic-soft">
              <Crown className="size-6 text-gold" strokeWidth={1.5} />
            </span>
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.4em] text-gold">
              Imperial Treasures
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-none">
              The Atelier Desk
            </h1>
            <p className="mt-3 text-[13px] leading-relaxed text-cream/60">
              Private access — enter the house password to manage the Imperial
              Register.
            </p>
          </div>
          <AdminLogin usingDefaultPassword={isUsingDefaultPassword()} />
        </div>
      </main>
    );
  }

  const [products, accessories, source] = await Promise.all([
    getProducts(),
    getAccessories(),
    Promise.resolve(getCatalogSource()),
  ]);
  const supabaseConfigured = Boolean(getSupabaseConfig());

  return (
    <main className="relative min-h-svh bg-cosmic text-cream">
      <div aria-hidden className="grain-overlay" />
      <AdminDashboard
        initialProducts={products}
        initialAccessories={accessories}
        source={source}
        supabaseConfigured={supabaseConfigured}
        usingDefaultPassword={isUsingDefaultPassword()}
      />
    </main>
  );
}
