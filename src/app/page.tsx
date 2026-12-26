import { Suspense } from "react";
import { Directory } from "@/components/directory/directory";
import { DirectorySkeleton } from "@/components/directory/directory-skeleton";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Find local help, fast.
        </h1>
        <p className="mt-2 max-w-2xl text-neutral-600">
          Browse people offering general work and specialised trades near you —
          gardeners, cleaners, electricians, mechanics and more — and contact
          them directly.
        </p>
      </section>

      <Suspense fallback={<DirectorySkeleton />}>
        <Directory searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
