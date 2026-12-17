import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ClipboardCheck, MapPin, Route, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { StateCard } from "@/components/ui/state-card";
import { PawMark } from "@/components/ui/logo";
import { site } from "@/lib/site";
import { publicConfig } from "@/config/public";

const services = [
  {
    title: "Find a vet",
    body: "Request a clinic or home visit with a registered veterinarian. Confirmed only after partner acceptance.",
    href: "/care",
    image: "/images/service-vet.jpg",
    alt: "Veterinarian examining a calm dog in a bright clinic",
  },
  {
    title: "Shop essentials",
    body: "Browse routine food, hygiene, and accessories from verified local sellers. No prescription medicines in R1.",
    href: "/shop",
    image: "/images/service-shop.jpg",
    alt: "Pet food and essentials on warm wooden shelves",
  },
  {
    title: "Check coverage",
    body: "Enter your locality and we confirm Dhanbad serviceability before any delivery or home visit.",
    href: "/service-area",
    image: "/images/service-coverage.jpg",
    alt: "Man greeting a friendly dog on a leafy residential street",
  },
  {
    title: "Pet records",
    body: "Keep household pet profiles and care reminders in one place once account features are enabled.",
    href: "/account/pets",
    image: "/images/service-records.jpg",
    alt: "Woman with a cat on her lap at a desk with a laptop",
  },
];

const steps = [
  {
    title: "Check coverage",
    body: "We confirm Dhanbad serviceability before taking a delivery or home-visit request.",
    icon: MapPin,
  },
  {
    title: "Request, don't assume",
    body: "Bookings and orders are requests until the responsible partner confirms.",
    icon: ClipboardCheck,
  },
  {
    title: "Track with clarity",
    body: "You see status, confirmed details, and support options without clinical or pricing guesswork.",
    icon: Route,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b bg-gradient-to-b from-primary/[0.06] to-canvas">
        <div className="container-shell grid gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-20">
          <div>
            <p className="inline-flex items-center rounded-full border bg-elevated px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              Dhanbad pilot • Non-clinical coordination
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Reliable pet care, close to home in <span className="text-primary">{site.city}</span>.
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
              <span className="chip">Dogs &amp; cats (R1)</span>
              <span className="chip">Registered vets only</span>
              <span className="chip">No emergency claims</span>
              <span className="chip">Asia/Kolkata</span>
            </div>
          </div>
          <div className="relative">
            <span aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent/15" />
            <span aria-hidden className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-primary/15" />
            <div className="relative overflow-hidden rounded-[2rem] border shadow-md">
              <Image
                src="/images/hero.jpg"
                alt="Pet parent with a golden retriever and tabby cat at home"
                width={960}
                height={720}
                priority
                className="h-[22rem] w-full object-cover sm:h-[28rem]"
              />
            </div>
            <div className="absolute -bottom-6 left-4 max-w-[16rem] rounded-xl border bg-elevated p-4 shadow-md sm:left-8">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Service coverage</p>
              <p className="mt-1.5 text-sm leading-snug text-muted">{site.coverageNote}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {publicConfig.coverage.candidateAreas.map((area) => (
                  <span key={area} className="rounded-md border bg-canvas px-2 py-1 text-xs font-medium">{area}</span>
                ))}
              </div>
              <Link href="/service-area" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                Check an address <ArrowRight size={13} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What can we help you with */}
      <section className="section">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="eyebrow">Care, when you need it</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What can Dhanbad PetCare help you with?</h2>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.title} href={s.href} className="card-link group">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    width={640}
                    height={480}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-start gap-3 p-5">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                  <span className="arrow-dot mt-0.5" aria-hidden>
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section border-y bg-surface">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Simple steps. No false promises.</h2>
            <p className="mt-4 max-w-md text-muted">
              We coordinate with verified local partners. Medical decisions remain with registered veterinarians.
            </p>
            <ButtonLink href="/how-it-works" variant="secondary" className="mt-7">See the full journey</ButtonLink>
          </div>
          <ol className="grid gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="surface-card flex gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">Step {i + 1}</p>
                    <h3 className="mt-0.5 font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Safety + community */}
      <section className="section">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <StateCard tone="warning" title="Safety first" body={site.emergencyNote} />
          <Link href="/community-care" className="card-link group flex flex-col gap-4 p-0 sm:flex-row">
            <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:w-44 sm:shrink-0">
              <Image
                src="/images/community.jpg"
                alt="Volunteer caring for a community dog on a leafy street"
                width={440}
                height={340}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="eyebrow">Community care</p>
              <h3 className="mt-2 text-lg font-bold">Care beyond your home</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                Rabies and bite safety guidance, and how we approach community animals — public information, no rescue dispatch promises.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                Read the guidance <ArrowRight size={14} aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA banner */}
      <section className="container-shell pb-16">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-12 text-primary-ink sm:px-12">
          <PawMark mono size={260} className="pointer-events-none absolute -bottom-16 -right-10 rotate-12 text-primary-ink/10" />
          <div aria-hidden className="pointer-events-none absolute -right-6 top-6 h-40 w-40 rounded-full bg-primary-ink/5" />
          <div className="relative max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary-ink/70">A healthier tomorrow for every paw</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to see if we cover your area?
            </h2>
            <p className="mt-3 text-primary-ink/80">
              Address eligibility is confirmed before any paid delivery or home-visit request — no guesswork.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/service-area" className="btn bg-primary-ink text-primary hover:bg-primary-ink/90">
                Check service area <ArrowRight size={15} aria-hidden />
              </Link>
              <Link href="/how-it-works" className="btn border border-primary-ink/40 text-primary-ink hover:bg-primary-ink/10">
                Explore how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency strip */}
      <section className="border-t bg-surface py-8">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-success" aria-hidden />
            Registered vets only · verified local sellers
          </span>
          <span>
            Early Dhanbad pilot — partner names, prices, and hours appear only after verification.{" "}
            <Link href="/about" className="font-semibold text-primary underline underline-offset-4">About the service</Link>
          </span>
        </div>
      </section>
    </>
  );
}
