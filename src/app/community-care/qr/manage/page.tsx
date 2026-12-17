import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Printer, AlertTriangle } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { featureFlags } from "@/config/feature-flags";
import { renderTagSvg, CONSENT_TEXT_VERSION } from "@/lib/qr";
import { siteUrl } from "@/config/seo";
import { IssueForm } from "@/components/qr/issue-form";

export const metadata: Metadata = { title: "QR ops console", robots: { index: false } };
export const dynamic = "force-dynamic";

/**
 * Ops placeholder for tag issuance (ADR 0004) — signed-in only.
 * No RBAC yet: any signed-in account can reach it during the pilot;
 * real roles join the partner-portal backlog.
 */
export default async function QrManagePage() {
  if (!featureFlags.communityQr) redirect("/community-care/qr");

  const user = await getSessionUser();
  if (!user) redirect("/account?next=/community-care/qr/manage");

  const [tags, reports] = await Promise.all([db.qrTags.list(), db.qrReports.listAll()]);
  const tagsWithSvg = await Promise.all(
    tags.map(async (t) => ({
      ...t,
      svg: await renderTagSvg(`${siteUrl}/community-care/qr/${t.code}`),
    }))
  );

  return (
    <div className="section">
      <div className="container-shell max-w-4xl">
        <Link href="/community-care/qr" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
          <ArrowLeft size={14} aria-hidden /> Back to QR programme
        </Link>
        <h1 className="mt-4 text-3xl font-bold">QR ops console</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Issue and review community tags. Placeholder console — no role-based access control yet;
          treat everything here as pilot operations.
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Consent text version recorded per tag: <strong>{CONSENT_TEXT_VERSION}</strong>. Issuance
            requires the guardian/feeder consent checkbox.
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <IssueForm />

          <div className="space-y-5">
            <div className="surface-card p-6">
              <h2 className="text-base font-bold">Issued tags ({tags.length})</h2>
              {tagsWithSvg.length === 0 ? (
                <p className="mt-3 text-sm text-muted">No tags yet — issue the first one.</p>
              ) : (
                <ul className="mt-3 space-y-4">
                  {tagsWithSvg.map((t) => (
                    <li key={t.code} className="flex items-start gap-4 rounded-lg border bg-canvas p-3">
                      <div
                        className="h-20 w-20 shrink-0 rounded-md bg-white p-1.5"
                        dangerouslySetInnerHTML={{ __html: t.svg }}
                      />
                      <div className="min-w-0 flex-1 text-sm">
                        <p className="font-mono font-bold">{t.code}</p>
                        <p className="text-muted">
                          {t.species} · {t.area} · {t.sterilization}
                        </p>
                        <p className="text-muted">
                          channel: {t.channel.type}
                          {t.active ? "" : " · deactivated"}
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-xs text-muted">
                          <Printer size={12} aria-hidden />
                          {new Date(t.createdAt).toLocaleDateString("en-IN")}
                          {reports.some((r) => r.code === t.code) ? (
                            <span className="chip !border-danger/40 !text-danger">
                              {reports.filter((r) => r.code === t.code).length} report(s)
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="surface-card p-6">
              <h2 className="text-base font-bold">Reports ({reports.length})</h2>
              {reports.length === 0 ? (
                <p className="mt-3 text-sm text-muted">No reports — good sign.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {reports.map((r) => (
                    <li key={r.id} className="rounded-lg border bg-canvas p-3 text-sm">
                      <p className="font-bold">
                        {r.code} · <span className="capitalize">{r.reason.replace("_", " ")}</span>
                      </p>
                      {r.details ? <p className="mt-1 text-muted">{r.details}</p> : null}
                      {r.contact ? <p className="mt-1 text-xs text-muted">Contact: {r.contact}</p> : null}
                      <p className="mt-1 text-xs text-muted">
                        {new Date(r.createdAt).toLocaleString("en-IN")}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
