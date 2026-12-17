import { describe, expect, it } from "vitest";
import { publicProfile, normalizeCode, validateReport, type QrTagRecord } from "@/lib/qr";

const baseTag: QrTagRecord = {
  id: "qrtag_x",
  code: "DPC-ABC234",
  species: "dog",
  area: "Hirapur",
  sterilization: "yes",
  vaccinationPointer: "Held by feeder",
  channel: { type: "whatsapp", number: "9876543210" },
  consent: { grantedAt: "2026-12-16T00:00:00.000Z", textVersion: "qr-consent-v1" },
  note: "Friendly",
  issuedBy: "user_123",
  active: true,
  createdAt: "2026-12-16T00:00:00.000Z",
};

const ALLOWED_KEYS = [
  "code",
  "species",
  "area",
  "sterilization",
  "vaccinationPointer",
  "note",
  "lastUpdated",
  "channel",
  "consentNotice",
].sort();

describe("publicProfile whitelist (privacy regression)", () => {
  it("exposes exactly the whitelisted keys", () => {
    const profile = publicProfile(baseTag);
    expect(Object.keys(profile).sort()).toEqual(ALLOWED_KEYS);
  });

  it("never includes the guardian number, even for whatsapp channel", () => {
    const json = JSON.stringify(publicProfile(baseTag));
    expect(json).not.toContain("9876543210");
    expect(json).not.toContain("number");
  });

  it("never includes internal fields", () => {
    const json = JSON.stringify(publicProfile(baseTag));
    expect(json).not.toContain("user_123");
    expect(json).not.toContain("qrtag_");
    expect(json).not.toContain("issuedBy");
  });

  it("keeps channel as type-only for whatsapp", () => {
    const profile = publicProfile(baseTag);
    expect(profile.channel).toEqual({ type: "whatsapp" });
  });

  it("downgrades unknown channels to helpdesk", () => {
    const profile = publicProfile({ ...baseTag, channel: { type: "helpdesk" } });
    expect(profile.channel).toEqual({ type: "helpdesk" });
  });
});

describe("normalizeCode", () => {
  it("accepts DPC-XXXXXX", () => {
    expect(normalizeCode("DPC-ABC234")).toBe("DPC-ABC234");
  });
  it("normalizes lowercase and missing dash", () => {
    expect(normalizeCode("dpc abc234")).toBe("DPC-ABC234");
  });
  it("rejects malformed codes", () => {
    expect(normalizeCode("hello")).toBe("");
    expect(normalizeCode("DPC-123")).toBe("");
    expect(normalizeCode("")).toBe("");
  });
});

describe("validateReport", () => {
  it("accepts a valid report", () => {
    const r = validateReport({ reason: "abuse", details: "seen malnourished", contact: "9811111111" });
    expect(r.ok).toBe(true);
  });
  it("rejects unknown reason", () => {
    const r = validateReport({ reason: "vibes" });
    expect(r.ok).toBe(false);
  });
  it("rejects non-objects", () => {
    expect(validateReport(null).ok).toBe(false);
    expect(validateReport("x").ok).toBe(false);
  });
});
