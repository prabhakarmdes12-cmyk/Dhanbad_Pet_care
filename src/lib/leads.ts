import type { LeadKind, LeadRecord } from "@/lib/db";

/** Species keys accepted for waitlist leads (coming categories + live two). */
export const LEAD_SPECIES = ["rabbit", "birds", "fish", "goat", "cow", "buffalo", "dog", "cat"] as const;

export type LeadInput = {
  kind: LeadKind;
  detail: string | null;
  locality: string;
  name: string;
  contact: string;
  message: string | null;
};

export type ValidationResult =
  | { ok: true; value: LeadInput }
  | { ok: false; error: string; field?: string };

const KINDS: LeadKind[] = ["coverage", "partner", "species", "species_request", "service"];

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Phone (10–15 digits, optional +91) or a basic email. */
function validContact(v: string): boolean {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validateLead(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "INVALID_JSON" };
  }
  const b = body as Record<string, unknown>;

  const kind = b.kind as LeadKind;
  if (!KINDS.includes(kind)) return { ok: false, error: "INVALID_KIND", field: "kind" };

  const name = str(b.name, 80);
  if (name.length < 2) return { ok: false, error: "NAME_REQUIRED", field: "name" };

  const contact = str(b.contact, 120);
  if (!validContact(contact)) return { ok: false, error: "CONTACT_INVALID", field: "contact" };

  const locality = str(b.locality, 80);
  if (locality.length < 2) return { ok: false, error: "LOCALITY_REQUIRED", field: "locality" };

  let detail: string | null = null;
  if (kind === "species") {
    const sp = str(b.detail, 40).toLowerCase();
    if (!(LEAD_SPECIES as readonly string[]).includes(sp)) {
      return { ok: false, error: "SPECIES_REQUIRED", field: "detail" };
    }
    detail = sp;
  } else if (kind === "species_request") {
    // Free-text species a user asked to support (auto or via CTA) — admin review.
    const sp = str(b.detail, 40).toLowerCase();
    if (sp.length < 2 || !/^[\p{L}\p{M}\s-]+$/u.test(sp)) {
      return { ok: false, error: "SPECIES_REQUIRED", field: "detail" };
    }
    detail = sp;
  } else if (kind === "service") {
    // Requesting a service from the catalog (config/services.ts key).
    detail = str(b.detail, 60) || null;
    if (!detail) return { ok: false, error: "SERVICE_REQUIRED", field: "detail" };
  } else if (kind === "partner") {
    detail = str(b.detail, 60) || null;
  }

  const message = str(b.message, 500) || null;

  if (b.consent !== true) return { ok: false, error: "CONSENT_REQUIRED", field: "consent" };

  return { ok: true, value: { kind, detail, locality, name, contact, message } };
}

export function newLeadId(): string {
  return `lead_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function toRecord(input: LeadInput, source: string): LeadRecord {
  return {
    id: newLeadId(),
    ...input,
    source: source.slice(0, 120),
    status: "new",
    createdAt: new Date().toISOString(),
  };
}
