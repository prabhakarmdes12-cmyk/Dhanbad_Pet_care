export type DemoCategory = "Food" | "Hygiene" | "Accessories" | "Litter & cleanup";

export type DemoProduct = {
  id: string;
  name: string;
  category: DemoCategory;
  pack: string;
  priceInr: number;
  demo: true;
};

/**
 * Seeded demo catalogue (R1 scope: no prescription or controlled items).
 * Every row is demo data — rendered with a visible "Demo" chip until shop
 * onboarding (WF10) and SKU review publish real listings.
 */
export const demoCategories: DemoCategory[] = ["Food", "Hygiene", "Accessories", "Litter & cleanup"];

export const demoProducts: DemoProduct[] = [
  { id: "SKU-DEMO-001", name: "Adult dog food, chicken", category: "Food", pack: "3 kg bag", priceInr: 649, demo: true },
  { id: "SKU-DEMO-002", name: "Adult cat food, fish", category: "Food", pack: "1.5 kg bag", priceInr: 499, demo: true },
  { id: "SKU-DEMO-003", name: "Puppy starter food", category: "Food", pack: "2 kg bag", priceInr: 549, demo: true },
  { id: "SKU-DEMO-004", name: "Gentle dog shampoo", category: "Hygiene", pack: "200 ml", priceInr: 249, demo: true },
  { id: "SKU-DEMO-005", name: "Ear & paw wipes", category: "Hygiene", pack: "60 pcs", priceInr: 199, demo: true },
  { id: "SKU-DEMO-006", name: "Nylon leash", category: "Accessories", pack: "1.2 m", priceInr: 349, demo: true },
  { id: "SKU-DEMO-007", name: "Stainless steel bowl", category: "Accessories", pack: "1 pc", priceInr: 299, demo: true },
  { id: "SKU-DEMO-008", name: "Clumping cat litter", category: "Litter & cleanup", pack: "5 L", priceInr: 449, demo: true },
  { id: "SKU-DEMO-009", name: "Waste pickup bags", category: "Litter & cleanup", pack: "60 pcs", priceInr: 129, demo: true },
];
