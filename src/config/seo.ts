/** Absolute site URL for SEO artifacts (override at deploy via env). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://dhanbadpetcare.in").replace(/\/$/, "");

export const siteMeta = {
  title: "Dhanbad PetCare | Pet care in Dhanbad",
  description:
    "Book trusted local vets, request home visits across Dhanbad, and shop everyday pet essentials — with confirmed availability and honest prices. Registered vets keep all medical responsibility.",
  locale: "en_IN",
  image: "/images/hero.jpg",
} as const;
