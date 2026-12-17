import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { validateReport, throttle, normalizeCode, type QrReportRecord } from "@/lib/qr";
import { featureFlags } from "@/config/feature-flags";

export const runtime = "nodejs";

/** Public report flow for a scanned tag — write-only, throttled, honeypotted. */
export async function POST(req: NextRequest, { params }: { params: { code: string } }) {
  if (!featureFlags.communityQr) {
    return NextResponse.json({ error: "FLAG_OFF" }, { status: 404 });
  }

  const code = normalizeCode(params.code);
  if (!code) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const tag = await db.qrTags.findByCode(code);
  if (!tag || !tag.active) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }
  const b = (typeof body === "object" && body ? body : {}) as Record<string, unknown>;

  if (typeof b.company === "string" && b.company.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!throttle(ip, 5)) return NextResponse.json({ error: "TOO_MANY_REQUESTS" }, { status: 429 });

  const result = validateReport(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  const report: QrReportRecord = {
    id: `qrr_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    code,
    ...result.value,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  await db.qrReports.create(report);

  return NextResponse.json({ ok: true }, { status: 201 });
}
