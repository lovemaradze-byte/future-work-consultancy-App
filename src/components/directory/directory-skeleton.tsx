export function DirectorySkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div className="h-10 rounded-lg bg-neutral-200 sm:col-span-2" />
        <div className="h-10 rounded-lg bg-neutral-200" />
        <div className="h-10 rounded-lg bg-neutral-200" />
        <div className="h-10 rounded-lg bg-neutral-200 sm:col-span-4" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-neutral-200" />
        ))}
      </div>
    </div>
  );
}
