"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES } from "@/lib/categories";

export type ActionState = { error?: string } | undefined;

function readProviderFields(formData: FormData) {
  const category = (formData.get("category") as string) ?? "";
  const city = ((formData.get("city") as string) ?? "").trim();
  const area = ((formData.get("area") as string) ?? "").trim() || null;
  const bio = ((formData.get("bio") as string) ?? "").trim() || null;
  const whatsapp = ((formData.get("whatsapp") as string) ?? "").trim() || null;
  const rate_info = ((formData.get("rate_info") as string) ?? "").trim() || null;
  const skills = ((formData.get("skills") as string) ?? "").trim() || null;
  const yearsRaw = formData.get("years_experience") as string;
  const years_experience = yearsRaw ? Number(yearsRaw) : null;

  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) {
    return { error: "Choose a valid category." } as const;
  }
  if (!city) {
    return { error: "City / town is required." } as const;
  }

  return {
    fields: { category, city, area, bio, whatsapp, rate_info, skills, years_experience },
  } as const;
}

async function uploadPhotoIfProvided(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  formData: FormData
): Promise<{ photo_url?: string; error?: string }> {
  const photo = formData.get("photo");
  if (!(photo instanceof File) || photo.size === 0) return {};

  const ext = photo.name.split(".").pop() || "jpg";
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, photo, { upsert: true, contentType: photo.type || undefined });

  if (uploadError) return { error: uploadError.message };

  const { data } = supabase.storage.from("avatars").getPublicUrl(path);
  return { photo_url: data.publicUrl };
}

export async function completeOnboarding(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const role = formData.get("role") as string;
  const fullName = ((formData.get("full_name") as string) ?? "").trim();

  if (!fullName) return { error: "Please enter your name." };
  if (role !== "provider" && role !== "client") {
    return { error: "Choose how you'd like to use the app." };
  }

  const { error: profileError } = await supabase.from("profiles").upsert({
    id: user.id,
    role,
    full_name: fullName,
    phone: user.phone ?? "",
  });
  if (profileError) return { error: profileError.message };

  if (role === "provider") {
    const parsed = readProviderFields(formData);
    if ("error" in parsed) return parsed;

    const { photo_url, error: photoError } = await uploadPhotoIfProvided(
      supabase,
      user.id,
      formData
    );
    if (photoError) return { error: photoError };

    const { error: providerError } = await supabase.from("provider_profiles").upsert({
      id: user.id,
      ...parsed.fields,
      ...(photo_url ? { photo_url } : {}),
      is_published: true,
    });
    if (providerError) return { error: providerError.message };
    updateTag("providers");
  }

  revalidatePath("/", "layout");
  redirect(role === "provider" ? "/dashboard" : "/");
}

export async function updateProviderProfile(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const fullName = ((formData.get("full_name") as string) ?? "").trim();
  if (!fullName) return { error: "Please enter your name." };

  const parsed = readProviderFields(formData);
  if ("error" in parsed) return parsed;

  const { photo_url, error: photoError } = await uploadPhotoIfProvided(
    supabase,
    user.id,
    formData
  );
  if (photoError) return { error: photoError };

  const { error: nameError } = await supabase
    .from("profiles")
    .update({ full_name: fullName })
    .eq("id", user.id);
  if (nameError) return { error: nameError.message };

  const { error: providerError } = await supabase
    .from("provider_profiles")
    .update({ ...parsed.fields, ...(photo_url ? { photo_url } : {}) })
    .eq("id", user.id);
  if (providerError) return { error: providerError.message };

  updateTag("providers");
  revalidatePath("/dashboard");
  return { error: undefined };
}

export async function setListingPublished(isPublished: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  await supabase
    .from("provider_profiles")
    .update({ is_published: isPublished })
    .eq("id", user.id);

  updateTag("providers");
  revalidatePath("/dashboard");
}
