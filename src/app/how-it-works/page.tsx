import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";

export const metadata: Metadata = { title: "How it works" };

const steps = [
  ["Check coverage", "Enter your locality. We confirm serviceability for delivery/home visits in Dhanbad before accepting requests."],
  ["Choose care or essentials", "Request a vet appointment or build an essentials order. You see what is confirmed vs. pending."],
  ["Partner confirms", "A registered vet or verified shop accepts, offers an alternative, or declines. No silent substitutions."],
  ["Track and get support", "Status updates, receipts, and support are available. Clinical responsibility stays with the veterinarian."],
];

export default function HowItWorksPage() {
  return (
    <PageShell eyebrow="Process" title="How Dhanbad PetCare works" description="A coordination service built for clarity: real availability, confirmed actions, and local support.">
      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s, i) => (
          <div key={s[0]} className="surface-card p-6">
            <p className="text-sm font-semibold text-accent">Step {i + 1}</p>
            <h2 className="mt-2 text-lg font-semibold">{s[0]}</h2>
            <p className="mt-2 text-sm text-muted">{s[1]}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
