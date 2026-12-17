import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "Membership" };
export default function MembershipPage() {
  return (
    <PageShell eyebrow="Membership" title="PetCare Plus" description="Planned R1.1 feature. Terms and benefits will be shown clearly before any purchase.">
      <FeatureGate title="Membership is not active" description="Membership is feature-flagged off until service validation, legal/payment terms, and ledger controls are approved (WF17)." />
    </PageShell>
  );
}
