import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { LeadForm } from "@/components/ops/lead-form";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <PageShell
      eyebrow="Partners"
      title="Work with Dhanbad PetCare"
      description="Veterinarians and pet shops can express interest. We verify credentials and agreements before listing any partner."
    >
      <div className="max-w-2xl">
        <LeadForm kind="partner" />
        <p className="mt-4 text-xs text-muted">
          No sensitive credentials are collected on this form — formal document verification
          happens only after we contact you.
        </p>
      </div>
    </PageShell>
  );
}
