"use client";

import Link from "next/link";
import { BadgeCheck, ArrowRight } from "lucide-react";
import { demoVets } from "@/config/demo-partners";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";

/**
 * Verified-partner block — honest at all times (plan D3).
 * Counts partners with `verified: true`; today that is zero, so the
 * empty state renders by design. Demo listings live on /care only.
 */
export function VerifiedPartners() {
  const { t } = useLanguage();
  const verified = demoVets.filter((v) => v.verified);

  return (
    <section className="section pb-0">
      <div className="container-shell">
        <Reveal>
          <div className="surface-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-success/10 text-success">
              <BadgeCheck size={26} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold">{t("verified.title")}</h2>
              {verified.length === 0 ? (
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t("verified.empty")}</p>
              ) : (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {verified.map((v) => (
                    <li key={v.id} className="chip !border-success/40 !text-success">
                      <BadgeCheck size={13} className="mr-1" aria-hidden /> {v.name} · {v.clinic}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                <Link href="/partners" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                  {t("verified.ctaPartners")} <ArrowRight size={14} aria-hidden />
                </Link>
                <Link href="/how-it-works" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                  {t("verified.ctaHow")} <ArrowRight size={14} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
