import { describe, expect, it } from "vitest";
import { buildQuote } from "@/lib/orders";
import { demoProducts } from "@/config/demo-catalogue";
import { publicConfig } from "@/config/public";

const area = publicConfig.coverage.candidateAreas[0];

describe("buildQuote (server-authoritative pricing)", () => {
  it("rejects an empty cart", () => {
    const r = buildQuote([], area);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("EMPTY_CART");
  });

  it("rejects out-of-coverage localities", () => {
    const r = buildQuote([{ sku: demoProducts[0].id, qty: 1 }], "Mumbai");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("OUT_OF_COVERAGE");
  });

  it("rejects unknown SKUs", () => {
    const r = buildQuote([{ sku: "sku_nope", qty: 1 }], area);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("UNKNOWN_SKU");
  });

  it("rejects invalid quantities", () => {
    const r = buildQuote([{ sku: demoProducts[0].id, qty: 0 }], area);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.code).toBe("INVALID_QTY");
  });

  it("charges ₹39 delivery below ₹499", () => {
    const cheap = [...demoProducts].sort((a, b) => a.priceInr - b.priceInr)[0];
    const r = buildQuote([{ sku: cheap.id, qty: 1 }], area);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.subtotalInr).toBe(cheap.priceInr);
      expect(r.subtotalInr).toBeLessThan(499);
      expect(r.deliveryFeeInr).toBe(39);
      expect(r.totalInr).toBe(r.subtotalInr + 39);
    }
  });

  it("gives free delivery at or above ₹499", () => {
    const expensive = [...demoProducts].sort((a, b) => b.priceInr - a.priceInr)[0];
    const qty = Math.min(20, Math.ceil(499 / expensive.priceInr));
    const r = buildQuote([{ sku: expensive.id, qty }], area);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.subtotalInr).toBeGreaterThanOrEqual(499);
      expect(r.deliveryFeeInr).toBe(0);
      expect(r.totalInr).toBe(r.subtotalInr);
    }
  });
});
