"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PawPattern } from "@/components/art/paw-pattern";
import { useLanguage } from "@/components/i18n/language-provider";

function FloatHeart({ className, delay }: { className: string; delay: string }) {
  return (
    <span className={`heart pointer-events-none absolute h-5 w-5 ${className}`} style={{ animationDelay: delay }} aria-hidden>
      <svg viewBox="-12 -12 24 24" className="h-full w-full fill-white/55">
        <path d="M -10 -4 C -10 -8.5, -4 -12.5, 0 -9.5 C 4 -12.5, 10 -8.5, 10 -4 C 10 3, 0 10, 0 10 C 0 10, -10 3, -10 -4 Z" />
      </svg>
    </span>
  );
}

export function Cta() {
  const { t } = useLanguage();
  return (
    <section className="container-shell pb-16">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-14 text-primary-ink sm:px-12">
        <PawPattern id="cta-paws" className="text-primary-ink" opacity={0.15} />
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary-ink/5" />
        <span aria-hidden className="pointer-events-none absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-primary-ink/5" />

        <FloatHeart className="left-[58%] top-6" delay="0s" />
        <FloatHeart className="left-[76%] top-16 scale-75" delay="1.4s" />
        <FloatHeart className="left-[88%] top-8 scale-50" delay="2.6s" />

        <div className="relative max-w-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary-ink/70">{t("cta.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{t("cta.title")}</h2>
          <p className="mt-3 text-primary-ink/85">
            Enter your locality — we confirm eligibility before any booking or delivery is
            accepted.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/service-area" className="btn bg-primary-ink text-primary hover:bg-primary-ink/90">
              {t("cta.primary")} <ArrowRight size={15} aria-hidden />
            </Link>
            <Link href="/how-it-works" className="btn border border-primary-ink/40 text-primary-ink hover:bg-primary-ink/10">
              {t("cta.secondary")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
