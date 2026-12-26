# Jobbr — local services marketplace

A directory where people doing general work and specialised trades (gardening,
plumbing, cleaning, car guarding, hairdressing, tutoring, etc.) list a public
profile, and clients search and contact them directly by phone or WhatsApp.

Built with Next.js 16 (App Router, Cache Components) and Supabase
(Postgres database, phone/SMS authentication, file storage for photos).

> "Jobbr" is just a placeholder name — it only appears in
> `src/app/layout.tsx` (page title) and `src/components/nav/navbar.tsx` (logo
> text), so it's a two-line change to rename.

## How it's organised

- `src/app/` — pages (App Router)
  - `/` — public directory with search/filter (category, city, keyword)
  - `/providers/[id]` — a provider's public profile with Call / WhatsApp buttons
  - `/sign-in` — phone number + SMS code sign-in (no passwords)
  - `/onboarding` — first-time setup: pick "offer services" or "find help", providers fill in their listing
  - `/dashboard` — a signed-in provider edits or publishes/unpublishes their own listing
- `src/lib/supabase/` — Supabase client helpers (browser, server/cookie-based, and a cookie-free public client used by cached queries)
- `src/lib/actions/` — Server Actions (mutations: onboarding, profile edits, publish toggle, sign-out)
- `src/lib/queries/providers.ts` — cached, public directory search
- `src/proxy.ts` — refreshes the Supabase auth cookie on every request (Next.js 16 renamed `middleware.ts` to `proxy.ts`)
- `supabase/schema.sql` — the whole database schema, run once in your Supabase project

The two original files at the repo root (`future-work-app.html` and
`FutureWorkConsultancy (1).jsx`) are an earlier, unrelated prototype and were
left untouched.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com), create a free project.
2. In **SQL Editor**, paste the contents of `supabase/schema.sql` and run it.
   This creates the `profiles` / `provider_profiles` tables, Row Level
   Security policies, and the public `avatars` storage bucket.
3. In **Authentication → Sign In / Providers → Phone**, enable the Phone
   provider. Phone OTP delivery needs a real SMS provider wired in
   underneath — Supabase supports **Twilio**, **Twilio Verify**,
   **MessageBird**, **Vonage** or **TextLocal**. You'll need an account with
   one of them (Twilio's trial tier works fine for testing) and to enter its
   credentials on that same settings page.
4. In **Project Settings → API**, copy the **Project URL** and the
   **anon public** key.

## 2. Configure the app

```bash
cp .env.local.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from step 1.4.

## 3. Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with a real
phone number to receive an SMS code (this requires step 1.3 to be fully
configured — until then, sign-in will fail when Supabase tries to send the
SMS).

## 4. Deploy

Any Next.js host works (e.g. [Vercel](https://vercel.com/new)); set the same
two environment variables there. No separate backend deploy is needed —
Supabase hosts the database, auth and file storage.

## Extending it

- **Categories** are a fixed list in `src/lib/categories.ts`. Moving them to
  an admin-managed database table later is a non-breaking change, since the
  `category` column just stores the label as text.
- **Reviews, in-app messaging, job requests/bookings** aren't built yet —
  the schema and RLS policies in `supabase/schema.sql` are a reasonable
  starting point to add tables for them.
- Search currently matches category, skills and bio text, and an exact/partial
  city match — not the provider's name. Add a `profiles!inner(full_name)` or
  value to `src/lib/queries/providers.ts`'s `.or()` filter to include it.
