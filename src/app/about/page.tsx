import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell eyebrow="About" title="Built for Dhanbad pet families" description={site.description}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="surface-card p-6">
          <h2 className="font-semibold">What we are</h2>
          <p className="mt-2 text-sm text-muted">A local coordination and essentials service. We help households connect with verified veterinary providers and buy routine pet supplies.</p>
        </div>
        <div className="surface-card p-6">
          <h2 className="font-semibold">What we are not</h2>
          <p className="mt-2 text-sm text-muted">Not a hospital, ambulance, pharmacy, or medical advice provider. We do not diagnose, prescribe, or guarantee treatment outcomes.</p>
        </div>
      </div>
    </PageShell>
  );
}
