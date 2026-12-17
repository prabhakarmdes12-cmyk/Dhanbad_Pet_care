import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";

export const metadata: Metadata = { title: "Service status" };

export default function StatusPage() {
  return (
    <PageShell eyebrow="Status" title="Service status" description="Planned maintenance and service interruptions will be posted here. No private data.">
      <div className="surface-card p-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden />
          <p className="font-medium">No active incidents reported.</p>
        </div>
        <p className="mt-3 text-sm text-muted">Live systems are not switched on yet. This page will reflect real operational status once services launch.</p>
      </div>
    </PageShell>
  );
}
