import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { FeatureGate } from "@/components/ui/feature-gate";
export const metadata: Metadata = { title: "My orders" };
export default function AccountOrdersPage() {
  return (
    <PageShell eyebrow="Account" title="My orders" description="Active and past orders, with receipts and support.">
      <FeatureGate title="Orders not enabled in this build" description="Order history requires authenticated account and server-side order records (WF13)." />
    </PageShell>
  );
}
