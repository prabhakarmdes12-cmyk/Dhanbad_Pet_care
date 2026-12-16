import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <PageShell eyebrow="Partners" title="Work with Dhanbad PetCare" description="Veterinarians and pet shops can express interest. We verify credentials and agreements before listing any partner.">
      <form className="surface-card max-w-2xl p-6" action="#">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="type">Partner type</label>
            <select id="type" className="field mt-2"><option>Veterinarian</option><option>Pet shop</option></select>
          </div>
          <div>
            <label className="label" htmlFor="business">Business / clinic name</label>
            <input id="business" className="field mt-2" />
          </div>
        </div>
        <label className="label mt-4 block" htmlFor="locality">Locality</label>
        <input id="locality" className="field mt-2" />
        <label className="label mt-4 block" htmlFor="contact">Contact number</label>
        <input id="contact" className="field mt-2" inputMode="tel" />
        <label className="mt-4 flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4" />
          <span>I agree to be contacted about onboarding. No sensitive credentials are collected on this form.</span>
        </label>
        <button type="button" className="btn-primary mt-6" aria-disabled="true">Submit interest (enabled at launch)</button>
      </form>
    </PageShell>
  );
}
