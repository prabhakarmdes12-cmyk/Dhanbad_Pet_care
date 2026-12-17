"use client";

import { useState, type FormEvent } from "react";
import { Flag } from "lucide-react";

const reasons = [
  { value: "abuse", label: "Animal appears to be abused or neglected" },
  { value: "lost_tag", label: "Tag is lost / animal is lost" },
  { value: "wrong_info", label: "Profile information is wrong" },
  { value: "other", label: "Something else" },
] as const;

/** Report / abuse flow for a scanned tag — write-only, throttled server-side. */
export function ReportForm({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [contact, setContact] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/qr/${encodeURIComponent(code)}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason, details, contact, company }),
      });
      setState(res.ok ? "ok" : "err");
    } catch {
      setState("err");
    } finally {
      setBusy(false);
    }
  }

  if (state === "ok") {
    return (
      <p role="status" className="rounded-xl border border-success/40 bg-success/5 px-4 py-3 text-sm font-semibold text-success">
        Report received — our team will review it. Thank you for looking out.
      </p>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-danger">
        <Flag size={14} aria-hidden /> Report this tag
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border bg-surface p-4" noValidate>
      <p className="text-sm font-bold">Report tag {code}</p>
      <label className="label" htmlFor="report-reason">Reason</label>
      <select id="report-reason" className="field" value={reason} onChange={(e) => setReason(e.target.value)} required>
        <option value="">—</option>
        {reasons.map((r) => (
          <option key={r.value} value={r.value}>{r.label}</option>
        ))}
      </select>
      <label className="label" htmlFor="report-details">Details (optional)</label>
      <textarea id="report-details" className="field min-h-20" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} />
      <label className="label" htmlFor="report-contact">Contact (optional)</label>
      <input id="report-contact" className="field" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Phone or email if we may follow up" />
      <div className="hidden" aria-hidden>
        <label htmlFor="report-company">Company</label>
        <input id="report-company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <div aria-live="polite">
        {state === "err" ? (
          <p className="text-sm font-semibold text-danger">Could not submit — please retry shortly.</p>
        ) : null}
      </div>
      <div className="flex gap-2">
        <button type="submit" className="btn-primary" disabled={busy}>{busy ? "…" : "Submit report"}</button>
        <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </form>
  );
}
