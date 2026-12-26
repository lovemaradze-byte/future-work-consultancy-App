import { SearchForm } from "@/components/directory/search-form";
import { ProviderCard } from "@/components/directory/provider-card";
import { searchProviders } from "@/lib/queries/providers";

function first(value: string | string[] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  return v && v.trim() ? v.trim() : undefined;
}

export async function Directory({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const defaults = {
    q: first(sp.q),
    category: first(sp.category),
    city: first(sp.city),
  };

  const providers = await searchProviders(defaults);

  return (
    <>
      <SearchForm defaults={defaults} />

      <div className="mt-6">
        {providers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
            No one matching that search yet. Try a different category or area.
          </p>
        ) : (
          <>
            <p className="mb-3 text-sm text-neutral-500">
              {providers.length} {providers.length === 1 ? "person" : "people"} found
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {providers.map((provider) => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
