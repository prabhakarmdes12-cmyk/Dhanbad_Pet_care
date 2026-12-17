"use client";

import { useLanguage } from "@/components/i18n/language-provider";

/** EN | हिं segmented toggle for the header. */
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex overflow-hidden rounded-full border bg-elevated"
    >
      {(["en", "hi"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1.5 text-xs font-bold transition-colors ${
            lang === l ? "bg-primary text-primary-ink" : "text-muted hover:text-ink"
          }`}
        >
          {l === "en" ? "EN" : "हिं"}
        </button>
      ))}
    </div>
  );
}
