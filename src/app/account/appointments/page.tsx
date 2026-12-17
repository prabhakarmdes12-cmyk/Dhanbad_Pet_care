import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CalendarClock } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { findDemoVet } from "@/config/demo-partners";
import { formatDateLong, formatTime12, runDemoLifecycle, statusChip } from "@/lib/appointments";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Appointments" };

export default async function AppointmentsPage() {
  const user = await getSessionUser();
  if (!user) redirect(`/account?next=${encodeURIComponent("/account/appointments")}`);

  const list = await db.appointments.listByOwner(user.id);
  const appointments = await Promise.all(list.map(runDemoLifecycle));

  return (
    <PageShell
      eyebrow="Appointments"
      title="Your appointments"
      description="Requests, confirmations, and visit history. A request is only an appointment once the partner confirms."
      actions={<ButtonLink href="/care">Find a vet</ButtonLink>}
    >
      {appointments.length === 0 ? (
        <EmptyState
          icon={<CalendarClock size={26} />}
          title="No appointments yet"
          body="Request a clinic or home visit from a local vet — you'll track its status here."
          action={<ButtonLink href="/care">Browse care options</ButtonLink>}
        />
      ) : (
        <div className="grid gap-4">
          {appointments.map((a) => {
            const vet = findDemoVet(a.vetId);
            const chip = statusChip[a.status];
            return (
              <Link
                key={a.id}
                href={`/account/appointments/${a.id}`}
                className="card-link group flex flex-col gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-muted">{a.ref}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${chip.cls}`}>
                      {chip.label}
                    </span>
                    <span className="chip-demo">Demo vet</span>
                  </div>
                  <p className="mt-2 font-bold">{vet?.name ?? "Local vet"}</p>
                  <p className="text-sm text-muted">
                    {formatDateLong(a.date)} · {formatTime12(a.slot)} ·{" "}
                    {a.mode === "home" ? "Home visit" : a.mode === "video" ? "Video" : "In-clinic"}
                    {a.locality ? ` · ${a.locality}` : ""}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Details <ArrowRight size={14} aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
