import Link from "next/link";
import type { ProviderListing } from "@/lib/supabase/types";

export function ProviderCard({ provider }: { provider: ProviderListing }) {
  const location = [provider.area, provider.city].filter(Boolean).join(", ");

  return (
    <Link
      href={`/providers/${provider.id}`}
      className="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-orange-300 hover:shadow-sm"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 text-xl font-bold text-orange-700">
        {provider.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={provider.photo_url}
            alt={provider.full_name}
            className="h-full w-full object-cover"
          />
        ) : (
          provider.full_name.charAt(0).toUpperCase()
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate font-semibold text-neutral-900">{provider.full_name}</h3>
          {provider.rate_info && (
            <span className="shrink-0 text-xs font-medium text-neutral-500">
              {provider.rate_info}
            </span>
          )}
        </div>
        <p className="text-sm font-medium text-orange-700">{provider.category}</p>
        {location && <p className="text-sm text-neutral-500">{location}</p>}
        {provider.bio && (
          <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{provider.bio}</p>
        )}
      </div>
    </Link>
  );
}
