import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OnboardingForm } from "@/components/profile/onboarding-form";

// This whole page is gated on the signed-in user's auth/profile state, so
// there's no useful static shell to prerender ahead of that check.
export const instant = false;

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile) {
    redirect(profile.role === "provider" ? "/dashboard" : "/");
  }

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-12">
      <h1 className="text-2xl font-bold text-neutral-900">Set up your account</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Takes a minute. You can edit everything later.
      </p>
      <div className="mt-6">
        <OnboardingForm />
      </div>
    </main>
  );
}
