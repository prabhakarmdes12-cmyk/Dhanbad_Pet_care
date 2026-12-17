import { describe, expect, it } from "vitest";
import { species, liveSpecies, comingSpecies, type SpeciesKey } from "@/config/species";

describe("species config invariants (ADR 0005)", () => {
  it("covers exactly the eight agreed categories", () => {
    expect(species).toHaveLength(8);
    const keys = species.map((s) => s.key).sort();
    expect(keys).toEqual(
      ["bird", "cat", "cow", "dog", "fish", "goat", "rabbit", "buffalo"]
        .map((k) => (k === "bird" ? "birds" : k))
        .sort() as SpeciesKey[]
    );
  });

  it("has unique keys and labels", () => {
    expect(new Set(species.map((s) => s.key)).size).toBe(species.length);
    expect(new Set(species.map((s) => s.label)).size).toBe(species.length);
  });

  it("keeps only dogs and cats live", () => {
    expect(liveSpecies.map((s) => s.key).sort()).toEqual(["cat", "dog"]);
  });

  it("gives every coming species a safety note (no fake services)", () => {
    expect(comingSpecies.length).toBe(6);
    for (const s of comingSpecies) {
      expect(s.safetyNote.length, `${s.key} missing safety note`).toBeGreaterThan(30);
    }
  });

  it("notes large-animal species get no home-visit promise", () => {
    for (const key of ["goat", "cow", "buffalo"] as const) {
      const s = species.find((x) => x.key === key)!;
      expect(s.safetyNote).toMatch(/No home visits/i);
    }
  });
});
