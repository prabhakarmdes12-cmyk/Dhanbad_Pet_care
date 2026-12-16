import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";

export const metadata: Metadata = { title: "My pets" };

export default function PetsPage() {
  return (
    <PageShell eyebrow="Account" title="My pets" description="Household pet profiles, records, and reminders (R1/R1.1 staged).">
      <FeatureGate title="Pet profiles not enabled in this build" description="Pet onboarding and health records require authenticated owner-scoped APIs and audit controls (WF03/WF08/WF09)." />
    </PageShell>
  );
}
