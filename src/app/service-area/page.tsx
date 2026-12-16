import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { publicConfig } from "@/config/public";

export const metadata: Metadata = { title: "Service area" };

export default function ServiceAreaPage() {
  return (
    <PageShell
      eyebrow="Coverage"
      title="Check if we can serve your address"
      description="Dhanbad-only pilot. We confirm eligibility manually before accepting any paid delivery or home-visit request."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <form className="surface-card p-6" action="#" method="post">
          <label className="label" htmlFor="locality">Locality or landmark</label>
          <input id="locality" name="locality" className="field mt-2" placeholder="e.g., Saraidhela" autoComplete="address-level2" />
          <label className="label mt-4 block" htmlFor="pin">PIN code (optional)</label>
          <input id="pin" name="pin" className="field mt-2" inputMode="numeric" placeholder="826xxx" />
          <label className="label mt-4 block" htmlFor="phone">Mobile number for callback (optional)</label>
          <input id="phone" name="phone" className="field mt-2" inputMode="tel" autoComplete="tel" placeholder="+91" />
          <p className="mt-4 text-xs text-muted">Coverage checks are not saved as a service promise. Location permission is never required.</p>
          <button type="button" className="btn-primary mt-6" aria-disabled="true">Submit check (enabled at launch)</button>
        </form>
        <div className="space-y-4">
          <div className="surface-card p-6">
            <h2 className="text-base font-semibold">Pilot candidate areas</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
              {publicConfig.coverage.candidateAreas.map((a) => <li key={a} className="rounded-md border bg-canvas px-3 py-2">{a}</li>)}
            </ul>
            <p className="mt-4 text-xs text-muted">Radius: ~{publicConfig.coverage.radiusKm} km road-service area (manual confirmation). Outside coverage can request callback.</p>
          </div>
          <div className="surface-card border-amber-300 bg-amber-50 p-5">
            <h2 className="text-base font-semibold">How decisions work</h2>
            <p className="mt-2 text-sm text-muted">Eligible means we can serve after confirmation. Pending means we need a manual check. Outside zone means we cannot commit delivery yet.</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
