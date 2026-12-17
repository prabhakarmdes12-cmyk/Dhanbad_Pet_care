import { randomBytes } from "crypto";
import type { AppointmentRecord, AppointmentStatus } from "@/lib/db";
import { db } from "@/lib/db";
import { publicConfig } from "@/config/public";
import { findDemoVet } from "@/config/demo-partners";
import { featureFlags } from "@/config/feature-flags";
import { SLOTS, formatStamp } from "@/lib/appointment-display";

// Re-export display helpers for server callers (pages/APIs).
export { SLOTS, formatTime12, formatDateLong, formatStamp } from "@/lib/appointment-display";

export const SLOT_CAPACITY = 2; // demo capacity per vet/date/slot
const MAX_DAYS_AHEAD = 21;
const DEMO_AUTO_CONFIRM_MS = 45_000;

export type VisitMode = "clinic" | "home" | "video";

export function appointmentRef(): string {
  return `APT-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function modeLabel(mode: string): string {
  if (mode === "home") return "Home visit";
  if (mode === "video") return "Video consultation";
  return "Clinic visit";
}

/* ---------- booking validation (server-side, WF06) ---------- */

export type BookingInput = {
  petId?: string;
  vetId?: string;
  mode?: string;
  date?: string;
  slot?: string;
  locality?: string;
  reason?: string;
};

export type BookingValue = {
  petId: string;
  vetId: string;
  mode: VisitMode;
  date: string;
  slot: string;
  locality: string | null;
  reason: string | null;
};

export function validateBooking(
  input: BookingInput
):
  | { ok: true; value: BookingValue }
  | { ok: false; code: string; message: string } {
  const fail = (code: string, message: string) => ({ ok: false as const, code, message });

  if (!input.petId) return fail("PET_REQUIRED", "Choose a pet for this appointment.");
  if (!input.vetId) return fail("VET_REQUIRED", "Choose a veterinarian.");
  const vet = findDemoVet(input.vetId);
  if (!vet) return fail("VET_NOT_FOUND", "That veterinarian is not available.");

  if (input.mode !== "clinic" && input.mode !== "home" && input.mode !== "video") {
    return fail("MODE_REQUIRED", "Choose in-clinic, home visit, or video consultation.");
  }
  if (input.mode === "video") {
    // Platform-level mode (ADR 0006): available for all vets while the
    // demo flag is on; telemedicine production enablement needs approval.
    if (!featureFlags.videoConsultation) {
      return fail("MODE_UNAVAILABLE", "Video consultations are not available yet.");
    }
  } else if (!vet.modes.includes(input.mode)) {
    return fail("MODE_UNAVAILABLE", `${vet.name} does not offer that mode.`);
  }

  const date = input.date ?? "";
  const d = new Date(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(d.getTime())) {
    return fail("INVALID_DATE", "Pick a valid date.");
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const max = new Date(today.getTime() + MAX_DAYS_AHEAD * 86_400_000);
  if (d < today) return fail("PAST_DATE", "Pick today or a future date.");
  if (d > max) return fail("TOO_FAR", `Book within the next ${MAX_DAYS_AHEAD} days.`);

  const slot = input.slot ?? "";
  if (!(SLOTS as readonly string[]).includes(slot)) {
    return fail("INVALID_SLOT", "Pick a time slot.");
  }
  // Same-day bookings must start at least 60 minutes from now.
  if (date === new Date().toISOString().slice(0, 10)) {
    const [hh, mm] = slot.split(":").map(Number);
    const starts = new Date();
    starts.setHours(hh, mm, 0, 0);
    if (starts.getTime() < Date.now() + 60 * 60 * 1000) {
      return fail("SLOT_PAST", "Pick a slot at least an hour from now.");
    }
  }

  let locality: string | null = null;
  if (input.mode === "home" || input.mode === "video") {
    // Dhanbad-only guardrail applies to home AND video consultations.
    const localityVal = input.locality?.trim() ?? "";
    locality = localityVal;
    const matched = publicConfig.coverage.candidateAreas.some((a) =>
      localityVal.toLowerCase().includes(a.toLowerCase())
    );
    if (!matched) {
      const what = input.mode === "video" ? "Video consultations" : "Home visits";
      return fail(
        "OUT_OF_COVERAGE",
        `${what} are limited to our service areas: ${publicConfig.coverage.candidateAreas.join(", ")}.`
      );
    }
  }

  const reason = input.reason?.trim().slice(0, 300) || null;

  return {
    ok: true,
    value: { petId: input.petId, vetId: vet.id, mode: input.mode, date, slot, locality, reason },
  };
}

/* ---------- status timeline (P7 pattern) ---------- */

export type TimelineStep = { label: string; timestamp?: string; state: "done" | "current" | "pending" };

export function timelineSteps(a: AppointmentRecord): TimelineStep[] {
  const at = (s: AppointmentStatus) => a.history.find((h) => h.status === s)?.at;
  const stamp = (iso?: string) => (iso ? formatStamp(iso) : undefined);
  const visitLabel = modeLabel(a.mode);

  if (a.status === "cancelled") {
    return [
      { label: "Requested", timestamp: stamp(at("requested") ?? a.createdAt), state: "done" },
      { label: "Cancelled", timestamp: stamp(at("cancelled")), state: "current" },
    ];
  }

  const steps: TimelineStep[] = [
    { label: "Requested", timestamp: stamp(at("requested") ?? a.createdAt), state: "pending" },
    {
      label: a.status === "rescheduled" ? "Rescheduled" : "Confirmed",
      timestamp: stamp(at("confirmed") ?? at("rescheduled")),
      state: "pending",
    },
    { label: visitLabel, timestamp: undefined, state: "pending" },
    { label: "Completed", timestamp: stamp(at("completed")), state: "pending" },
  ];

  if (a.status === "requested") {
    steps[0].state = "current";
  } else if (a.status === "rescheduled" || a.status === "confirmed") {
    steps[0].state = "done";
    steps[1].state = "current";
  } else if (a.status === "completed") {
    steps[0].state = "done";
    steps[1].state = "done";
    steps[2].state = "done";
    steps[2].timestamp = stamp(at("completed"));
    steps[3].state = "done";
    steps[3].timestamp = stamp(at("completed"));
  }
  return steps;
}

export const statusChip: Record<AppointmentStatus, { label: string; cls: string }> = {
  requested: { label: "Awaiting confirmation", cls: "bg-amber-100 text-amber-800" },
  confirmed: { label: "Confirmed", cls: "bg-success/10 text-success" },
  rescheduled: { label: "Rescheduled", cls: "bg-sky-100 text-sky-800" },
  cancelled: { label: "Cancelled", cls: "bg-red-100 text-red-700" },
  completed: { label: "Completed", cls: "bg-primary/10 text-primary" },
};

/**
 * Demo lifecycle rule: demo partners auto-confirm shortly after a request
 * (WF04 partner console is not shipped, so acceptance is simulated).
 */
export async function runDemoLifecycle(appt: AppointmentRecord): Promise<AppointmentRecord> {
  if (!appt.demo) return appt;
  if (appt.status !== "requested" && appt.status !== "rescheduled") return appt;
  if (Date.now() - new Date(appt.updatedAt).getTime() < DEMO_AUTO_CONFIRM_MS) return appt;
  const now = new Date().toISOString();
  return (
    (await db.appointments.update(appt.id, {
      status: "confirmed",
      history: [...appt.history, { status: "confirmed", at: now, note: "Demo partner auto-confirmed" }],
    })) ?? appt
  );
}
