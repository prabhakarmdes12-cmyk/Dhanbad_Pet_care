import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db, type AppointmentRecord } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { appointmentRef, runDemoLifecycle, validateBooking, SLOT_CAPACITY } from "@/lib/appointments";

export const dynamic = "force-dynamic";

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

/** GET /api/appointments — owner list (with demo lifecycle applied). */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view appointments.", 401);
  const list = await db.appointments.listByOwner(user.id);
  const withLifecycle = await Promise.all(list.map(runDemoLifecycle));
  return NextResponse.json({ appointments: withLifecycle });
}

/**
 * POST /api/appointments — create appointment request (WF06).
 * Server validates pet ownership, demo vet, mode, slot, capacity, coverage.
 */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to request an appointment.", 401);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  const check = validateBooking({
    petId: body.petId as string | undefined,
    vetId: body.vetId as string | undefined,
    mode: body.mode as string | undefined,
    date: body.date as string | undefined,
    slot: body.slot as string | undefined,
    locality: body.locality as string | undefined,
    reason: body.reason as string | undefined,
  });
  if (!check.ok) return jsonError(check.code, check.message, 400);

  const pet = await db.pets.find(check.value.petId);
  if (!pet || pet.ownerId !== user.id) {
    return jsonError("PET_NOT_FOUND", "Choose one of your pets.", 404);
  }

  const active = await db.appointments.countActiveForSlot(
    check.value.vetId,
    check.value.date,
    check.value.slot
  );
  if (active >= SLOT_CAPACITY) {
    return jsonError("SLOT_FULL", "That slot just filled up. Pick another time.", 409);
  }

  const now = new Date().toISOString();
  const appt: AppointmentRecord = {
    id: `apt_${randomBytes(10).toString("hex")}`,
    ref: appointmentRef(),
    ownerId: user.id,
    ...check.value,
    status: "requested",
    demo: true,
    history: [{ status: "requested", at: now }],
    createdAt: now,
    updatedAt: now,
  };
  await db.appointments.create(appt);

  return NextResponse.json({ appointment: appt }, { status: 201 });
}
