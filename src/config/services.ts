/**
 * Configurable service catalog (near-future ready).
 *
 * Rules (guardrails):
 * - `active` services link to real, shipped flows only.
 * - `coming_soon` shows NO prices, availability, or partner claims.
 * - `requestable` opens waitlist/lead capture (kind="service").
 * - `species` = applicable species keys; empty array = all species.
 */
import { featureFlags } from "@/config/feature-flags";

export type ServiceStatus = "active" | "coming_soon" | "requestable";

export type ServiceDef = {
  key: string;
  label: string;
  status: ServiceStatus;
  species: string[];
  blurb: string;
  href?: string;
  note?: string;
};

export const services: ServiceDef[] = [
  {
    key: "vet_clinic",
    label: "Vet clinic visit",
    status: "active",
    species: [],
    blurb: "Request a clinic consultation with a registered veterinarian. Confirmed only after partner acceptance.",
    href: "/care",
  },
  {
    key: "vet_home",
    label: "Home visit",
    status: "active",
    species: ["dog", "cat"],
    blurb: "Vet comes to you in approved Dhanbad localities — address and capacity confirmed first.",
    href: "/care",
  },
  {
    key: "vet_video",
    label: "Video consultation",
    status: featureFlags.videoConsultation ? "active" : "coming_soon",
    species: [],
    blurb:
      "Vet-led video consultation for initial assessment/triage; veterinarian is responsible for medical advice. Not for emergencies.",
    href: featureFlags.videoConsultation ? "/booking/new" : undefined,
    note: "Demo build — no video provider is configured; join details appear after the vet confirms.",
  },
  {
    key: "grooming",
    label: "Grooming",
    status: "coming_soon",
    species: ["dog", "cat"],
    blurb: "Bathing, coat care, and nail trims with trained handlers. Not offered yet — partner onboarding first.",
  },
  {
    key: "training",
    label: "Dog training",
    status: "coming_soon",
    species: ["dog"],
    blurb: "Basic obedience and socialisation programmes. Not offered yet — curriculum and partners pending.",
  },
  {
    key: "boarding_daycare",
    label: "Boarding & daycare",
    status: "coming_soon",
    species: ["dog", "cat"],
    blurb: "Short-stay boarding and day care. Not offered yet — facility verification required first.",
  },
  {
    key: "pickup_transport",
    label: "Pickup & transport",
    status: "coming_soon",
    species: [],
    blurb: "Rides to clinics and back. Not offered yet — animal-handling and safety training required.",
  },
  {
    key: "diagnostics",
    label: "Diagnostics coordination",
    status: "coming_soon",
    species: ["dog", "cat"],
    blurb: "Lab test booking guided by your vet's advice. Not offered yet — no self-service testing.",
  },
  {
    key: "vaccination_coordination",
    label: "Vaccination coordination",
    status: "coming_soon",
    species: ["dog", "cat"],
    blurb: "Scheduling help for vet-administered vaccinations. Not offered yet — records and reminders come first.",
  },
  {
    key: "nutrition",
    label: "Nutrition guidance",
    status: "requestable",
    species: [],
    blurb: "Diet plans reviewed with a veterinarian. Register interest — service is being designed.",
  },
  {
    key: "pharmacy_pickup",
    label: "Pharmacy pickup",
    status: "coming_soon",
    species: ["dog", "cat"],
    blurb: "Prescription medicine pickup coordinated with your vet. Not offered — no prescription sales in this phase.",
  },
  {
    key: "livestock_bird_fish_care",
    label: "Livestock, bird & fish care",
    status: "requestable",
    species: ["goat", "cow", "buffalo", "birds", "fish", "rabbit"],
    blurb: "Care for species beyond dogs and cats. Register interest — verified specialists are being sourced.",
  },
];

export const activeServices = services.filter((s) => s.status === "active");
export const nonActiveServices = services.filter((s) => s.status !== "active");

export function serviceByKey(key: string): ServiceDef | undefined {
  return services.find((s) => s.key === key);
}
