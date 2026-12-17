import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { validateLead, toRecord } from "@/lib/leads";

export const runtime = "nodejs";

/** Simple per-IP throttle: 5 submissions / 10 minutes (in-memory, pilot scale). */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function throttle(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_HITS) {
    hits.set(ip, list);
    return false;
  }
  list.push(now);
  hits.set(ip, list);
  return true;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const b = (typeof body === "object" && body ? body : {}) as Record<string, unknown>;

  // Honeypot — silently accept, store nothing.
  if (typeof b.company === "string" && b.company.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!throttle(ip)) {
    return NextResponse.json({ error: "TOO_MANY_REQUESTS" }, { status: 429 });
  }

  const result = validateLead(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error, field: result.field }, { status: 400 });
  }

  const source = typeof b.source === "string" ? b.source : "unknown";
  const record = toRecord(result.value, source);
  await db.leads.create(record);

  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}

/**
 * Lead listing for admin review (P12). Signed-in only; RBAC ships later —
 * same stance as QR manage (docs/adr/0005).
 */
export async function GET(req: NextRequest) {
  const { getSessionUser } = await import("@/lib/session");
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  }
  const kind = new URL(req.url).searchParams.get("kind");
  const leads = await db.leads.list();
  return NextResponse.json({
    leads: kind ? leads.filter((l) => l.kind === kind) : leads,
  });
}
