import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/page-shell";

const docs: Record<string, { title: string; body: string }> = {
  terms: { title: "Terms of service", body: "Draft placeholder. Final terms must be reviewed before launch, including service scope, partner responsibilities, fees, cancellations, and liability boundaries." },
  privacy: { title: "Privacy notice", body: "Draft placeholder. Final notice must describe data collected, purpose, consent, retention, sharing, security controls, and user rights before launch." },
  refunds: { title: "Cancellation and refunds", body: "Draft placeholder. Final policy must define request/booking/order cancellation windows, partner responsibilities, refund timelines, and exclusions." },
  delivery: { title: "Delivery policy", body: "Draft placeholder. Final policy must define Dhanbad coverage, delivery windows, failed delivery handling, fees, and proof of delivery." },
  grievance: { title: "Grievance", body: "Draft placeholder. Publish grievance contact and escalation process before launch." },
};

type Props = { params: { slug: string } };

export function generateStaticParams() { return Object.keys(docs).map((slug) => ({ slug })); }
export function generateMetadata({ params }: Props): Metadata { return { title: docs[params.slug]?.title ?? "Legal" }; }

export default function LegalPage({ params }: Props) {
  const doc = docs[params.slug];
  if (!doc) notFound();
  return (
    <PageShell eyebrow="Legal" title={doc.title} description="This document is a pre-launch placeholder and not final legal advice.">
      <div className="surface-card max-w-3xl p-6">
        <p className="text-sm text-muted">{doc.body}</p>
      </div>
    </PageShell>
  );
}
