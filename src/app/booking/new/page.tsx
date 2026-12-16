import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";

export const metadata: Metadata = { title: "Request appointment" };

export default function BookingNewPage() {
  return (
    <PageShell eyebrow="Booking" title="Request a vet appointment" description="Requests are reviewed and confirmed by the responsible partner. No medical advice or emergency handling.">
      <FeatureGate title="Booking requests not enabled in this build" description="Appointment request submission requires verified partner config, consented contact, server-side validation, and partner acceptance workflow (WF06)." backHref="/care" backLabel="Back to care" />
    </PageShell>
  );
}
