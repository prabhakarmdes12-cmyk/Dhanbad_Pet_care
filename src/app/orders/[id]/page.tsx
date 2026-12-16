import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "Order" };
export default function OrderPage() {
  return (
    <PageShell eyebrow="Order" title="Order status" description="Track confirmation, packing, delivery, receipts, and support.">
      <FeatureGate title="Order tracking not enabled in this build" description="Order timelines require authenticated owner-scoped APIs and partner status events (WF13/WF14/WF15)." backHref="/account/orders" backLabel="My orders" />
    </PageShell>
  );
}
