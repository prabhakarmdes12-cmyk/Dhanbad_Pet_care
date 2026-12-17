/**
 * Client-safe appointment display helpers (no server-only imports).
 * Keep this module free of `fs`, `db`, `next/headers`, etc.
 */

export const SLOTS = ["09:00", "10:00", "11:00", "12:00", "16:00", "17:00", "18:00"] as const;

export function formatTime12(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatDateLong(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatStamp(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
