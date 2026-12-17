"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, PawPrint } from "lucide-react";
import { species, type SpeciesKey } from "@/config/species";
import { LeadForm } from "@/components/ops/lead-form";

/**
 * Species segmented control on /care. Dogs & Cats link to the live
 * directory; every other category opens an honest "coming next" panel
 * with its species-specific safety note + waitlist (ADR 0005).
 */
export function SpeciesSwitcher() {
  const [openKey, setOpenKey] = useState<SpeciesKey | null>(null);
  const open = species.find((s) => s.key === openKey && s.status === "coming") ?? null;

  return (
    <div className="border-b bg-surface">
      <div className="container-shell py-4">
        <div
          role="group"
          aria-label="Animal species"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-muted">
            Species
          </span>
          {species.map((s) =>
            s.status === "live" ? (
              <Link
                key={s.key}
                href="/care#directory"
                className="inline-flex items-center gap-1.5 rounded-full border bg-elevated px-3.5 py-1.5 text-sm font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary"
              >
                <PawPrint size={14} aria-hidden /> {s.label}
              </Link>
            ) : (
              <button
                key={s.key}
                type="button"
                onClick={() => setOpenKey(openKey === s.key ? null : s.key)}
                aria-expanded={openKey === s.key}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors ${
                  openKey === s.key
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-dashed bg-canvas text-muted hover:text-ink"
                }`}
              >
                <Clock size={14} aria-hidden /> {s.label}
                <span className="text-[10px] font-bold uppercase tracking-wide opacity-70">soon</span>
              </button>
            )
          )}
        </div>

        {open ? (
          <div className="mt-4 grid gap-5 rounded-xl border bg-canvas p-5 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Coming next — not offered yet</p>
              <h3 className="mt-2 text-xl font-bold">{open.label} care</h3>
              <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
                <strong className="font-bold">Safety note:</strong> {open.safetyNote}
              </p>
              <p className="mt-3 text-sm text-muted">
                Join the waitlist and we&apos;ll contact you when a verified {open.label.toLowerCase()}{" "}
                partner is on board. No listings, prices, or services are shown until then.
              </p>
            </div>
            <LeadForm kind="species" defaultDetail={open.key} compact />
          </div>
        ) : null}
      </div>
    </div>
  );
}
