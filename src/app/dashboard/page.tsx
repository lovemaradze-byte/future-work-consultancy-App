import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EditProfileForm } from "@/components/profile/edit-profile-form";
import { PublishToggle } from "@/components/profile/publish-toggle";

// Entirely gated on the signed-in user's own data — no shared static shell.
export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) redirect("/onboarding");
  if (profile.role !== "provider") redirect("/");

  const { data: listing } = await supabase
    .from("provider_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!listing) redirect("/onboarding");

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">My listing</h1>
          <p className="mt-1 text-sm text-neutral-600">
            {listing.is_published ? (
              <>
                Visible to clients now.{" "}
                <Link href={`/providers/${user.id}`} className="underline underline-offset-2">
                  View your public page
                </Link>
              </>
            ) : (
              "Hidden from clients — publish it when you're ready."
            )}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <PublishToggle isPublished={listing.is_published} />
      </div>

      <EditProfileForm profile={profile} listing={listing} />
    </main>
  );
}
