import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { StateCard } from "@/components/ui/state-card";
import { site } from "@/lib/site";
import { publicConfig } from "@/config/public";

const services = [
  { title: "Vet visit coordination", body: "Request a clinic or home visit with a registered veterinarian. Confirmation happens only after partner acceptance.", href: "/care" },
  { title: "Everyday essentials", body: "Browse routine food, hygiene, and accessories from a verified local seller. No prescription medicines in R1.", href: "/shop" },
  { title: "Pet records & reminders", body: "Keep household pet profiles and care reminders in one place when account features are enabled.", href: "/account/pets" },
];

const steps = [
  { title: "Check coverage", body: "We confirm Dhanbad serviceability before taking a delivery or home-visit request." },
  { title: "Request, don't assume", body: "Bookings and orders are requests until the responsible partner confirms." },
  { title: "Track with clarity", body: "You see status, confirmed details, and support options without clinical or pricing guesswork." },
];

export default function Home() {
  return (
    <>
      <section className="border-b bg-gradient-to-b from-surface to-canvas">
        <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:py-20">
          <div>
            <p className="inline-flex items-center rounded-full border bg-elevated px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              Dhanbad pilot • Non-clinical coordination
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Reliable pet care, close to home in {site.city}.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              One place to request vet appointments and order everyday essentials. Clear pricing, confirmed availability, and local support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/service-area">Check service area</ButtonLink>
              <ButtonLink href="/care" variant="secondary">Explore care</ButtonLink>
              <ButtonLink href="/shop" variant="secondary">Shop essentials</ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-xs text-muted">
              <span className="chip">Dogs & cats (R1)</span>
              <span className="chip">Registered vets only</span>
              <span className="chip">No emergency claims</span>
              <span className="chip">Asia/Kolkata</span>
            </div>
          </div>
          <div className="surface-card p-6">
            <p className="text-sm font-semibold text-primary">Service coverage</p>
            <p className="mt-2 text-sm text-muted">{site.coverageNote}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {publicConfig.coverage.candidateAreas.map((area) => (
                <div key={area} className="rounded-md border bg-canvas px-3 py-2">{area}</div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">Candidate clusters only. Final eligibility is address-checked.</p>
            <Link href="/service-area" className="mt-5 inline-flex text-sm font-semibold text-primary underline decoration-border underline-offset-4">
              Check an address
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">What you can do</p>
            <h2 className="mt-3 text-3xl font-semibold">Care and essentials, handled responsibly.</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <Link key={s.title} href={s.href} className="surface-card block p-6 transition-shadow hover:shadow-md">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.body}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-primary">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y bg-surface">
        <div className="container-shell grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">How it works</p>
            <h2 className="mt-3 text-3xl font-semibold">Simple steps. No false promises.</h2>
            <p className="mt-4 text-muted">We coordinate with verified local partners. Medical decisions remain with registered veterinarians.</p>
          </div>
          <ol className="grid gap-4">
            {steps.map((step, i) => (
              <li key={step.title} className="surface-card flex gap-4 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-semibold text-primary">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-4 lg:grid-cols-2">
          <StateCard
            tone="warning"
            title="Safety first"
            body={site.emergencyNote}
          />
          <div className="surface-card p-5">
            <h2 className="text-base font-semibold">Pilot transparency</h2>
            <p className="mt-2 text-sm text-muted">
              This is an early Dhanbad pilot foundation. Partner names, prices, hours, and payment options are shown only after verification and configuration.
            </p>
            <Link href="/about" className="mt-4 inline-flex text-sm font-semibold text-primary underline decoration-border underline-offset-4">About the service</Link>
          </div>
        </div>
      </section>
    </>
  );
}
