import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { StateCard } from "@/components/ui/state-card";

export const metadata: Metadata = { title: "Care" };

export default function CarePage() {
  return (
    <PageShell
      eyebrow="Veterinary care"
      title="Request care from a registered veterinarian"
      description="Clinic and home visits are coordinated with verified partners. Appointment requests are confirmed only after partner acceptance."
      actions={<ButtonLink href="/booking/new">Request appointment</ButtonLink>}
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Service</p>
          <h2 className="mt-2 font-semibold">Clinic consultation</h2>
          <p className="mt-2 text-sm text-muted">Visit a verified clinic at a confirmed slot. Fees and hours are shown before commitment.</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Service</p>
          <h2 className="mt-2 font-semibold">Home visit request</h2>
          <p className="mt-2 text-sm text-muted">Available only in vet-approved areas after address and capacity confirmation.</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Policy</p>
          <h2 className="mt-2 font-semibold">No clinical advice online</h2>
          <p className="mt-2 text-sm text-muted">We do not diagnose, prescribe, or provide emergency treatment. Medical decisions remain with the vet.</p>
        </div>
      </div>
      <div className="mt-6">
        <StateCard tone="warning" title="No verified partner published yet" body="Vet profiles, fees, schedules, and booking actions will appear only after credential verification and partner agreement. Do not treat this page as live availability." />
      </div>
    </PageShell>
  );
}
