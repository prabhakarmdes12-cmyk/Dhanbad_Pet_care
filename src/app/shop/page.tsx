import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { StateCard } from "@/components/ui/state-card";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ArrowRightIcon, BagIcon, ClockIcon, ShieldCheckIcon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Shop" };

const categories = [
  { name: "Food", note: "Routine diets" },
  { name: "Hygiene", note: "Clean & care" },
  { name: "Accessories", note: "Everyday use" },
  { name: "Litter & cleanup", note: "Home essentials" },
];

export default function ShopPage() {
  return (
    <PageShell
      eyebrow="Essentials"
      title="Everyday pet essentials"
      description="Routine products from verified local sellers. Prices, stock, and delivery eligibility are confirmed at quote time."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <div key={c.name} className="surface-card p-5 transition-transform hover:-translate-y-1">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent"><BagIcon className="h-5 w-5" /></span>
            <h2 className="mt-4 font-semibold">{c.name}</h2>
            <p className="mt-1 text-sm text-muted">{c.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="kicker">Catalogue preview</p>
              <h2 className="mt-2 text-xl font-semibold">Honest states, no fake inventory.</h2>
            </div>
            <span className="chip"><ClockIcon className="h-3.5 w-3.5" /> Launching after SKU review</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
        <div className="space-y-4">
          <StateCard title="Catalogue launching after verification" body="Products, pack sizes, MRP, seller details, and stock will be published only after shop onboarding and SKU review. No prescription or controlled items." />
          <div className="surface-card p-5">
            <div className="flex items-center gap-3">
              <ShieldCheckIcon className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">How ordering will work</h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
              <li>Browse items and confirm your Dhanbad address.</li>
              <li>Get a fresh server quote (price, fees, availability).</li>
              <li>Place request; shop confirms stock before fulfillment.</li>
            </ol>
            <a href="/how-it-works" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Learn the process <ArrowRightIcon className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
