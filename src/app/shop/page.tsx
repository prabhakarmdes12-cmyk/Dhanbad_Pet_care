import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { PolicyBlocks } from "@/components/ui/policy-blocks";
import { ButtonLink } from "@/components/ui/button-link";
import { ShopCatalogue } from "./catalogue";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <PageShell
      eyebrow="Essentials"
      title="Everyday pet essentials"
      description="Routine products from verified local sellers. Prices, stock, and delivery eligibility are confirmed at quote time. No prescription items in R1."
      actions={<ButtonLink href="/service-area" variant="secondary">Check delivery coverage</ButtonLink>}
    >
      <ShopCatalogue />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="surface-card p-6">
          <h2 className="text-base font-bold">How ordering will work</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
            <li>Browse items and confirm your Dhanbad address.</li>
            <li>Get a fresh server quote (price, fees, availability).</li>
            <li>Place request; shop confirms stock before fulfillment.</li>
          </ol>
        </div>
        <div className="surface-card p-6">
          <h2 className="text-base font-bold">Why prices look provisional</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The catalogue above is <span className="chip-demo mr-1">Demo</span> seed data while partner verification completes.
            Real products, pack sizes, MRP, seller details, and stock are published only after shop onboarding
            and SKU review.
          </p>
        </div>
      </div>

      <PolicyBlocks className="mt-8" />
    </PageShell>
  );
}
