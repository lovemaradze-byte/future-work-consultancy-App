import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { ProviderListing, ProviderProfileRow } from "@/lib/supabase/types";

export type ProviderSearch = {
  category?: string;
  city?: string;
  q?: string;
};

// The hand-written Database type below doesn't declare FK relationships, so
// supabase-js can't infer the shape of the embedded `profiles(...)` select at
// the type level. `.returns<T>()` asserts the shape we know PostgREST sends.
type RowWithProfile = ProviderProfileRow & {
  profiles: { full_name: string; phone: string } | null;
};

// Public, anonymous-safe directory search. Cached briefly and tagged so a
// provider's own edit (via updateTag('providers') in lib/actions/profile.ts)
// is visible immediately, while other visitors get a fast cached shell.
export async function searchProviders({
  category,
  city,
  q,
}: ProviderSearch): Promise<ProviderListing[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("providers");

  const supabase = createPublicClient();

  let query = supabase
    .from("provider_profiles")
    .select("*, profiles(full_name, phone)")
    .eq("is_published", true)
    .order("updated_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }
  if (city) {
    query = query.ilike("city", `%${city}%`);
  }
  if (q) {
    const escaped = q.replace(/[%,]/g, "");
    query = query.or(
      `skills.ilike.%${escaped}%,bio.ilike.%${escaped}%,category.ilike.%${escaped}%`
    );
  }

  const { data, error } = await query.returns<RowWithProfile[]>();
  if (error || !data) return [];

  return data
    .filter((row): row is RowWithProfile & { profiles: { full_name: string; phone: string } } =>
      Boolean(row.profiles)
    )
    .map(({ profiles, ...rest }) => ({
      ...rest,
      full_name: profiles.full_name,
      phone: profiles.phone,
    }));
}

export async function getProviderById(id: string): Promise<ProviderListing | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("providers");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("provider_profiles")
    .select("*, profiles(full_name, phone)")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  const row = data as unknown as RowWithProfile | null;
  if (error || !row || !row.profiles) return null;

  const { profiles, ...rest } = row;
  return { ...rest, full_name: profiles.full_name, phone: profiles.phone };
}
