"use client";

import { Banknote, IndianRupee, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";

const blocks = [
  { key: "price" as const, icon: IndianRupee },
  { key: "confirm" as const, icon: ShieldCheck },
  { key: "pay" as const, icon: Banknote },
];

/** Clear pricing & confirmation policy — placed on home, shop, checkout, care. */
export function PolicyBlocks({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <Reveal className={className}>
      <div className="grid gap-4 sm:grid-cols-3">
        {blocks.map(({ key, icon: Icon }) => (
          <div key={key} className="surface-card p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon size={18} aria-hidden />
            </span>
            <h3 className="mt-3 text-sm font-bold">{t(`policy.${key}.title`)}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{t(`policy.${key}.body`)}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
