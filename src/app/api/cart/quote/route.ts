import { NextResponse } from "next/server";
import { buildQuote, type QuoteItem } from "@/lib/orders";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

/**
 * POST /api/cart/quote — server-authoritative price + fee + coverage check (WF12).
 * Prices come from the demo catalogue config, never from the client.
 */
export async function POST(request: Request) {
  let body: { items?: QuoteItem[]; locality?: string };
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  const result = buildQuote(body.items ?? [], body.locality ?? "");
  if (!result.ok) return jsonError(result.code, result.message, 400);

  return NextResponse.json({
    quote: {
      lines: result.lines,
      subtotalInr: result.subtotalInr,
      deliveryFeeInr: result.deliveryFeeInr,
      totalInr: result.totalInr,
      quotedAt: result.quotedAt,
    },
  });
}
