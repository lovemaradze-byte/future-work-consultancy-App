"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isLikelyValidPhone, normalizePhone } from "@/lib/phone";

type Step = "phone" | "code";

export function SignInForm() {
  const router = useRouter();
  const supabase = createClient();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function sendCode() {
    setError(null);
    if (!isLikelyValidPhone(phone)) {
      setError("Enter a valid phone number, e.g. +27 71 234 5678");
      return;
    }
    startTransition(async () => {
      const { error } = await supabase.auth.signInWithOtp({
        phone: normalizePhone(phone),
      });
      if (error) {
        setError(error.message);
        return;
      }
      setStep("code");
    });
  }

  function verifyCode() {
    setError(null);
    if (code.trim().length < 4) {
      setError("Enter the code we sent you");
      return;
    }
    startTransition(async () => {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: normalizePhone(phone),
        token: code.trim(),
        type: "sms",
      });
      if (error) {
        setError(error.message);
        return;
      }

      const userId = data.user?.id;
      if (!userId) {
        setError("Something went wrong signing you in. Try again.");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (!profile) {
        router.push("/onboarding");
      } else if (profile.role === "provider") {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
      router.refresh();
    });
  }

  if (step === "phone") {
    return (
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-700">Phone number</span>
          <input
            type="tel"
            inputMode="tel"
            autoFocus
            placeholder="+27 71 234 5678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendCode()}
            className="rounded-lg border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          onClick={sendCode}
          disabled={isPending}
          className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send code"}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-neutral-600">
        We sent a code to <span className="font-medium">{normalizePhone(phone)}</span>.
      </p>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">Verification code</span>
        <input
          type="text"
          inputMode="numeric"
          autoFocus
          placeholder="123456"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && verifyCode()}
          className="rounded-lg border border-neutral-300 px-4 py-3 text-base tracking-widest outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        onClick={verifyCode}
        disabled={isPending}
        className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
      >
        {isPending ? "Verifying…" : "Verify & continue"}
      </button>
      <button
        onClick={() => setStep("phone")}
        className="text-sm text-neutral-500 underline underline-offset-2"
      >
        Use a different number
      </button>
    </div>
  );
}
