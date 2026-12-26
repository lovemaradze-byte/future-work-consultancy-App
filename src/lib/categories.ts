// A fixed starting list covering general labour and common specialised trades.
// Moving this to a database table later (for admin-managed categories) is a
// non-breaking change: the `category` column just stores the label as text.
export const CATEGORIES = [
  "General Labour / Handyman",
  "Gardening & Landscaping",
  "Domestic Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "Carpentry",
  "Car Wash & Valet",
  "Car Guard / Security",
  "Moving & Transport (Bakkie)",
  "Catering & Cooking",
  "Hairdressing & Barbering",
  "Nail Technician / Beauty",
  "Tailoring & Alterations",
  "Mechanic / Panel Beating",
  "Phone & Computer Repair",
  "Tutoring",
  "Babysitting / Childcare",
  "Event Setup",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];
