"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SlotPicker } from "@/components/appointments/slot-picker";
import { formatDateLong, formatTime12 } from "@/lib/appointment-display";

export function RescheduleForm({
  appointmentId,
  currentDate,
  currentSlot,
}: {
  appointmentId: string;
  currentDate: string;
  currentSlot: string;
}) {
  const router = useRouter();
  const [date, setDate] = useState(currentDate);
  const [slot, setSlot] = useState(currentSlot);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const unchanged = date === currentDate && slot === currentSlot;

  const submit = async () => {
    if (busy || unchanged) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/appointments/${appointmentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reschedule", date, slot }),
      });
      const data = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setError(data.error?.message ?? "Could not reschedule.");
        return;
      }
      router.push(`/account/appointments/${appointmentId}`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="rounded-xl border bg-canvas p-4 text-sm">
        <p className="font-semibold">Current appointment</p>
        <p className="mt-1 text-muted">
          {formatDateLong(currentDate)} · {formatTime12(currentSlot)}
        </p>
      </div>

      <div className="mt-5">
        <SlotPicker
          date={date}
          slot={slot}
          onDate={(v) => { setDate(v); setError(null); }}
          onSlot={(v) => { setSlot(v); setError(null); }}
          maxDate={new Date(Date.now() + 21 * 86_400_000).toISOString().slice(0, 10)}
        />
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex items-center justify-between gap-3 border-t pt-5">
        <button type="button" onClick={() => router.back()} className="btn-secondary" disabled={busy}>
          Back
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={busy || unchanged}
          className="btn-primary disabled:opacity-60"
        >
          {busy ? "Rescheduling…" : unchanged ? "Pick a new date or time" : "Save new slot"}
        </button>
      </div>
      <p className="mt-3 text-xs text-muted">
        Rescheduling re-opens partner confirmation (status → Rescheduled) — WF07.
      </p>
    </div>
  );
}
