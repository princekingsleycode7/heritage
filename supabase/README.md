# Supabase setup — Imperial Treasures catalog

The site uses **Supabase by default** as soon as its keys are present in the
environment. Without keys (i.e. during development) it automatically falls
back to a local JSON file (`data/products.json`), which is seeded from the
house catalog on first run. The JSON file is a **development convenience
only** — in production, keep the Supabase keys set.

## 1. Create the schema

1. Open your Supabase project → **SQL Editor**.
2. Paste the whole of [`schema.sql`](./schema.sql) and run it.
   This creates the `products` table, a public read policy, the
   `product-images` storage bucket, and seeds the current Imperial Register.

## 2. Set the environment variables

Add these to your hosting provider (Vercel, Render, a VPS…) and `.env.local`
for local testing:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-secret-jwt>
# Optional alternative to the service-role key (read/write without bypassing RLS):
# SUPABASE_ANON_KEY=<anon-public-key>
```

Keys live in **Supabase Dashboard → Project Settings → API**. Prefer the
service-role key: all writes happen server-side (admin API routes), never in
the browser.

## 3. Set the admin password

```bash
ADMIN_PASSWORD=<your-secret-house-password>
# Optional — random string used to sign the admin session cookie:
# ADMIN_SECRET=<random-string>
```

If `ADMIN_PASSWORD` is not set, `/admin` uses the development default
`imperial-admin` and shows a warning banner. Always set it in production.

## 4. How switching works

| Condition | Catalog backend |
| --- | --- |
| `SUPABASE_URL` + a key are set | **Supabase** (default) |
| Supabase configured but unreachable | falls back to JSON, warning logged |
| No keys (development) | `data/products.json` |

The admin dashboard (`/admin`) shows which backend is currently active — a
green **Supabase** pill or an amber **Local JSON — dev** pill.

Uploaded images go to the Supabase `product-images` bucket when Supabase is
active, and to `data/uploads` (served via `/api/uploads/…`) in development.
