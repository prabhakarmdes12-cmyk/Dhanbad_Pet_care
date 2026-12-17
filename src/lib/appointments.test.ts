import { describe, it, expect } from "vitest";
import { validateBooking, modeLabel, type BookingInput } from "@/lib/appointments";
import { featureFlags } from "@/config/feature-flags";

/** Base clinic booking that passes all checks. */
const base: BookingInput = {
  petId: "pet_1",
  vetId: "vet_demo_1",
  mode: "clinic",
  date: new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10),
  slot: "10:00",
  locality: "",
  reason: "check-up",
};

function ok(overrides: Partial<BookingInput>) {
  return validateBooking({ ...base, ...overrides });
}

describe("validateBooking modes (Phase 12: clinic | home | video)", () => {
  it("accepts clinic mode", () => {
    const r = ok({});
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.mode).toBe("clinic");
  });

  it("rejects unknown modes", () => {
    const r = ok({ mode: "walk" as string });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("MODE_REQUIRED");
  });

  it("accepts video mode with Dhanbad locality while the flag is on", () => {
    const r = ok({ mode: "video", locality: "Saraidhela" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.mode).toBe("video");
  });

  it("blocks video mode outside coverage areas (Dhanbad-only guardrail)", () => {
    const r = ok({ mode: "video", locality: "Patna" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("OUT_OF_COVERAGE");
  });

  it("requires locality for video even when the vet has no video mode listed", () => {
    const r = ok({ mode: "video", locality: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("OUT_OF_COVERAGE");
  });

  it("blocks video mode when the videoConsultation flag is off", () => {
    const flags = featureFlags as { videoConsultation: boolean };
    const prev = flags.videoConsultation;
    flags.videoConsultation = false;
    try {
      const r = ok({ mode: "video", locality: "Saraidhela" });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.code).toBe("MODE_UNAVAILABLE");
    } finally {
      flags.videoConsultation = prev;
    }
  });

  it("still requires locality for home visits", () => {
    const r = ok({ mode: "home", locality: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("OUT_OF_COVERAGE");
  });
});

describe("modeLabel", () => {
  it("labels all three modes", () => {
    expect(modeLabel("clinic")).toBe("Clinic visit");
    expect(modeLabel("home")).toBe("Home visit");
    expect(modeLabel("video")).toBe("Video consultation");
  });
});
