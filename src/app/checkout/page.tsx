import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "Checkout" };
export default function CheckoutPage() {
  return (
    <PageShell eyebrow="Shop" title="Checkout" description="Confirm address, delivery window, and itemised quote. No payment is captured before approved confirmation flow.">
      <FeatureGate title="Checkout not enabled in this build" description="Checkout requires verified address, quote snapshot, idempotent order request, and partner confirmation (WF13)." backHref="/shop" backLabel="Back to shop" />
    </PageShell>
  );
}
