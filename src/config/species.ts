/**
 * Species policy (ADR 0005): dogs & cats are live (R1 scope); every
 * other category is honestly "coming next" with a species-specific
 * safety note and a waitlist — never a fake service listing.
 */

export type SpeciesKey =
  | "dog"
  | "cat"
  | "rabbit"
  | "birds"
  | "fish"
  | "goat"
  | "cow"
  | "buffalo";

export type SpeciesDef = {
  key: SpeciesKey;
  label: string;
  status: "live" | "coming";
  safetyNote: string;
};

export const species: SpeciesDef[] = [
  {
    key: "dog",
    label: "Dogs",
    status: "live",
    safetyNote: "Book clinic or home visits with registered vets — requests confirm with the partner.",
  },
  {
    key: "cat",
    label: "Cats",
    status: "live",
    safetyNote: "Book clinic or home visits with registered vets — requests confirm with the partner.",
  },
  {
    key: "rabbit",
    label: "Rabbit",
    status: "coming",
    safetyNote:
      "Rabbits need an exotic-pet vet — most general practitioners do not treat them. Never give human medicine, and sudden diet changes can be dangerous. Do not wait on home remedies.",
  },
  {
    key: "birds",
    label: "Birds",
    status: "coming",
    safetyNote:
      "Avian vets are rare — we are looking for one before offering any bird service. Feather plumping, laboured breathing, or not eating are emergencies; do not attempt DIY treatment.",
  },
  {
    key: "fish",
    label: "Fish",
    status: "coming",
    safetyNote:
      "Fish care is preventive: water quality and quarantine, not medication from a shop. We do not offer fish treatment or any emergency service for aquatic pets.",
  },
  {
    key: "goat",
    label: "Goat",
    status: "coming",
    safetyNote:
      "Large-animal vets only. No home visits in this phase — farm or clinic visits arrive with partner onboarding.",
  },
  {
    key: "cow",
    label: "Cow",
    status: "coming",
    safetyNote:
      "Large-animal vets only. No home visits in this phase — farm or clinic visits arrive with partner onboarding.",
  },
  {
    key: "buffalo",
    label: "Buffalo",
    status: "coming",
    safetyNote:
      "Large-animal vets only. No home visits in this phase — farm or clinic visits arrive with partner onboarding.",
  },
];

export const liveSpecies = species.filter((s) => s.status === "live");
export const comingSpecies = species.filter((s) => s.status === "coming");
