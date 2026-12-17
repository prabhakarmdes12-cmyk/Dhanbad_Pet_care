import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { PolicyBlocks } from "@/components/ui/policy-blocks";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <PageShell
      eyebrow="Checkout"
      title="Delivery details"
      description="Confirm your Dhanbad address and place the order request. The demo shop confirms stock before fulfillment."
    >
      <CheckoutForm />
      <PolicyBlocks className="mt-8" />
    </PageShell>
  );
}
