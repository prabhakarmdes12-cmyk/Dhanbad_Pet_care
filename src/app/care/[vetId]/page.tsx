import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { findDemoVet } from "@/config/demo-partners";
import { PageBanner } from "@/components/ui/page-banner";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Vet" };

export default function VetDetailPage({ params }: { params: { vetId: string } }) {
  const vet = findDemoVet(params.vetId);
  if (!vet) notFound();

  const initials = vet.name
    .replace("Dr. ", "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Care", href: "/care" }, { label: vet.name }]}
        title={vet.name}
        description={`${vet.credentials} · ${vet.clinic} · ${vet.area}, Dhanbad`}
        actions={
          <ButtonLink href={`/booking/new?vet=${vet.id}`}>Request appointment</ButtonLink>
        }
      />
      <div className="section">
        <div className="container-shell grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="surface-card p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-primary-ink" aria-hidden>
                {initials}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold">{vet.name}</h1>
                  <span className="chip-demo">Demo listing</span>
                </div>
                <p className="text-sm text-muted">{vet.credentials}</p>
              </div>
            </div>

            <dl className="mt-6 divide-y text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted">Clinic / base</dt>
                <dd className="text-right font-semibold">{vet.clinic}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted">Area</dt>
                <dd className="text-right font-semibold">{vet.area}, Dhanbad</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted">Visit modes</dt>
                <dd className="text-right font-semibold">
                  {vet.modes.map((m) => (m === "clinic" ? "In-clinic" : "Home visit")).join(" + ")}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted">Consultation fee</dt>
                <dd className="text-right font-semibold">₹{vet.feeInr} <span className="chip-demo ml-1">Demo</span></dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/booking/new?vet=${vet.id}`}>Request appointment</ButtonLink>
              <ButtonLink href="/care" variant="secondary">Back to care</ButtonLink>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-6">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <MapPin size={17} className="text-accent" aria-hidden /> Coverage
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Home visits (where offered) are restricted to pilot candidate areas and confirmed by
                address before any paid request. Clinic visits are arranged at the confirmed slot.
              </p>
            </div>
            <div className="surface-card flex items-start gap-3 border-amber-300 bg-amber-50 p-6">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-amber-800" aria-hidden />
              <div>
                <h2 className="text-sm font-bold text-amber-900">Why this says “Demo”</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-900/85">
                  Partner onboarding and credential verification (WF04) are not shipped. These pilot
                  listings are seeded demo data — no real vet is listed, paid, or contacted by this build.
                </p>
              </div>
            </div>
            <Link href="/care" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
              <ArrowLeft size={14} aria-hidden /> All care options
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
