import type { Metadata } from "next";
import Link from "next/link";
import { QrCode, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/ui/page-shell";

export const metadata: Metadata = { title: "Community care" };

export default function CommunityCarePage() {
  return (
    <PageShell eyebrow="Community care" title="Community animal and rabies safety" description="Public safety information and referral guidance. No rescue dispatch promises.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="surface-card border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-900">If a bite or suspected rabies exposure happens</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-red-900/85">
            <li>Wash wound with soap and running water for 15 minutes where applicable.</li>
            <li>Seek urgent human medical assessment immediately.</li>
            <li>Do not touch, transport, or provoke the animal. Keep people away.</li>
            <li>Contact authorised veterinary/animal control services.</li>
          </ul>
        </div>
        <div className="surface-card p-6">
          <h2 className="font-semibold">Local contacts</h2>
          <p className="mt-2 text-sm text-muted">Verified local veterinary/animal welfare contacts will be listed here before launch with date of verification. We do not publish unverified numbers.</p>
        </div>
        <Link href="/community-care/qr" className="card-link group p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <QrCode size={18} className="text-primary" aria-hidden /> Community QR tags
            <ArrowRight size={15} className="ml-auto text-primary transition-transform group-hover:translate-x-0.5" aria-hidden />
          </h2>
          <p className="mt-2 text-sm text-muted">
            Non-sensitive public profiles for community animals — species, area, and consented
            contact only. Scan a tag or open the programme page.
          </p>
        </Link>
      </div>
    </PageShell>
  );
}
