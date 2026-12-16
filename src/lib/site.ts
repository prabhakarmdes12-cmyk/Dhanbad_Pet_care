export const site = {
  name: "Dhanbad PetCare",
  shortName: "PetCare",
  city: "Dhanbad",
  state: "Jharkhand",
  description:
    "A Dhanbad-only pet care coordination service for veterinary appointments and everyday essentials. Non-clinical coordination; registered vets retain medical responsibility.",
  operator: "Chiti Technologies (proposed operating entity; verify legal registration)",
  supportEmail: "support@example.com",
  supportPhone: "+91-00000-00000",
  whatsapp: "+91-00000-00000",
  hours: "Published service hours: to be configured before launch",
  coverageNote:
    "Pilot coverage is limited to a manually approved service radius in Dhanbad. Address eligibility is confirmed before any paid request.",
  emergencyNote:
    "Not an emergency or ambulance service. For bites, suspected rabies, seizures, collapse, severe distress, or poisoning risk, contact a veterinarian or human medical service immediately.",
} as const;

export const navItems = [
  { href: "/care", label: "Care" },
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
