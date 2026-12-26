export type ProviderProfileRow = {
  id: string;
  category: string;
  skills: string | null;
  bio: string | null;
  city: string;
  area: string | null;
  whatsapp: string | null;
  photo_url: string | null;
  years_experience: number | null;
  rate_info: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ProfileRow = {
  id: string;
  role: "provider" | "client";
  full_name: string;
  phone: string;
  created_at: string;
  updated_at: string;
};

// A provider as shown in the public directory: profile + provider_profiles joined.
export type ProviderListing = ProviderProfileRow & {
  full_name: string;
  phone: string;
};
