"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Share2, Truck, XCircle, ChevronRight } from "lucide-react";
import { ActionRail, type RailAction } from "@/components/ui/action-rail";
import type { OrderStatus } from "@/lib/db";
import { nextOrderStatus } from "@/lib/orders";

type Props = {
  id: string;
  status: OrderStatus;
  demo: boolean;
};

/** Order-detail action rail + cancel + demo fulfilment advance (WF13/WF14). */
export function OrderActions({ id, status, demo }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const cancellable = ["requested", "confirmed"].includes(status);
  const next = nextOrderStatus(status);

  const patch = async (body: Record<string, unknown>, confirmText?: string) => {
    if (busy) return;
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch(`/api/orders/${id}`, {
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
      label: "Cancel order",
      icon: <XCircle size={17} />,
      onClick: () => patch({ action: "cancel" }, "Cancel this order?"),
      disabled: !cancellable,
    },
    {
      label: "Track status",
      icon: <Truck size={17} />,
      onClick: () => {
        document.getElementById("order-timeline")?.scrollIntoView({ behavior: "smooth" });
      },
    },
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
        <ActionRail actions={actions} columns={3} />
      </div>

      {demo && next ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="flex items-center gap-2">
            <span className="chip-demo">Demo controls</span>
            <span className="text-xs text-amber-900/80">simulates the shop console</span>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => patch({ action: "demo_advance" })}
            className="btn-secondary mt-3 w-full disabled:opacity-60"
          >
            Advance to: {next.replace(/_/g, " ")} <ChevronRight size={14} aria-hidden />
          </button>
          <p className="mt-2 text-[11px] leading-relaxed text-amber-900/80">
            Requests also auto-confirm ~45s after placement while the shop console (WF10) is unbuilt.
            Walk the full WF14 chain: confirmed → packing → ready → picked up → out for delivery → delivered.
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
