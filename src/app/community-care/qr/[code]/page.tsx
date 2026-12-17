import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, LifeBuoy, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { normalizeCode, publicProfile } from "@/lib/qr";
import { featureFlags } from "@/config/feature-flags";
import { ReportForm } from "@/components/qr/report-form";
import { SiteFooterNote } from "@/components/qr/privacy-note";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { code: string };
}): Promise<Metadata> {
  const code = normalizeCode(params.code);
  return {
    title: code ? `Tag ${code}` : "Community tag",
    robots: { index: false, follow: false }, // scan pages are personal, not for search
  };
}

const speciesLabel: Record<string, string> = {
  dog: "Dog",
  cat: "Cat",
  rabbit: "Rabbit",
  birds: "Birds",
  fish: "Fish",
  goat: "Goat",
  cow: "Cow",
  buffalo: "Buffalo",
  other: "Other",
};

const sterLabel = { yes: "Sterilized", no: "Not sterilized", unknown: "Status unknown" } as const;

export default async function QrScanPage({ params }: { params: { code: string } }) {
  if (!featureFlags.communityQr) notFound();

  const code = normalizeCode(params.code);
  if (!code) notFound();

  const tag = await db.qrTags.findByCode(code);
  if (!tag || !tag.active) notFound();

  // Whitelist DTO — the only data rendered below.
  const profile = publicProfile(tag);
  const waNumber = tag.channel.type === "whatsapp" ? tag.channel.number : null;

  return (
    <div className="section">
      <div className="container-shell max-w-2xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-ink">
            <ShieldCheck size={22} aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted">Community tag</p>
            <p className="font-mono text-lg font-bold">{profile.code}</p>
          </div>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="border-b bg-surface px-6 py-5">
            <h1 className="text-2xl font-bold">
              {speciesLabel[profile.species] ?? profile.species}
              <span className="ml-3 align-middle chip">{profile.area}</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Community animal · looked after by a local guardian/feeder
            </p>
          </div>

          <dl className="divide-y px-6">
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Sterilization</dt>
              <dd className="text-sm font-bold">{sterLabel[profile.sterilization]}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Vaccination record</dt>
              <dd className="max-w-[60%] text-right text-sm font-bold">{profile.vaccinationPointer}</dd>
            </div>
            {profile.note ? (
              <div className="flex items-start justify-between gap-4 py-4">
                <dt className="text-sm text-muted">Note</dt>
                <dd className="max-w-[65%] text-right text-sm font-bold">{profile.note}</dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Profile updated</dt>
              <dd className="text-sm font-bold">
                {new Date(profile.lastUpdated).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </dd>
            </div>
          </dl>

          <div className="border-t bg-canvas px-6 py-5">
            {waNumber ? (
              <a
                href={`https://wa.me/${waNumber.replace(/^(?!91)/, "91")}?text=${encodeURIComponent(
                  `Hi! I scanned community tag ${profile.code} in ${profile.area}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <MessageCircle size={16} aria-hidden /> Contact guardian on WhatsApp
              </a>
            ) : (
              <Link href="/help" className="btn-primary w-full">
                <LifeBuoy size={16} aria-hidden /> Contact through Dhanbad PetCare
              </Link>
            )}
            <p className="mt-3 text-center text-xs text-muted">{profile.consentNotice}</p>
          </div>
        </div>

        <p className="mt-4 rounded-xl border bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          Public profile only — no phone, address, or medical records are shown.{" "}
          <Link href="/legal/privacy" className="font-semibold text-primary underline underline-offset-2">
            Privacy policy
          </Link>
        </p>

        <div className="mt-5">
          <ReportForm code={profile.code} />
        </div>

        <SiteFooterNote />
      </div>
    </div>
  );
}
