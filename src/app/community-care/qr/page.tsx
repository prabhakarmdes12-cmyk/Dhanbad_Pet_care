import type { Metadata } from "next";
import Link from "next/link";
import { QrCode, ShieldCheck, Flag, Users } from "lucide-react";
import { PageShell } from "@/components/ui/page-shell";
import { StateCard } from "@/components/ui/state-card";
import { ScanInput } from "@/components/qr/scan-input";
import { featureFlags } from "@/config/feature-flags";

export const metadata: Metadata = {
  title: "Community QR tags",
  description:
    "Non-sensitive public profiles for community animals via collar QR tags — species, area, and consented contact only.",
};

export default function CommunityQrPage() {
  if (!featureFlags.communityQr) {
    return (
      <PageShell eyebrow="Community care" title="Community QR tags" description="Launching soon.">
        <StateCard tone="neutral" title="Not open yet" body="Tag issuance opens when the community QR programme starts." />
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Community care"
      title="Community QR tags"
      description="A small tag on a community animal's collar, a scan away from the facts that matter — and nothing private."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-5">
          <div className="surface-card p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <QrCode size={17} className="text-primary" aria-hidden /> Open a tag
            </h2>
            <p className="mt-1.5 text-sm text-muted">Enter the code printed on the tag (found by scanning its QR). </p>
            <div className="mt-4">
              <ScanInput />
            </div>
          </div>

          <div className="surface-card p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <ShieldCheck size={17} className="text-success" aria-hidden /> What a scan shows
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>• Species and area (locality only — never an address)</li>
              <li>• Sterilization status and a vaccination <em>pointer</em> (where the record lives)</li>
              <li>• A consented contact channel — WhatsApp only if the guardian agreed to share it</li>
              <li>• Nothing else: no phone numbers by default, no medical records, no coordinates</li>
            </ul>
          </div>

          <div className="surface-card p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Flag size={17} className="text-accent" aria-hidden /> See something wrong?
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Every scan page has a report flow — abuse, lost tag, or wrong information. Reports go
              to our team with the tag code attached.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="surface-card p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Users size={17} className="text-primary" aria-hidden /> Feeders &amp; guardians
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tags are issued with recorded consent: you choose what the public profile says and how
              people can reach you. Change your mind anytime and the tag can be deactivated.
            </p>
            <Link href="/community-care/qr/manage" className="btn-secondary mt-4 inline-flex">
              Ops console (issued tags)
            </Link>
          </div>
          <div className="rounded-xl border border-success/30 bg-success/5 p-5 text-sm leading-relaxed text-muted">
            <span className="font-bold text-success">Privacy by default.</span> The scan page renders
            a whitelist profile only — guardian names, numbers, addresses, and records never leave
            the store unless consent makes the contact channel public.
          </div>
        </div>
      </div>
    </PageShell>
  );
}
