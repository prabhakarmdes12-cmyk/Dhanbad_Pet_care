import { NextResponse } from "next/server";
import { db, type OrderRecord, type OrderStatus } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { nextOrderStatus, runOrderLifecycle } from "@/lib/orders";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

async function loadOwned(id: string) {
  const user = await getSessionUser();
  if (!user) return { user: null, order: null };
  const order = await db.orders.find(id);
  if (!order || order.ownerId !== user.id) return { user, order: null };
  return { user, order };
}

function pushHistory(order: OrderRecord, status: OrderStatus, note?: string) {
  return [...order.history, { status, at: new Date().toISOString(), ...(note ? { note } : {}) }];
}

/** GET /api/orders/[id] — owner-scoped, demo lifecycle applied. */
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { user, order } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view this order.", 401);
  if (!order) return jsonError("NOT_FOUND", "Order not found.", 404);
  const fresh = await runOrderLifecycle(order, db.orders.update);
  return NextResponse.json({ order: fresh });
}

/**
 * PATCH /api/orders/[id] — WF13/WF14 actions.
 * body: { action: "cancel" | "demo_advance" }
 */
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const { user, order } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to manage this order.", 401);
  if (!order) return jsonError("NOT_FOUND", "Order not found.", 404);

  let body: { action?: string };
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  switch (body.action) {
    case "cancel": {
      if (!["requested", "confirmed"].includes(order.status)) {
        return jsonError("BAD_STATUS", "This order can no longer be cancelled.", 409);
      }
      const updated = await db.orders.update(order.id, {
        status: "cancelled",
        history: pushHistory(order, "cancelled"),
      });
      return NextResponse.json({ order: updated });
    }

    case "demo_advance": {
      // Demo control: walks the WF14 fulfilment chain one step (shop console unbuilt).
      if (!order.demo) return jsonError("NOT_DEMO", "Demo controls only apply to demo orders.", 403);
      const next = nextOrderStatus(order.status);
      if (!next) {
        return jsonError("BAD_STATUS", "Order is already at the end of its lifecycle.", 409);
      }
      const updated = await db.orders.update(order.id, {
        status: next,
        history: pushHistory(order, next, "Demo shop status update"),
      });
      return NextResponse.json({ order: updated });
    }

    default:
      return jsonError("UNKNOWN_ACTION", "Unknown action.", 400);
  }
}
