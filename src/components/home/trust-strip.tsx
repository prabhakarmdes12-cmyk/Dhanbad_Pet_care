"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PawGlyph } from "@/components/art/paw-divider";
import { publicConfig } from "@/config/public";
import { useLanguage } from "@/components/i18n/language-provider";

function PawDot() {
  return (
    <svg viewBox="-12 -12 24 24" className="h-3.5 w-3.5 shrink-0 fill-accent/70" aria-hidden>
      <PawGlyph />
    </svg>
  );
}

/**
 * TrustStrip — slow marquee of the localities we serve + manual
 * confirmation promise. Pauses on hover; static under reduced motion.
 */
export function TrustStrip() {
  const { t } = useLanguage();
  const areas = publicConfig.coverage.candidateAreas;
  const run = (key: string, hidden: boolean) => (
    <div key={key} className="flex items-center" aria-hidden={hidden || undefined}>
      {areas.map((area) => (
        <span key={area} className="flex items-center whitespace-nowrap">
          <span className="px-5 text-lg font-bold tracking-tight text-ink/85 sm:text-xl">{area}</span>
          <PawDot />
        </span>
      ))}
    </div>
  );

  return (
    <section className="border-b bg-surface py-6">
      <div className="container-shell">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-widest text-muted">{t("trust.where")}</p>
          <Link
            href="/service-area"
            className="group inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            {t("trust.check")}
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <div className="marquee mt-3">
          <div className="marquee-track">
            {run("a", false)}
            {run("b", true)}
          </div>
        </div>
        <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wider text-muted sm:text-sm">
          {t("trust.line")}
        </p>
        <p className="mt-1 text-center text-xs text-muted">{t("trust.manual")}</p>
      </div>
    </section>
  );
}
