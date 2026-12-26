"use client";

import { useActionState } from "react";
import { updateProviderProfile, type ActionState } from "@/lib/actions/profile";
import { ProviderFields } from "@/components/profile/provider-fields";
import type { ProfileRow, ProviderProfileRow } from "@/lib/supabase/types";

const inputClass =
  "rounded-lg border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export function EditProfileForm({
  profile,
  listing,
}: {
  profile: ProfileRow;
  listing: ProviderProfileRow;
}) {
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    updateProviderProfile,
    undefined
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">Your name</span>
        <input
          type="text"
          name="full_name"
          required
          defaultValue={profile.full_name}
          className={inputClass}
        />
      </label>

      <ProviderFields defaults={listing} />

      {state && !state.error && (
        <p className="text-sm font-medium text-green-700">Saved.</p>
      )}
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
      >
        {isPending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
