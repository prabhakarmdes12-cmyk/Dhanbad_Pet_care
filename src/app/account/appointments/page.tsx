import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "My appointments" };
export default function AccountAppointmentsPage() {
  return (
    <PageShell eyebrow="Account" title="My appointments" description="Upcoming and past appointment requests and confirmations.">
      <FeatureGate title="Appointments not enabled in this build" description="Appointment history requires authenticated account and partner-confirmed booking workflows (WF06/WF07)." />
    </PageShell>
  );
}
