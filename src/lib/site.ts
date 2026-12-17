export const site = {
  name: "Dhanbad PetCare",
  shortName: "PetCare",
  city: "Dhanbad",
  state: "Jharkhand",
  description:
    "Book trusted local vets, request home visits across Dhanbad, and shop everyday pet essentials — with confirmed availability and honest prices. Registered vets keep all medical responsibility.",
  operator: "Chiti Technologies · Dhanbad, Jharkhand",
  supportEmail: "support@example.com",
  supportPhone: "+91-00000-00000",
  whatsapp: "+91 99729 34937",
  hours: "Published service hours: to be configured before launch",
  coverageNote:
    "Coverage is limited to a manually approved service radius in Dhanbad. Address eligibility is confirmed before any paid request.",
  emergencyNote:
    "Not an emergency or ambulance service. For bites, suspected rabies, seizures, collapse, severe distress, or poisoning risk, contact a veterinarian or human medical service immediately.",
} as const;

export const navItems = [
  { href: "/care", label: "Care" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/help", label: "Help" },
] as const;

export const accountNavItems = [
  { href: "/account", label: "Account" },
  { href: "/account/pets", label: "My pets" },
  { href: "/account/appointments", label: "Appointments" },
  { href: "/account/orders", label: "Orders" },
] as const;

export const mobileNavItems = [
  { href: "/", label: "Home" },
  { href: "/care", label: "Care" },
  { href: "/shop", label: "Shop" },
  { href: "/account/pets", label: "My pets" },
  { href: "/help", label: "Help" },
] as const;
