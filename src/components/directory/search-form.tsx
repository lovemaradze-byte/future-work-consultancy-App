import { CATEGORIES } from "@/lib/categories";

const inputClass =
  "rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export function SearchForm({
  defaults,
}: {
  defaults: { category?: string; city?: string; q?: string };
}) {
  return (
    <form method="GET" action="/" className="grid grid-cols-1 gap-3 sm:grid-cols-4">
      <input
        type="text"
        name="q"
        placeholder="Search by skill (e.g. plumbing)"
        defaultValue={defaults.q ?? ""}
        className={`${inputClass} sm:col-span-2`}
      />
      <select name="category" defaultValue={defaults.category ?? ""} className={inputClass}>
        <option value="">All categories</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="city"
        placeholder="City / town"
        defaultValue={defaults.city ?? ""}
        className={inputClass}
      />
      <button
        type="submit"
        className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 sm:col-span-4"
      >
        Search
      </button>
    </form>
  );
}
