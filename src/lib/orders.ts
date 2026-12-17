import type { OrderRecord, OrderStatus } from "@/lib/db";
import { demoProducts } from "@/config/demo-catalogue";
import { publicConfig } from "@/config/public";

/** WF11–WF14: server-authoritative quoting, order states, timelines. */

export const DELIVERY_FEE_INR = 39;
export const FREE_DELIVERY_ABOVE_INR = 499;
const DEMO_AUTO_CONFIRM_MS = 45_000;

export type QuoteItem = { sku: string; qty: number };

export type QuoteLine = {
  sku: string;
  name: string;
  pack: string;
  qty: number;
  unitPriceInr: number;
  lineTotalInr: number;
};

export type QuoteResult =
  | {
      ok: true;
      lines: QuoteLine[];
      subtotalInr: number;
      deliveryFeeInr: number;
      totalInr: number;
      quotedAt: string;
    }
  | { ok: false; code: string; message: string };

export function checkCoverage(locality: string): boolean {
  const v = locality.trim().toLowerCase();
  if (!v) return false;
  return publicConfig.coverage.candidateAreas.some((a) => v.includes(a.toLowerCase()));
}

/** Server-side quote: prices come from config, never from the client. */
export function buildQuote(items: QuoteItem[], locality: string): QuoteResult {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, code: "EMPTY_CART", message: "Your cart is empty." };
  }
  if (items.length > 30) {
    return { ok: false, code: "TOO_MANY_ITEMS", message: "Too many distinct items." };
  }
  if (!checkCoverage(locality)) {
    return {
      ok: false,
      code: "OUT_OF_COVERAGE",
      message: `Delivery is limited to our service areas: ${publicConfig.coverage.candidateAreas.join(", ")}.`,
    };
  }

  const lines: QuoteLine[] = [];
  for (const item of items) {
    const product = demoProducts.find((p) => p.id === item.sku);
    if (!product) {
      return { ok: false, code: "UNKNOWN_SKU", message: `Unknown item: ${item.sku}.` };
    }
    const qty = Math.floor(Number(item.qty));
    if (!Number.isFinite(qty) || qty < 1 || qty > 20) {
      return { ok: false, code: "INVALID_QTY", message: `Invalid quantity for ${product.name}.` };
    }
    lines.push({
      sku: product.id,
      name: product.name,
      pack: product.pack,
      qty,
      unitPriceInr: product.priceInr,
      lineTotalInr: product.priceInr * qty,
    });
  }

  const subtotalInr = lines.reduce((s, l) => s + l.lineTotalInr, 0);
  const deliveryFeeInr = subtotalInr >= FREE_DELIVERY_ABOVE_INR ? 0 : DELIVERY_FEE_INR;
  return {
    ok: true,
    lines,
    subtotalInr,
    deliveryFeeInr,
    totalInr: subtotalInr + deliveryFeeInr,
    quotedAt: new Date().toISOString(),
  };
}

/* ---------- order states (SOT WF13/WF14) ---------- */

export const ORDER_FLOW: OrderStatus[] = [
  "requested",
  "confirmed",
  "packing",
  "ready",
  "picked_up",
  "out_for_delivery",
  "delivered",
];

export function nextOrderStatus(status: OrderStatus): OrderStatus | null {
  if (status === "cancelled" || status === "delivered") return null;
  const i = ORDER_FLOW.indexOf(status);
  return i >= 0 && i < ORDER_FLOW.length - 1 ? ORDER_FLOW[i + 1] : null;
}

export const orderStatusChip: Record<OrderStatus, { label: string; cls: string }> = {
  requested: { label: "Requested", cls: "bg-amber-100 text-amber-800" },
  confirmed: { label: "Confirmed", cls: "bg-success/10 text-success" },
  packing: { label: "Packing", cls: "bg-sky-100 text-sky-800" },
  ready: { label: "Ready", cls: "bg-sky-100 text-sky-800" },
  picked_up: { label: "Picked up", cls: "bg-sky-100 text-sky-800" },
  out_for_delivery: { label: "Out for delivery", cls: "bg-primary/10 text-primary" },
  delivered: { label: "Delivered", cls: "bg-success/10 text-success" },
  cancelled: { label: "Cancelled", cls: "bg-red-100 text-red-700" },
};

export type OrderTimelineStep = {
  label: string;
  timestamp?: string;
  state: "done" | "current" | "pending";
};

const TIMELINE_LABELS: { status: OrderStatus; label: string }[] = [
  { status: "requested", label: "Requested" },
  { status: "confirmed", label: "Confirmed" },
  { status: "packing", label: "Packed" },
  { status: "out_for_delivery", label: "Out for delivery" },
  { status: "delivered", label: "Delivered" },
];

function stamp(iso?: string): string | undefined {
  if (!iso) return undefined;
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Mirrors the appointment timeline pattern (P7), for order statuses. */
export function orderTimelineSteps(order: OrderRecord): OrderTimelineStep[] {
  const at = (s: OrderStatus) => order.history.find((h) => h.status === s)?.at;

  if (order.status === "cancelled") {
    return [
      { label: "Requested", timestamp: stamp(at("requested") ?? order.createdAt), state: "done" },
      { label: "Cancelled", timestamp: stamp(at("cancelled")), state: "current" },
    ];
  }

  const rank = ORDER_FLOW.indexOf(order.status);
  // Map internal statuses onto the 5 visible milestones.
  const milestoneRank = (s: OrderStatus) => {
    if (s === "requested") return 0;
    if (s === "confirmed") return 1;
    if (s === "packing" || s === "ready" || s === "picked_up") return 2;
    if (s === "out_for_delivery") return 3;
    return 4; // delivered
  };

  const current = milestoneRank(order.status);
  return TIMELINE_LABELS.map((m, i) => {
    const step: OrderTimelineStep = {
      label: m.label,
      state: i < current ? "done" : i === current ? "current" : "pending",
    };
    if (i <= current) {
      const iso =
        m.status === "out_for_delivery"
          ? at("out_for_delivery") ?? at("picked_up") ?? at("ready")
          : at(m.status) ?? (m.status === "requested" ? order.createdAt : undefined);
      step.timestamp = stamp(iso);
    }
    if (rank < 0) step.state = "pending";
    return step;
  });
}

/** Demo lifecycle: the demo shop confirms stock shortly after the request. */
export async function runOrderLifecycle(
  order: OrderRecord,
  update: (id: string, patch: Partial<OrderRecord>) => Promise<OrderRecord | null>
): Promise<OrderRecord> {
  if (!order.demo) return order;
  if (order.status !== "requested") return order;
  if (Date.now() - new Date(order.updatedAt).getTime() < DEMO_AUTO_CONFIRM_MS) return order;
  const now = new Date().toISOString();
  return (
    (await update(order.id, {
      status: "confirmed",
      history: [...order.history, { status: "confirmed", at: now, note: "Demo shop confirmed stock" }],
    })) ?? order
  );
}

export function formatMoney(amountInr: number): string {
  return `₹${amountInr.toLocaleString("en-IN")}`;
}
