"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import type { Lang, StringKey } from "@/config/strings";
import { usePathname } from "next/navigation";

type Kind = "coverage" | "partner" | "species" | "species_request" | "service";

// Catalog-backed options for service requests (config/services.ts — client-safe).
import { nonActiveServices } from "@/config/services";

const partnerOptions: Record<Lang, { value: string; label: string }[]> = {
  en: [
    { value: "veterinarian", label: "Veterinarian" },
    { value: "pet_shop", label: "Pet shop" },
    { value: "groomer", label: "Groomer / salon" },
    { value: "other", label: "Other" },
  ],
  hi: [
    { value: "veterinarian", label: "पशु चिकित्सक" },
    { value: "pet_shop", label: "पेट शॉप" },
    { value: "groomer", label: "ग्रूमर / सैलून" },
    { value: "other", label: "अन्य" },
  ],
};

const speciesOptions: Record<Lang, { value: string; label: string }[]> = {
  en: [
    { value: "rabbit", label: "Rabbit" },
    { value: "birds", label: "Birds" },
    { value: "fish", label: "Fish" },
    { value: "goat", label: "Goat" },
    { value: "cow", label: "Cow" },
    { value: "buffalo", label: "Buffalo" },
  ],
  hi: [
    { value: "rabbit", label: "खरगोश" },
    { value: "birds", label: "पक्षी" },
    { value: "fish", label: "मछली" },
    { value: "goat", label: "बकरी" },
    { value: "cow", label: "गाय" },
    { value: "buffalo", label: "भैंस" },
  ],
};

type Status = { state: "idle" } | { state: "ok" } | { state: "err"; msg: string };

/**
 * Generic lead capture — coverage waitlist, partner interest, species
 * waitlist. Posts to /api/leads (honeypot + server throttle).
 */
export function LeadForm({
  kind,
  title,
  titleKey,
  defaultDetail = "",
  compact = false,
}: {
  kind: Kind;
  title?: string;
  titleKey?: StringKey;
  defaultDetail?: string;
  compact?: boolean;
}) {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [locality, setLocality] = useState("");
  const [detail, setDetail] = useState(defaultDetail);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [busy, setBusy] = useState(false);

  const options =
    kind === "partner"
      ? partnerOptions[lang]
      : kind === "species"
        ? speciesOptions[lang]
        : kind === "service"
          ? nonActiveServices.map((s) => ({ value: s.key, label: s.label }))
          : null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name,
          contact,
          locality,
          detail: options ? detail : defaultDetail || null,
          message: message || null,
          consent,
          company,
          source: pathname,
        }),
      });
      if (res.ok) {
        setStatus({ state: "ok" });
        setName(""); setContact(""); setLocality(""); setDetail(""); setMessage(""); setConsent(false);
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus({ state: "err", msg: data.error ?? "ERROR" });
      }
    } catch {
      setStatus({ state: "err", msg: "NETWORK" });
    } finally {
      setBusy(false);
    }
  }

  if (status.state === "ok") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl border border-success/40 bg-success/5 p-5"
      >
        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-success" aria-hidden />
        <div>
          <p className="text-sm font-bold text-success">{t("lead.success")}</p>
          <button
            type="button"
            className="mt-2 text-sm font-bold text-primary hover:underline"
            onClick={() => setStatus({ state: "idle" })}
          >
            {t("lead.again")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-4" : "surface-card space-y-4 p-6"} noValidate>
      {title ? <h3 className="text-lg font-bold">{title}</h3> : titleKey ? <h3 className="text-lg font-bold">{t(titleKey)}</h3> : null}

      {options ? (
        <div>
          <label className="label" htmlFor={`lead-detail-${kind}`}>{t("lead.interest")}</label>
          <select
            id={`lead-detail-${kind}`}
            className="field mt-2"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            required
          >
            <option value="">—</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`lead-name-${kind}`}>{t("lead.name")}</label>
          <input
            id={`lead-name-${kind}`}
            className="field mt-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor={`lead-contact-${kind}`}>{t("lead.contact")}</label>
          <input
            id={`lead-contact-${kind}`}
            className="field mt-2"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            inputMode="tel"
            autoComplete="tel"
            placeholder="98xxxxxxxx"
            required
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor={`lead-locality-${kind}`}>{t("lead.locality")}</label>
        <input
          id={`lead-locality-${kind}`}
          className="field mt-2"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="label" htmlFor={`lead-message-${kind}`}>{t("lead.message")}</label>
        <textarea
          id={`lead-message-${kind}`}
          className="field mt-2 min-h-20"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
        />
      </div>

      {/* Honeypot — hidden from humans */}
      <div className="hidden" aria-hidden>
        <label htmlFor={`lead-company-${kind}`}>Company</label>
        <input
          id={`lead-company-${kind}`}
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
        />
        <span>{t("lead.consent")}</span>
      </label>

      <div aria-live="polite">
        {status.state === "err" ? (
          <p className="flex items-center gap-2 text-sm font-semibold text-danger">
            <AlertCircle size={15} aria-hidden />
            {t("lead.error")}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={busy}>
        {busy ? "…" : t("lead.submit")}
      </button>
    </form>
  );
}
