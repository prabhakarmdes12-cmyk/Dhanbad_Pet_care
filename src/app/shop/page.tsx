import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { StateCard } from "@/components/ui/state-card";

export const metadata: Metadata = { title: "Shop" };

const categories = ["Food", "Hygiene", "Accessories", "Litter & cleanup"];

export default function ShopPage() {
  return (
    <PageShell
      eyebrow="Essentials"
      title="Everyday pet essentials"
      description="Routine products from verified local sellers. Prices, stock, and delivery eligibility are confirmed at quote time."
    >
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => <span key={c} className="chip">{c}</span>)}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <StateCard title="Catalogue launching after verification" body="Products, pack sizes, MRP, seller details, and stock will be published only after shop onboarding and SKU review. No prescription or controlled items." />
        <div className="surface-card p-5">
          <h2 className="text-base font-semibold">How ordering will work</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
            <li>Browse items and confirm your Dhanbad address.</li>
            <li>Get a fresh server quote (price, fees, availability).</li>
            <li>Place request; shop confirms stock before fulfillment.</li>
          </ol>
        </div>
      </div>
    </PageShell>
  );
}
