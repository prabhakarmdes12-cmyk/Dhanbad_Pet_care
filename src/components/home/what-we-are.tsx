"use client";

import { Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";

const areKeys = ["weAre.r1", "weAre.r2", "weAre.r3", "weAre.r4"] as const;
const arentKeys = ["weAre.x1", "weAre.x2", "weAre.x3", "weAre.x4"] as const;

/** Explicit "what we are / are not" honesty columns. */
export function WhatWeAre() {
  const { t } = useLanguage();
  return (
    <section className="section pb-0">
      <div className="container-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Honesty</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{t("weAre.title")}</h2>
        </Reveal>
        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full border-success/30 p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-success">
                <Check size={16} aria-hidden /> {t("weAre.are")}
              </h3>
              <ul className="mt-4 space-y-3">
                {areKeys.map((k) => (
                  <li key={k} className="flex items-start gap-2.5 text-sm font-semibold">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success" aria-hidden>
                      <Check size={12} />
                    </span>
                    {t(k)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="surface-card h-full border-danger/30 p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-danger">
                <X size={16} aria-hidden /> {t("weAre.arent")}
              </h3>
              <ul className="mt-4 space-y-3">
                {arentKeys.map((k) => (
                  <li key={k} className="flex items-start gap-2.5 text-sm font-semibold text-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger" aria-hidden>
                      <X size={12} />
                    </span>
                    {t(k)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
