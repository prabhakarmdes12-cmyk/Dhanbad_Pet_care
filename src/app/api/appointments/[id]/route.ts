import { NextResponse } from "next/server";
import { db, type AppointmentRecord, type AppointmentStatus } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { runDemoLifecycle, SLOT_CAPACITY, SLOTS } from "@/lib/appointments";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

async function loadOwned(id: string) {
  const user = await getSessionUser();
  if (!user) return { user: null, pet: null, appt: null };
  const appt = await db.appointments.find(id);
  if (!appt || appt.ownerId !== user.id) return { user, pet: null, appt: null };
  return { user, pet: null, appt };
}

function pushHistory(appt: AppointmentRecord, status: AppointmentStatus, note?: string) {
  return [...appt.history, { status, at: new Date().toISOString(), ...(note ? { note } : {}) }];
}

/** GET /api/appointments/[id] — owner-scoped, applies demo lifecycle. */
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { user, appt } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view this appointment.", 401);
  if (!appt) return jsonError("NOT_FOUND", "Appointment not found.", 404);
  const fresh = await runDemoLifecycle(appt);
  return NextResponse.json({ appointment: fresh });
}

/**
 * PATCH /api/appointments/[id] — WF07 actions.
 * body: { action: "reschedule" | "cancel" | "demo_confirm" | "demo_complete", date?, slot? }
 */
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const { user, appt } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to manage this appointment.", 401);
  if (!appt) return jsonError("NOT_FOUND", "Appointment not found.", 404);

  let body: { action?: string; date?: string; slot?: string };
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  const manageable = ["requested", "confirmed", "rescheduled"];

  switch (body.action) {
    case "reschedule": {
      if (!manageable.includes(appt.status)) {
        return jsonError("BAD_STATUS", "This appointment can no longer be rescheduled.", 409);
      }
      const date = body.date ?? "";
      const slot = body.slot ?? "";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return jsonError("INVALID_DATE", "Pick a valid date.", 400);
      if (!(SLOTS as readonly string[]).includes(slot)) {
        return jsonError("INVALID_SLOT", "Pick a time slot.", 400);
      }
      const today = new Date().toISOString().slice(0, 10);
      if (date < today) return jsonError("PAST_DATE", "Pick today or a future date.", 400);

      const active = await db.appointments.countActiveForSlot(
        appt.vetId,
        date,
        slot,
        appt.id
      );
      if (active >= SLOT_CAPACITY) {
        return jsonError("SLOT_FULL", "That slot is full. Pick another time.", 409);
      }

      const updated = await db.appointments.update(appt.id, {
        date,
        slot,
        status: "rescheduled",
        history: pushHistory(appt, "rescheduled", `${date} ${slot}`),
      });
      return NextResponse.json({ appointment: updated });
    }

    case "cancel": {
      if (!manageable.includes(appt.status)) {
        return jsonError("BAD_STATUS", "This appointment cannot be cancelled now.", 409);
      }
      const updated = await db.appointments.update(appt.id, {
        status: "cancelled",
        history: pushHistory(appt, "cancelled"),
      });
      return NextResponse.json({ appointment: updated });
    }

    case "demo_confirm": {
      // Demo control: simulates partner acceptance (WF04 console not shipped).
      if (!appt.demo || !["requested", "rescheduled"].includes(appt.status)) {
        return jsonError("BAD_STATUS", "Nothing to confirm.", 409);
      }
      const updated = await db.appointments.update(appt.id, {
        status: "confirmed",
        history: pushHistory(appt, "confirmed", "Demo partner confirmed"),
      });
      return NextResponse.json({ appointment: updated });
    }

    case "demo_complete": {
      if (!appt.demo || appt.status !== "confirmed") {
        return jsonError("BAD_STATUS", "Only confirmed demo visits can be completed.", 409);
      }
      const updated = await db.appointments.update(appt.id, {
        status: "completed",
        history: pushHistory(appt, "completed", "Demo visit completed"),
      });
      return NextResponse.json({ appointment: updated });
    }

    default:
      return jsonError("UNKNOWN_ACTION", "Unknown action.", 400);
  }
}
