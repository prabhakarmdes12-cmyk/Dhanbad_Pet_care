"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, CalendarClock, CheckCircle2, Share2, XCircle } from "lucide-react";
import { ActionRail, type RailAction } from "@/components/ui/action-rail";
import type { AppointmentStatus } from "@/lib/db";

type Props = {
  id: string;
  status: AppointmentStatus;
  demo: boolean;
  calendarHref: string;
  rescheduleHref: string;
};

/** Detail-page action rail + demo controls + cancel (WF07). */
export function AppointmentActions({ id, status, demo, calendarHref, rescheduleHref }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const manageable = ["requested", "confirmed", "rescheduled"].includes(status);

  const patch = async (body: Record<string, unknown>, confirmText?: string) => {
    if (busy) return;
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setNote(data.error?.message ?? "Action failed. Please try again.");
        return;
      }
      router.refresh();
    } catch {
      setNote("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const actions: RailAction[] = [
    {
      label: "Reschedule",
      icon: <CalendarClock size={17} />,
      href: manageable ? rescheduleHref : undefined,
      disabled: !manageable,
    },
    {
      label: "Cancel",
      icon: <XCircle size={17} />,
      onClick: () => patch({ action: "cancel" }, "Cancel this appointment?"),
      disabled: !manageable,
    },
    { label: "Add to calendar", icon: <CalendarPlus size={17} />, href: calendarHref },
    {
      label: "Share",
      icon: <Share2 size={17} />,
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setNote("Link copied to clipboard.");
        } catch {
          setNote("Could not copy — copy the address bar instead.");
        }
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="surface-card p-5">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Actions</h2>
        <ActionRail actions={actions} />
      </div>

      {demo && ["requested", "rescheduled", "confirmed"].includes(status) ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="flex items-center gap-2">
            <span className="chip-demo">Demo controls</span>
            <span className="text-xs text-amber-900/80">simulates the partner console</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["requested", "rescheduled"].includes(status) ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => patch({ action: "demo_confirm" })}
                className="btn-secondary min-h-9 px-3 py-1.5 text-xs disabled:opacity-60"
              >
                <CheckCircle2 size={14} aria-hidden /> Partner confirms now
              </button>
            ) : null}
            {status === "confirmed" ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => patch({ action: "demo_complete" })}
                className="btn-secondary min-h-9 px-3 py-1.5 text-xs disabled:opacity-60"
              >
                <CheckCircle2 size={14} aria-hidden /> Mark visit completed
              </button>
            ) : null}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-amber-900/80">
            Requests also auto-confirm ~45s after creation while the partner console (WF04) is unbuilt.
          </p>
        </div>
      ) : null}

      {note ? (
        <p className="rounded-lg border bg-elevated px-3 py-2 text-xs font-medium text-muted" role="status">
          {note}
        </p>
      ) : null}
    </div>
  );
}
