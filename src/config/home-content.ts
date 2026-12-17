/**
 * Landing page content — single source of truth so copy, section order,
 * and art references stay editable without touching layout code.
 */

export const heroContent = {
  eyebrow: "Serving Dhanbad — dogs & cats",
  titleLead: "Care that knows",
  titleAccent: "your pet",
  titleTail: "by name.",
  sub: "Book trusted local vets, request home visits, and reorder everyday essentials — with confirmed availability, honest prices, and one place to track it all.",
  chips: [
    "Registered vets only",
    "Home visits across Dhanbad",
    "Pay on delivery",
    "Emergency guidance, not guesses",
  ],
  photo: {
    src: "/images/hero.jpg",
    alt: "Pet parent with a golden retriever and tabby cat at home",
  },
} as const;

export type ServiceItem = {
  title: string;
  body: string;
  href: string;
  image: string;
  alt: string;
  medallion: "vet" | "shop" | "coverage" | "records";
};

export const services: ServiceItem[] = [
  {
    title: "Meet your vet",
    body: "Browse registered veterinarians, then request a clinic or home visit. Nothing is confirmed until your vet accepts.",
    href: "/care",
    image: "/images/service-vet.jpg",
    alt: "Veterinarian examining a calm dog in a bright clinic",
    medallion: "vet",
  },
  {
    title: "Stock the basics",
    body: "Food, hygiene, and accessories from verified local sellers — priced clearly, delivered on your schedule.",
    href: "/shop",
    image: "/images/service-shop.jpg",
    alt: "Pet food and essentials on warm wooden shelves",
    medallion: "shop",
  },
  {
    title: "We come to you",
    body: "Home visits across Dhanbad — we confirm your locality first, so there are no surprise trips or fees.",
    href: "/service-area",
    image: "/images/service-coverage.jpg",
    alt: "Man greeting a friendly dog on a leafy residential street",
    medallion: "coverage",
  },
  {
    title: "Keep their story",
    body: "Household pet profiles — breed, age, weight, notes — ready for every booking and reminder.",
    href: "/account/pets",
    image: "/images/service-records.jpg",
    alt: "Woman with a cat on her lap at a desk with a laptop",
    medallion: "records",
  },
];

export const steps = [
  {
    title: "Tell us your locality",
    body: "We confirm serviceability in Dhanbad before anything is booked or billed.",
  },
  {
    title: "Choose care or essentials",
    body: "A clinic visit, a home visit, or a basket of everyday supplies.",
  },
  {
    title: "Partners confirm",
    body: "Nothing is final until your vet or seller accepts — you'll watch it happen in real time.",
  },
  {
    title: "Follow every step",
    body: "Live status, reference numbers, and reschedule or cancel options in your account.",
  },
];

export const trustLine =
  "Registered veterinarians · verified local sellers · pay on delivery · Dhanbad only";

export const servicesIntro = {
  eyebrow: "Ways we help",
  title: "From the daily bowl to the next vet visit.",
  sub: "Four things, built end-to-end — requests, confirmations, and tracking included.",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Book in minutes. Track every step.",
  sub: "Every request moves through the same clear path, so you always know exactly what is happening.",
};

export const ctaContent = {
  eyebrow: "No guesswork",
  title: "See if we reach your street.",
  sub: "Enter your locality — we confirm eligibility before any booking or delivery is accepted.",
};

export const transparencyNote =
  "Partner names, prices, and hours appear only after verification.";
