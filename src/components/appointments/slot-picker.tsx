"use client";

import { SLOTS, formatTime12 } from "@/lib/appointment-display";

/** Date + time-slot picker (used by booking wizard and reschedule form). */
export function SlotPicker({
  date,
  slot,
  onDate,
  onSlot,
  minDate,
  maxDate,
}: {
  date: string;
  slot: string;
  onDate: (v: string) => void;
  onSlot: (v: string) => void;
  minDate?: string;
  maxDate?: string;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const isToday = date === today;
  const nowPlusHour = new Date(Date.now() + 60 * 60 * 1000);

  const slotDisabled = (s: string) => {
    if (!isToday) return false;
    const [hh, mm] = s.split(":").map(Number);
    const starts = new Date();
    starts.setHours(hh, mm, 0, 0);
    return starts.getTime() < nowPlusHour.getTime();
  };

  return (
    <div>
      <label className="label block" htmlFor="appt-date">Date</label>
      <input
        id="appt-date"
        type="date"
        className="field mt-2"
        value={date}
        min={minDate ?? today}
        max={maxDate}
        onChange={(e) => onDate(e.target.value)}
      />

      <p className="label mt-5">Available slots</p>
      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4" role="group" aria-label="Time slots">
        {SLOTS.map((s) => {
          const disabled = slotDisabled(s);
          const active = slot === s;
          return (
            <button
              key={s}
              type="button"
              disabled={disabled}
              onClick={() => onSlot(s)}
              aria-pressed={active}
              className={`rounded-lg border px-2 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-ink"
                  : disabled
                    ? "cursor-not-allowed bg-canvas text-muted/50"
                    : "bg-elevated text-ink hover:border-primary/50"
              }`}
            >
              {formatTime12(s)}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted">All times Asia/Kolkata · demo availability (WF04 console not shipped).</p>
    </div>
  );
}
