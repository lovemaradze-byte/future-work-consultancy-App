import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// A plain (cookie-free) client for anonymous, publicly-readable data such as
// the provider directory. Safe to call from inside a `'use cache'` function,
// unlike the cookie-based server client in `./server.ts`. See the comment in
// lib/supabase/client.ts about why no `Database` generic.
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
