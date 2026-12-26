import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProviderById } from "@/lib/queries/providers";

function waLink(whatsappOrPhone: string, message: string) {
  const digits = whatsappOrPhone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default function ProviderPage({ params }: PageProps<"/providers/[id]">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10">
      <Link href="/" className="text-sm text-neutral-500 underline underline-offset-2">
        ← Back to search
      </Link>
      <div className="mt-4">
        <Suspense fallback={<ProviderSkeleton />}>
          <ProviderDetail params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function ProviderDetail({ params }: Pick<PageProps<"/providers/[id]">, "params">) {
  const { id } = await params;
  const provider = await getProviderById(id);
  if (!provider) notFound();

  const location = [provider.area, provider.city].filter(Boolean).join(", ");
  const contactNumber = provider.whatsapp || provider.phone;
  const message = `Hi ${provider.full_name}, I found your listing and I'm looking for help with ${provider.category}.`;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 text-2xl font-bold text-orange-700">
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
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-neutral-900">{provider.full_name}</h1>
          <p className="font-medium text-orange-700">{provider.category}</p>
          {location && <p className="text-neutral-500">{location}</p>}
        </div>
      </div>

      {provider.bio && <p className="mt-4 whitespace-pre-line text-neutral-700">{provider.bio}</p>}

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        {provider.skills && (
          <div className="col-span-2">
            <dt className="text-neutral-500">Skills</dt>
            <dd className="font-medium text-neutral-800">{provider.skills}</dd>
          </div>
        )}
        {provider.years_experience != null && (
          <div>
            <dt className="text-neutral-500">Experience</dt>
            <dd className="font-medium text-neutral-800">{provider.years_experience} years</dd>
          </div>
        )}
        {provider.rate_info && (
          <div>
            <dt className="text-neutral-500">Rate</dt>
            <dd className="font-medium text-neutral-800">{provider.rate_info}</dd>
          </div>
        )}
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={`tel:${provider.phone}`}
          className="flex-1 rounded-lg bg-neutral-900 px-4 py-3 text-center font-semibold text-white transition hover:bg-neutral-700"
        >
          Call {provider.phone}
        </a>
        <a
          href={waLink(contactNumber, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-700"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

function ProviderSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex items-start gap-4">
        <div className="h-20 w-20 shrink-0 rounded-full bg-neutral-200" />
        <div className="flex-1 space-y-2">
          <div className="h-6 w-1/2 rounded bg-neutral-200" />
          <div className="h-4 w-1/3 rounded bg-neutral-200" />
        </div>
      </div>
      <div className="mt-6 h-12 rounded-lg bg-neutral-200" />
    </div>
  );
}
