/**
 * Structural landing-page config — images, hrefs, medallions.
 * All human-readable copy lives in `src/config/strings.ts` (en/hi).
 */

export type ServiceMeta = {
  key: "vet" | "shop" | "coverage" | "records";
  href: string;
  image: string;
  alt: string;
  medallion: "vet" | "shop" | "coverage" | "records";
};

export const serviceMeta: ServiceMeta[] = [
  {
    key: "vet",
    href: "/care",
    image: "/images/service-vet.jpg",
    alt: "Veterinarian examining a calm dog in a bright clinic",
    medallion: "vet",
  },
  {
    key: "shop",
    href: "/shop",
    image: "/images/service-shop.jpg",
    alt: "Pet food and essentials on warm wooden shelves",
    medallion: "shop",
  },
  {
    key: "coverage",
    href: "/service-area",
    image: "/images/service-coverage.jpg",
    alt: "Man greeting a friendly dog on a leafy residential street",
    medallion: "coverage",
  },
  {
    key: "records",
    href: "/account/pets",
    image: "/images/service-records.jpg",
    alt: "Woman with a cat on her lap at a desk with a laptop",
    medallion: "records",
  },
];

export const heroPhoto = {
  src: "/images/hero.jpg",
  alt: "Pet parent with a golden retriever and tabby cat at home",
} as const;
