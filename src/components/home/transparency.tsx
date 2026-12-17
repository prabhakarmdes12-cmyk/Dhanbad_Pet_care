"use client";

import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/i18n/language-provider";

export function TransparencyNote() {
  const { t } = useLanguage();
  return (
    <section className="border-t bg-surface py-6">
      <div className="container-shell">
        <Reveal className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm text-muted">
          <span>{t("transparency")}</span>
          <a href="/about" className="font-semibold text-primary underline underline-offset-4">
            {t("transparency.link")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
