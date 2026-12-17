import { describe, it, expect } from "vitest";
import { validateLead } from "@/lib/leads";

const base = {
  name: "Asha",
  contact: "9876543210",
  locality: "Saraidhela",
  message: null,
  consent: true,
};

describe("lead kinds (Phase 12: species_request + service)", () => {
  it("accepts a species_request lead with a free-text species", () => {
    const r = validateLead({ ...base, kind: "species_request", detail: "rabbit" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.detail).toBe("rabbit");
  });

  it("accepts any letters-only species (never blocked)", () => {
    const r = validateLead({ ...base, kind: "species_request", detail: "Parrot" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.detail).toBe("parrot");
  });

  it("rejects species_request without a species", () => {
    const r = validateLead({ ...base, kind: "species_request", detail: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe("detail");
  });

  it("accepts a service request with a catalog key", () => {
    const r = validateLead({ ...base, kind: "service", detail: "grooming" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.detail).toBe("grooming");
  });

  it("rejects a service request without a service key", () => {
    const r = validateLead({ ...base, kind: "service", detail: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe("detail");
  });

  it("keeps legacy kinds working", () => {
    expect(validateLead({ ...base, kind: "coverage", detail: null }).ok).toBe(true);
    expect(validateLead({ ...base, kind: "species", detail: "goat" }).ok).toBe(true);
    expect(validateLead({ ...base, kind: "bogus", detail: null }).ok).toBe(false);
  });
});
