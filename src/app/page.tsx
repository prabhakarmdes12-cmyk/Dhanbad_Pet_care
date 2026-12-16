import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { StateCard } from "@/components/ui/state-card";
import { HeroVisual } from "@/components/ui/hero-visual";
import { ArrowRightIcon, BagIcon, ClockIcon, PinIcon, ShieldCheckIcon, SparkIcon, StethoscopeIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { publicConfig } from "@/config/public";

const services = [
  { title: "Vet visit coordination", body: "Request a clinic or home visit with a registered veterinarian. Confirmation happens only after partner acceptance.", href: "/care", Icon: StethoscopeIcon, tag: "Care" },
  { title: "Everyday essentials", body: "Browse routine food, hygiene, and accessories from a verified local seller. No prescription medicines in R1.", href: "/shop", Icon: BagIcon, tag: "Shop" },
  { title: "Pet records & reminders", body: "Keep household pet profiles and care reminders in one place when account features are enabled.", href: "/account/pets", Icon: ShieldCheckIcon, tag: "Continuity" },
];

const steps = [
  { title: "Check coverage", body: "We confirm Dhanbad serviceability before taking a delivery or home-visit request.", Icon: PinIcon },
  { title: "Request, don't assume", body: "Bookings and orders are requests until the responsible partner confirms.", Icon: ClockIcon },
  { title: "Track with clarity", body: "You see status, confirmed details, and support options without clinical or pricing guesswork.", Icon: SparkIcon },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="hero-orbit left-[-180px] top-[-160px] h-[420px] w-[420px] glow-primary" aria-hidden />
        <div className="hero-orbit right-[-140px] top-[80px] h-[360px] w-[360px] glow-accent" aria-hidden />
        <div className="container-shell relative grid gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-elevated/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              Dhanbad pilot • Non-clinical coordination
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Reliable pet care, <span className="text-primary">close to home</span> in {site.city}.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              One calm place to request vet appointments and order everyday essentials. Clear pricing, confirmed availability, and local support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/service-area">Check service area <ArrowRightIcon className="h-4 w-4" /></ButtonLink>
              <ButtonLink href="/care" variant="secondary">Explore care</ButtonLink>
              <ButtonLink href="/shop" variant="secondary">Shop essentials</ButtonLink>
            </div>
            <div className="mt-9 flex flex-wrap gap-2 text-xs text-muted">
              <span className="chip">Dogs & cats (R1)</span>
              <span className="chip">Registered vets only</span>
              <span className="chip">No emergency claims</span>
              <span className="chip">Asia/Kolkata</span>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="kicker">What you can do</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Care and essentials, handled responsibly.</h2>
            </div>
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">See the process <ArrowRightIcon className="h-4 w-4" /></Link>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {services.map(({ title, body, href, Icon, tag }) => (
              <Link key={title} href={href} className="surface-card group relative overflow-hidden p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[40px] bg-primary/5" aria-hidden />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="relative mt-5 text-xs font-semibold uppercase tracking-wide text-accent">{tag}</p>
                <h3 className="relative mt-1 text-lg font-semibold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{body}</p>
                <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Learn more <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y bg-surface">
        <div className="container-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="kicker">Coverage</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Made for Dhanbad, not everywhere.</h2>
            <p className="mt-4 text-muted">We launch with a manually approved service radius around a verified shop and vet-approved home-visit areas.</p>
            <div className="soft-panel mt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent"><PinIcon className="h-5 w-5" /></span>
                <div>
                  <p className="font-semibold">{publicConfig.coverage.radiusKm} km road-service pilot</p>
                  <p className="text-xs text-muted">Not district-wide. No pincode-only promises.</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {publicConfig.coverage.candidateAreas.map((area) => <span key={area} className="chip">{area}</span>)}
              </div>
            </div>
          </div>
          <ol className="grid gap-4">
            {steps.map((step, i) => (
              <li key={step.title} className="surface-card flex gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><step.Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">Step {i + 1}</p>
                  <h3 className="mt-1 font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <StateCard tone="warning" title="Safety first" body={site.emergencyNote} />
          <div className="surface-card p-6">
            <p className="kicker">Pilot transparency</p>
            <h2 className="mt-3 text-xl font-semibold">Real details only, after verification.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Partner names, prices, hours, and payment options are published only after verification and configuration. This build demonstrates the experience without real transactions.
            </p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">About the service <ArrowRightIcon className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
