import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Help" };

export default function HelpPage() {
  return (
    <PageShell eyebrow="Support" title="Help and support" description="For order, booking, or account help. We do not provide medical diagnosis or emergency treatment.">
      <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <form className="surface-card p-6" action="#">
          <label className="label" htmlFor="topic">Topic</label>
          <select id="topic" className="field mt-2" defaultValue="booking">
            <option value="booking">Booking</option>
            <option value="order">Order</option>
            <option value="account">Account</option>
            <option value="other">Other</option>
          </select>
          <label className="label mt-4 block" htmlFor="message">How can we help?</label>
          <textarea id="message" className="field mt-2 min-h-32 py-3" placeholder="Describe the issue" />
          <p className="mt-3 text-xs text-muted">Do not include medical records or payment secrets. Support is available during published hours.</p>
          <button type="button" className="btn-primary mt-5" aria-disabled="true">Submit ticket (enabled at launch)</button>
        </form>
        <div className="space-y-4">
          <div className="surface-card border-red-200 bg-red-50 p-5">
            <h2 className="text-base font-semibold text-red-900">Urgent safety</h2>
            <p className="mt-2 text-sm text-red-900/80">{site.emergencyNote}</p>
          </div>
          <div className="surface-card p-5">
            <h2 className="text-base font-semibold">Contact</h2>
            <p className="mt-2 text-sm text-muted">{site.hours}</p>
            <p className="mt-2 text-sm text-muted">Phone/WhatsApp: {site.supportPhone}</p>
            <p className="mt-2 text-sm text-muted">Email: {site.supportEmail}</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
