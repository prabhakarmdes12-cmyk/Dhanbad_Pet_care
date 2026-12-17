"use client";

import { useState, type FormEvent } from "react";
import { CONSENT_TEXT } from "@/config/qr-consent";

const speciesOptions = ["dog", "cat", "rabbit", "goat", "cow", "buffalo", "other"];

/** Ops tag issuance (placeholder console — no RBAC yet, ADR 0004). */
export function IssueForm() {
  const [species, setSpecies] = useState("dog");
  const [area, setArea] = useState("");
  const [sterilization, setSterilization] = useState<"yes" | "no" | "unknown">("unknown");
  const [vaccinationPointer, setVaccinationPointer] = useState("Held by feeder — ask on contact");
  const [channel, setChannel] = useState<"helpdesk" | "whatsapp">("helpdesk");
  const [number, setNumber] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [state, setState] = useState<{ s: "idle" | "ok" | "err"; code?: string; msg?: string }>({ s: "idle" });
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setState({ s: "idle" });
    try {
      const res = await fetch("/api/qr/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          species, area, sterilization, vaccinationPointer,
          channel, number: channel === "whatsapp" ? number : null,
          note: note || null, consent, company,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
      if (res.ok && data.code) {
        setState({ s: "ok", code: data.code });
        setArea(""); setNumber(""); setNote(""); setConsent(false);
      } else {
        setState({ s: "err", msg: data.error ?? "ERROR" });
      }
    } catch {
      setState({ s: "err", msg: "NETWORK" });
    } finally {
      setBusy(false);
    }
  }

  if (state.s === "ok" && state.code) {
    return (
      <div role="status" className="rounded-xl border border-success/40 bg-success/5 p-5">
        <p className="text-sm font-bold text-success">Tag issued: {state.code}</p>
        <p className="mt-1 text-xs text-muted">Print and attach the tag, then verify the scan page.</p>
        <button type="button" className="mt-3 text-sm font-bold text-primary hover:underline" onClick={() => setState({ s: "idle" })}>
          Issue another tag
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="surface-card space-y-4 p-6" noValidate>
      <h2 className="text-base font-bold">Issue a tag</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="qr-species">Species</label>
          <select id="qr-species" className="field mt-2" value={species} onChange={(e) => setSpecies(e.target.value)}>
            {speciesOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="qr-area">Area (locality only)</label>
          <input id="qr-area" className="field mt-2" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Hirapur" required />
        </div>
        <div>
          <label className="label" htmlFor="qr-ster">Sterilization status</label>
          <select id="qr-ster" className="field mt-2" value={sterilization} onChange={(e) => setSterilization(e.target.value as typeof sterilization)}>
            <option value="unknown">Unknown</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="qr-vacc">Vaccination pointer</label>
          <input id="qr-vacc" className="field mt-2" value={vaccinationPointer} onChange={(e) => setVaccinationPointer(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="qr-channel">Contact channel</label>
          <select id="qr-channel" className="field mt-2" value={channel} onChange={(e) => setChannel(e.target.value as typeof channel)}>
            <option value="helpdesk">Via Dhanbad PetCare (number hidden)</option>
            <option value="whatsapp">Guardian WhatsApp (shared with scanners)</option>
          </select>
        </div>
        {channel === "whatsapp" ? (
          <div>
            <label className="label" htmlFor="qr-number">Guardian WhatsApp number</label>
            <input id="qr-number" className="field mt-2" inputMode="tel" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="98xxxxxxxx" required />
          </div>
        ) : null}
      </div>
      <div>
        <label className="label" htmlFor="qr-note">Public note (optional, non-sensitive)</label>
        <input id="qr-note" className="field mt-2" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Friendly, home is near the temple" maxLength={140} />
      </div>

      <div className="rounded-lg border bg-canvas p-3 text-xs leading-relaxed text-muted">
        <p className="font-bold text-ink">Consent (recorded with the tag)</p>
        <p className="mt-1">{CONSENT_TEXT}</p>
      </div>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" className="mt-0.5 h-4 w-4" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>Guardian/feeder consent obtained — I have read the consent text above.</span>
      </label>

      <div className="hidden" aria-hidden>
        <label htmlFor="qr-company">Company</label>
        <input id="qr-company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      <div aria-live="polite">
        {state.s === "err" ? <p className="text-sm font-semibold text-danger">Failed: {state.msg}</p> : null}
      </div>
      <button type="submit" className="btn-primary" disabled={busy}>{busy ? "…" : "Issue tag"}</button>
    </form>
  );
}
