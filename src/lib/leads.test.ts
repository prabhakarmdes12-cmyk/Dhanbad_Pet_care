import { describe, expect, it } from "vitest";
import { validateLead } from "@/lib/leads";

const valid = {
  kind: "coverage",
  name: "Ravi Kumar",
  contact: "9876543210",
  locality: "Saraidhela",
  consent: true,
};

describe("validateLead", () => {
  it("accepts a valid coverage lead", () => {
    const r = validateLead(valid);
    expect(r.ok).toBe(true);
  });

  it("accepts email contact", () => {
    const r = validateLead({ ...valid, contact: "ravi@example.org" });
    expect(r.ok).toBe(true);
  });

  it("rejects missing consent", () => {
    const r = validateLead({ ...valid, consent: false });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBe("CONSENT_REQUIRED");
  });

  it("rejects invalid contact", () => {
    const r = validateLead({ ...valid, contact: "abc" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBe("CONTACT_INVALID");
  });

  it("rejects short name", () => {
    const r = validateLead({ ...valid, name: "A" });
    expect(r.ok).toBe(false);
  });

  it("rejects unknown kind", () => {
    const r = validateLead({ ...valid, kind: "martian" });
    expect(r.ok).toBe(false);
  });

  it("requires whitelisted species for species kind", () => {
    const bad = validateLead({ ...valid, kind: "species", detail: "dragon" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toBe("SPECIES_REQUIRED");

    const good = validateLead({ ...valid, kind: "species", detail: "Rabbit" });
    expect(good.ok).toBe(true);
    if (good.ok) expect(good.value.detail).toBe("rabbit");
  });

  it("caps message length", () => {
    const r = validateLead({ ...valid, message: "x".repeat(2000) });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.message!.length).toBeLessThanOrEqual(500);
  });
});
