"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { EmergencyBanner } from "@/components/home/emergency-banner";
import { useLanguage } from "@/components/i18n/language-provider";

export function SafetyCommunity() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container-shell grid gap-5 lg:grid-cols-2">
        <EmergencyBanner />

        <Reveal delay={0.12}>
          <Link href="/community-care" className="card-link group flex h-full flex-col gap-4 p-0 sm:flex-row">
            <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:w-44 sm:shrink-0">
              <Image
                src="/images/community.jpg"
                alt="Volunteer caring for a community dog on a leafy street"
                width={440}
                height={340}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="eyebrow">{t("community.eyebrow")}</p>
              <h3 className="mt-2 text-lg font-bold">{t("community.title")}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                Rabies and bite-safety guidance, and how we approach community animals —
                public information, no rescue-dispatch promises.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                {t("community.link")} <ArrowRight size={14} aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
