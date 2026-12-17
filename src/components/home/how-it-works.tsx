"use client";

import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";

const stepTitleKeys = ["how.step1", "how.step2", "how.step3", "how.step4"] as const;
const stepBodies = [
  "We confirm serviceability in Dhanbad before anything is booked or billed.",
  "A clinic visit, a home visit, or a basket of everyday supplies.",
  "Nothing is final until your vet or seller accepts — you'll watch it happen in real time.",
  "Live status, reference numbers, and reschedule or cancel options in your account.",
];

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section className="section border-y bg-surface">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("how.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{t("how.title")}</h2>
          <p className="mt-4 text-muted">
            Every request moves through the same clear path, so you always know exactly what
            is happening.
          </p>
        </Reveal>

        <div className="relative mt-10">
          {/* Flowing connector (desktop) */}
          <svg
            aria-hidden
            preserveAspectRatio="none"
            viewBox="0 0 100 4"
            className="absolute left-[12%] top-7 hidden h-4 w-[76%] lg:block"
          >
            <line
              x1="0"
              y1="2"
              x2="100"
              y2="2"
              className="dash-flow stroke-primary/40"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 7"
            />
          </svg>

          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stepTitleKeys.map((k, i) => (
              <Reveal key={k} as="li" delay={i * 0.12}>
                <div className="surface-card h-full p-5 text-center lg:text-left">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-extrabold text-primary-ink shadow-sm lg:mx-0">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-bold">{t(k)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{stepBodies[i]}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-8 text-center" delay={0.2}>
          <ButtonLink href="/how-it-works" variant="secondary">{t("how.cta")}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
