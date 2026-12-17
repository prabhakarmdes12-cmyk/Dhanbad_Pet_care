"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ServiceMedallion } from "@/components/art/service-medallions";
import { serviceMeta } from "@/config/home-content";
import { useLanguage } from "@/components/i18n/language-provider";

const bodies: Record<string, string> = {
  vet: "Browse registered veterinarians, then request a clinic or home visit. Nothing is confirmed until your vet accepts.",
  shop: "Food, hygiene, and accessories from verified local sellers — priced clearly, delivered on your schedule.",
  coverage: "Home visits across Dhanbad — we confirm your locality first, so there are no surprise trips or fees.",
  records: "Household pet profiles — breed, age, weight, notes — ready for every booking and reminder.",
};

export function Services() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t("services.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{t("services.title")}</h2>
          <p className="mt-4 text-muted">
            Four things, built end-to-end — requests, confirmations, and tracking included.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceMeta.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.1}>
              <Link href={s.href} className="card-link group h-full">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    width={640}
                    height={480}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 flex h-12 w-12 items-center justify-center rounded-full border bg-elevated/95 text-primary shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <ServiceMedallion name={s.medallion} />
                  </span>
                </div>
                <div className="flex items-start gap-3 p-5">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold">{t(`services.${s.key}`)}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{bodies[s.key]}</p>
                  </div>
                  <span className="arrow-dot mt-0.5" aria-hidden>
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
