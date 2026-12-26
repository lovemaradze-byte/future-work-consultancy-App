import { createBrowserClient } from "@supabase/ssr";

// Not using the `Database` generic here: our hand-written type doesn't match
// the shape supabase-js's generics expect (Insert/Update/Relationships), and
// fighting that adds more risk than the type safety is worth for this app's
// size. Read paths use `.returns<T>()` at the call site instead (see
// lib/queries/providers.ts) where precise typing matters.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
