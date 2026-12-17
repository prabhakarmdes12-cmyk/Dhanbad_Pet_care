import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, House, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PageBanner } from "@/components/ui/page-banner";
import { StateCard } from "@/components/ui/state-card";
import { PolicyBlocks } from "@/components/ui/policy-blocks";
import { SpeciesSwitcher } from "@/components/care/species-switcher";
import { demoVets } from "@/config/demo-partners";

export const metadata: Metadata = { title: "Care" };

const services = [
  {
    icon: Building2,
    label: "Service",
    title: "Clinic consultation",
    body: "Visit a verified clinic at a confirmed slot. Fees and hours are shown before commitment.",
  },
  {
    icon: House,
    label: "Service",
    title: "Home visit request",
    body: "Available only in vet-approved areas after address and capacity confirmation.",
  },
  {
    icon: ShieldCheck,
    label: "Policy",
    title: "No clinical advice online",
    body: "We do not diagnose, prescribe, or provide emergency treatment. Medical decisions remain with the vet.",
  },
];

export default function CarePage() {
  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Care" }]}
        title="Request care from a registered veterinarian"
        description="Clinic and home visits are coordinated with verified partners. Appointment requests are confirmed only after partner acceptance."
        image="/images/service-vet.jpg"
        imageAlt="Veterinarian examining a calm beagle in a bright clinic"
        actions={<ButtonLink href="/booking/new">Request appointment</ButtonLink>}
      />
      <SpeciesSwitcher />
      <div className="section">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="surface-card p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
                    <Icon size={21} />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-accent">{s.label}</p>
                  <h2 className="mt-1.5 text-lg font-bold">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div className="surface-card p-6">
              <h2 className="text-base font-bold">How confirmation works</h2>
              <ol className="mt-4 space-y-4">
                {[
                  ["You send a request", "Pick a mode, day, and slot. Nothing is booked yet."],
                  ["The partner accepts or offers an alternative", "A registered vet or clinic confirms, reschedules, or declines — no silent substitutions."],
                  ["You get a confirmed appointment", "Status, location, instructions, and support options appear in your appointment detail."],
                ].map(([title, body], i) => (
                  <li key={title} className="flex gap-3.5">
                    <span className="step-num border-2 border-primary bg-elevated text-primary">{i + 1}</span>
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="mt-0.5 text-sm text-muted">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/booking/new">Request appointment</ButtonLink>
                <ButtonLink href="/how-it-works" variant="secondary">How it works</ButtonLink>
              </div>
            </div>
            <StateCard
              tone="warning"
              title="Safety first"
              body="Not an emergency or ambulance service. For bites, suspected rabies, seizures, collapse, severe distress, or poisoning risk, contact a veterinarian or human medical service immediately."
            />
          </div>

          {/* Vet directory (demo partners — WF04 not shipped) */}
          <div className="mt-14" id="directory" aria-label="Vet directory">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Dhanbad directory</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Registered vets (demo)</h2>
              </div>
              <span className="chip-demo">Demo listings</span>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {demoVets.map((v) => {
                const initials = v.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("");
                return (
                  <Link key={v.id} href={`/care/${v.id}`} className="card-link group p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-ink" aria-hidden>
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold">{v.name}</h3>
                        <p className="truncate text-xs text-muted">{v.credentials}</p>
                      </div>
                    </div>
                    <p className="mt-3 truncate text-sm text-muted">{v.clinic}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t pt-3">
                      <span className="chip">{v.area}</span>
                      <span className="chip">₹{v.feeInr}</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-primary">
                        View <ArrowRight size={13} aria-hidden />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted">
              Seeded demo partners — no real vet is listed or contacted by this build. Real listings
              publish after credential verification (WF04).
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <PolicyBlocks />
      </div>
    </>
  );
}
