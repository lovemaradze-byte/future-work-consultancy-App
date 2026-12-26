"use client";

import { useActionState, useState } from "react";
import { completeOnboarding, type ActionState } from "@/lib/actions/profile";
import { ProviderFields } from "@/components/profile/provider-fields";

const inputClass =
  "rounded-lg border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export function OnboardingForm() {
  const [role, setRole] = useState<"provider" | "client">("provider");
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    completeOnboarding,
    undefined
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <fieldset className="flex gap-3">
        <legend className="mb-1.5 text-sm font-medium text-neutral-700">I want to…</legend>
        <label
          className={`flex-1 cursor-pointer rounded-lg border px-4 py-3 text-center text-sm font-semibold transition ${
            role === "provider"
              ? "border-orange-600 bg-orange-50 text-orange-700"
              : "border-neutral-300 text-neutral-600"
          }`}
        >
          <input
            type="radio"
            name="role"
            value="provider"
            checked={role === "provider"}
            onChange={() => setRole("provider")}
            className="sr-only"
          />
          Offer my services
        </label>
        <label
          className={`flex-1 cursor-pointer rounded-lg border px-4 py-3 text-center text-sm font-semibold transition ${
            role === "client"
              ? "border-orange-600 bg-orange-50 text-orange-700"
              : "border-neutral-300 text-neutral-600"
          }`}
        >
          <input
            type="radio"
            name="role"
            value="client"
            checked={role === "client"}
            onChange={() => setRole("client")}
            className="sr-only"
          />
          Find someone to hire
        </label>
      </fieldset>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">Your name</span>
        <input type="text" name="full_name" required placeholder="Full name" className={inputClass} />
      </label>

      {role === "provider" && <ProviderFields />}

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
      >
        {isPending ? "Saving…" : role === "provider" ? "Create my listing" : "Continue"}
      </button>
    </form>
  );
}
