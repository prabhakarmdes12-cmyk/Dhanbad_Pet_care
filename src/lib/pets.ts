import { featureFlags } from "@/config/feature-flags";

/** "dog" | "cat" quick picks, or any free-text species (anyPetSpecies flag). */
export type PetType = string;
export type PetGender = "male" | "female" | "unknown";

export const KNOWN_SPECIES = ["dog", "cat"] as const;

export function isKnownSpecies(type: string): boolean {
  return (KNOWN_SPECIES as readonly string[]).includes(type);
}

/** Display label: Dog / Cat / rabbit -> Rabbit … */
export function speciesLabel(type: string): string {
  if (!type) return "—";
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export const DOG_BREEDS = [
  "Indian Pariah (Desi)",
  "Labrador Retriever",
  "Golden Retriever",
  "German Shepherd",
  "Beagle",
  "Pug",
  "Rottweiler",
  "Shih Tzu",
  "Mixed / unknown",
  "Other",
];

export const CAT_BREEDS = [
  "Indian domestic (Desi)",
  "Persian",
  "Siamese",
  "Maine Coon",
  "British Shorthair",
  "Mixed / unknown",
  "Other",
];

export function breedsFor(type: PetType): string[] {
  return type === "dog" ? DOG_BREEDS : type === "cat" ? CAT_BREEDS : [];
}

export type PetInput = {
  name?: string;
  type?: string;
  breed?: string;
  dateOfBirth?: string;
  gender?: string;
};

export type ValidatedPet = {
  name: string;
  type: PetType;
  breed: string | null;
  dateOfBirth: string | null;
  gender: PetGender;
};

/** Free-text species: 2–40 letters/spaces/hyphens (no digits/symbols). */
const SPECIES_RE = /^[\p{L}\p{M}\s-]{2,40}$/u;

export function validatePet(input: PetInput):
  | { ok: true; value: ValidatedPet }
  | { ok: false; message: string } {
  const name = input.name?.trim() ?? "";
  if (name.length < 1) return { ok: false, message: "Enter your pet's name." };
  if (name.length > 50) return { ok: false, message: "Name must be 50 characters or fewer." };

  const raw = input.type?.trim().toLowerCase() ?? "";
  let type = "";
  if (raw === "dog" || raw === "cat") {
    type = raw;
  } else if (featureFlags.anyPetSpecies && SPECIES_RE.test(raw)) {
    type = raw; // unknown species accepted — never blocked (admin review via lead)
  } else {
    return {
      ok: false,
      message: featureFlags.anyPetSpecies
        ? "Choose dog or cat, or enter your pet's species (2–40 letters)."
        : "Choose dog or cat (supported in R1).",
    };
  }

  const breed = input.breed?.trim() || null;
  if (breed && breed.length > 60) return { ok: false, message: "Breed must be 60 characters or fewer." };

  let dateOfBirth: string | null = null;
  if (input.dateOfBirth) {
    const d = new Date(input.dateOfBirth);
    if (Number.isNaN(d.getTime())) return { ok: false, message: "Enter a valid date of birth." };
    if (d.getTime() > Date.now()) return { ok: false, message: "Date of birth cannot be in the future." };
    dateOfBirth = input.dateOfBirth;
  }

  if (input.gender !== "male" && input.gender !== "female" && input.gender !== "unknown") {
    return { ok: false, message: "Choose a gender (male, female, or not sure)." };
  }

  return {
    ok: true,
    value: { name, type, breed, dateOfBirth, gender: input.gender },
  };
}

/** Human age label from an ISO date, e.g. "3 years 2 months" / "5 months". */
export function formatAge(dateOfBirth: string | null): string | null {
  if (!dateOfBirth) return null;
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return null;
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  if (now.getDate() < dob.getDate()) months -= 1;
  if (months < 0) return null;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (years === 0) return months === 0 ? "Young" : `${months} month${months === 1 ? "" : "s"}`;
  if (rem === 0) return `${years} year${years === 1 ? "" : "s"}`;
  return `${years} year${years === 1 ? "" : "s"} ${rem} month${rem === 1 ? "" : "s"}`;
}

export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB
