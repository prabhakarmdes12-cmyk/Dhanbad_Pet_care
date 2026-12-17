import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, PawPrint, ShieldCheck, Sparkles } from "lucide-react";
import { activeServices, nonActiveServices, type ServiceDef } from "@/config/services";
import { LeadForm } from "@/components/ops/lead-form";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Services" };

const statusChip: Record<ServiceDef["status"], { label: string; cls: string }> = {
  active: { label: "Open now", cls: "bg-success/10 text-success" },
  coming_soon: { label: "Coming soon", cls: "bg-amber-100 text-amber-800" },
  requestable: { label: "On request", cls: "bg-sky-100 text-sky-800" },
};

function speciesLine(s: ServiceDef): string {
  if (s.species.includes("all")) return "All species";
  return `For: ${s.species.join(", ")}`;
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: { species?: string };
}) {
  const requestedSpecies = searchParams?.species?.trim().toLowerCase() || "";

  return (
    <>
      <PageShell
        eyebrow="Services"
        title="Everything your pet needs — honestly listed"
        description="Open services book today. Everything else says exactly what it is: coming soon or on request — no fake availability, no invented prices."
        actions={<ButtonLink href="/booking/new">Book a visit</ButtonLink>}
      >
        {/* Active */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeServices.map((s) => (
            <div key={s.key} className="card-link flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
                  <Sparkles size={20} />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${statusChip[s.status].cls}`}>
                  {statusChip[s.status].label}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-bold">{s.label}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{s.blurb}</p>
              <p className="mt-2 text-xs font-semibold text-accent">{speciesLine(s)}</p>
              <Link
                href={s.href ?? "/services#request"}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary"
              >
                {s.key === "vet_video" ? "Request a video consult" : "Open service"}
                <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          ))}
        </div>

        {/* Non-active */}
        <div className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <ShieldCheck size={20} className="text-accent" aria-hidden />
            Coming soon &amp; on request
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-muted">
            These are not bookable yet. Join the waitlist and we&apos;ll reach out as verified
            partners and stock come online in Dhanbad — we never show prices or slots we can&apos;t
            honour.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nonActiveServices.map((s) => (
              <div key={s.key} className="flex flex-col rounded-xl border bg-elevated p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent" aria-hidden>
                    <CalendarCheck size={18} />
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${statusChip[s.status].cls}`}>
                    {statusChip[s.status].label}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-bold">{s.label}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{s.blurb}</p>
                <p className="mt-2 text-xs font-semibold text-accent">{speciesLine(s)}</p>
                {s.note ? <p className="mt-2 text-xs italic text-muted">{s.note}</p> : null}
              </div>
            ))}
          </div>
        </div>

        {/* Request / waitlist */}
        <div id="request" className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-xl border bg-primary/[0.04] p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <PawPrint size={19} className="text-primary" aria-hidden />
              Request a service
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tell us what you need and how to reach you. Requests go to the Dhanbad PetCare team
              for admin review — we match you with verified partners as they join. No spam, and
              your contact is never sold.
            </p>
            {requestedSpecies ? (
              <p className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-900">
                We&apos;ll also note your interest in services for <strong>{requestedSpecies}</strong>{" "}
                pets — the team reviews species coverage requests first.
              </p>
            ) : null}
            <ul className="mt-5 space-y-2.5 text-sm text-muted">
              <li className="flex gap-2"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> Dhanbad-only coverage</li>
              <li className="flex gap-2"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> Verified partners only — never fake listings</li>
              <li className="flex gap-2"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> Honest status: open, coming soon, or on request</li>
            </ul>
          </div>
          <div className="surface-card p-6">
            <LeadForm kind="service" compact title="Waitlist & service requests" />
          </div>
        </div>
      </PageShell>
    </>
  );
}
