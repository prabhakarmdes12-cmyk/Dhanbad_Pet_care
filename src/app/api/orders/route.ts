import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db, type OrderRecord } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { buildQuote, runOrderLifecycle, type QuoteItem } from "@/lib/orders";
import { normalizePhone } from "@/lib/auth";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

/** GET /api/orders — owner list (demo lifecycle applied). */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view orders.", 401);
  const list = await db.orders.listByOwner(user.id);
  const withLifecycle = await Promise.all(
    list.map((o) => runOrderLifecycle(o, db.orders.update))
  );
  return NextResponse.json({ orders: withLifecycle });
}

/**
 * POST /api/orders — checkout / order request (WF13).
 * Re-quotes server-side (never trusts client totals), checks coverage,
 * validates address, and honours an idempotency key.
 */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to place an order.", 401);

  let body: {
    items?: QuoteItem[];
    locality?: string;
    landmark?: string;
    pin?: string;
    phone?: string;
    idempotencyKey?: string;
  };
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  const idempotencyKey =
    typeof body.idempotencyKey === "string" && body.idempotencyKey.length >= 8
      ? body.idempotencyKey.slice(0, 64)
      : null;

  if (idempotencyKey) {
    const existing = await db.orders.findByIdempotencyKey(user.id, idempotencyKey);
    if (existing) return NextResponse.json({ order: existing, deduped: true }, { status: 200 });
  }

  const quote = buildQuote(body.items ?? [], body.locality ?? "");
  if (!quote.ok) return jsonError(quote.code, quote.message, 400);

  const locality = body.locality?.trim() ?? "";
  const landmark = body.landmark?.trim().slice(0, 120) || null;
  const pin = /^\d{6}$/.test(body.pin?.trim() ?? "") ? body.pin!.trim() : null;
  const phone = normalizePhone(body.phone ?? user.phone ?? "");
  if (!phone) {
    return jsonError("INVALID_PHONE", "A valid 10-digit mobile number is required for delivery.", 400);
  }

  const now = new Date().toISOString();
  const order: OrderRecord = {
    id: `ord_${randomBytes(10).toString("hex")}`,
    ref: `ORD-${randomBytes(3).toString("hex").toUpperCase()}`,
    ownerId: user.id,
    lines: quote.lines,
    address: { locality, landmark, pin, phone },
    quote: {
      subtotalInr: quote.subtotalInr,
      deliveryFeeInr: quote.deliveryFeeInr,
      totalInr: quote.totalInr,
      quotedAt: quote.quotedAt,
    },
    status: "requested",
    payment: "pay_on_delivery", // onlinePayments flag stays off
    demo: true,
    idempotencyKey,
    history: [{ status: "requested", at: now }],
    createdAt: now,
    updatedAt: now,
  };
  await db.orders.create(order);

  return NextResponse.json({ order }, { status: 201 });
}
