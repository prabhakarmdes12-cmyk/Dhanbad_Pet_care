"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroScene } from "@/components/art/hero-scene";
import { HandUnderline } from "@/components/art/hand-underline";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { useLanguage } from "@/components/i18n/language-provider";
import { heroPhoto } from "@/config/home-content";

const chipKeys = ["hero.chip1", "hero.chip2", "hero.chip3", "hero.chip4"] as const;

export function Hero() {
  const { t } = useLanguage();
  return (
    <section
      className="relative overflow-hidden border-b"
      style={{
        background:
          "radial-gradient(110% 85% at 85% 8%, hsl(var(--tint-honey) / 0.45), transparent 58%), radial-gradient(95% 80% at 5% 95%, hsl(var(--tint-sage) / 0.55), transparent 55%), hsl(var(--bg-canvas))",
      }}
    >
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-6 lg:py-18">
        {/* Copy */}
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border bg-elevated/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-muted shadow-sm">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-success" aria-hidden />
            {t("hero.eyebrow")}
          </p>

          <h1 className="headline-in mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {t("hero.titleLead")}{" "}
            <span className="relative inline-block text-primary">
              {t("hero.titleAccent")}
              <HandUnderline />
            </span>{" "}
            {t("hero.titleTail")}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Book trusted local vets, request home visits, and reorder everyday essentials —
            with confirmed availability, honest prices, and one place to track it all.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/service-area">
              {t("hero.ctaPrimary")} <ArrowRight size={15} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/care" variant="secondary">{t("hero.ctaVets")}</ButtonLink>
            <WhatsAppButton
              text="Hi Dhanbad PetCare! I'd like to check service in my area."
              label={t("hero.ctaWhatsapp")}
            />
            <Link href="/help" className="text-sm font-bold text-primary hover:underline">
              {t("hero.ctaHelp")}
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {chipKeys.map((k) => (
              <li key={k} className="chip bg-elevated/80 backdrop-blur-sm">{t(k)}</li>
            ))}
          </ul>
        </div>

        {/* Living illustration */}
        <div className="relative">
          <HeroScene className="mx-auto w-full max-w-[640px]" />

          {/* Floating trust card */}
          <div className="floaty absolute right-1 top-2 hidden rounded-2xl border bg-elevated/95 px-4 py-3 shadow-[var(--shadow-float)] backdrop-blur sm:block">
            <p className="flex items-center gap-2 text-xs font-bold text-ink">
              <ShieldCheck size={15} className="text-success" aria-hidden />
              {t("hero.trustTitle")}
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{t("hero.trustSub")}</p>
          </div>

          {/* Floating photo collage card */}
          <div className="absolute -bottom-4 left-0 w-40 rotate-[-3.5deg] overflow-hidden rounded-2xl border-4 border-elevated shadow-[var(--shadow-float)] sm:w-48">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={384}
              height={288}
              priority
              className="h-28 w-full object-cover sm:h-32"
            />
            <span
              className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border bg-elevated shadow-sm"
              aria-hidden
            >
              <Heart size={16} className="fill-accent text-accent" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
