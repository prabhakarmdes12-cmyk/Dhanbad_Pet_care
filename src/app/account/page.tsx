import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <PageShell eyebrow="Account" title="My account" description="Manage profile, addresses, consents, and requests when secure sign-in is enabled.">
      <FeatureGate title="Sign-in not enabled in this build" description="OTP sign-in, consent capture, and account data will be enabled only after security, privacy, and backend workflow controls are in place (WF02)." />
    </PageShell>
  );
}
