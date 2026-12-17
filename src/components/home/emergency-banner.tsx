"use client";

import Link from "next/link";
import { Siren } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

/**
 * Emergency referral banner — replaces the plain warning card.
 * Points to real help; never implies we run an ambulance.
 */
export function EmergencyBanner() {
  const { t } = useLanguage();
  return (
    <Reveal>
      <div className="h-full rounded-xl border border-amber-300 bg-amber-50 p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-amber-950">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800" aria-hidden>
            <Siren size={20} />
          </span>
          {t("emergency.title")}
        </h2>
        <ol className="mt-4 space-y-3">
          <li className="flex gap-2.5 text-sm leading-relaxed text-amber-950">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" aria-hidden />
            {t("emergency.step1")}
          </li>
          <li className="flex gap-2.5 text-sm leading-relaxed text-amber-950">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" aria-hidden />
            {t("emergency.step2")}
          </li>
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href="/help" className="btn border border-amber-400 bg-white text-amber-950 hover:bg-amber-100">
            {t("emergency.link")}
          </Link>
          <WhatsAppButton
            text="Hi Dhanbad PetCare — I need help with a pet emergency."
            label={t("hero.ctaWhatsapp")}
            className="btn border border-amber-400 bg-white !text-amber-950 hover:bg-amber-100"
          />
        </div>
      </div>
    </Reveal>
  );
}
