import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "Cart" };
export default function CartPage() {
  return (
    <PageShell eyebrow="Shop" title="Your cart" description="Review items and get a fresh quote before placing a request.">
      <FeatureGate title="Cart not enabled in this build" description="Cart/quote requires server-side pricing, inventory validation, and coverage checks (WF12)." backHref="/shop" backLabel="Back to shop" />
    </PageShell>
  );
}
