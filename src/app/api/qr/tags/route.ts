import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { featureFlags } from "@/config/feature-flags";
import { generateCode, throttle, CONSENT_TEXT_VERSION, type QrTagRecord } from "@/lib/qr";

export const runtime = "nodejs";

const SPECIES = ["dog", "cat", "rabbit", "birds", "fish", "goat", "cow", "buffalo", "other"];

/** Issue a community QR tag — authed + flag-gated (ops placeholder, ADR 0004). */
export async function POST(req: NextRequest) {
  if (!featureFlags.communityQr) {
    return NextResponse.json({ error: "FLAG_OFF" }, { status: 404 });
  }
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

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
  if (!throttle(ip, 10)) return NextResponse.json({ error: "TOO_MANY_REQUESTS" }, { status: 429 });

  const species = typeof b.species === "string" ? b.species.toLowerCase() : "";
  if (!SPECIES.includes(species)) return NextResponse.json({ error: "SPECIES_REQUIRED" }, { status: 400 });

  const area = typeof b.area === "string" ? b.area.trim().slice(0, 80) : "";
  if (area.length < 2) return NextResponse.json({ error: "AREA_REQUIRED" }, { status: 400 });

  const sterilization = (["yes", "no", "unknown"].includes(String(b.sterilization))
    ? b.sterilization
    : "unknown") as "yes" | "no" | "unknown";

  const vaccinationPointer =
    typeof b.vaccinationPointer === "string" && b.vaccinationPointer.trim()
      ? b.vaccinationPointer.trim().slice(0, 160)
      : "Held by guardian — ask on contact";

  const channelType = b.channel === "whatsapp" ? "whatsapp" : "helpdesk";
  let channel: QrTagRecord["channel"];
  if (channelType === "whatsapp") {
    const digits = typeof b.number === "string" ? b.number.replace(/\D/g, "") : "";
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json({ error: "NUMBER_REQUIRED" }, { status: 400 });
    }
    channel = { type: "whatsapp", number: digits };
  } else {
    channel = { type: "helpdesk" };
  }

  if (b.consent !== true) return NextResponse.json({ error: "CONSENT_REQUIRED" }, { status: 400 });

  const note = typeof b.note === "string" && b.note.trim() ? b.note.trim().slice(0, 140) : null;

  const existing = await db.qrTags.allCodes();
  const code = await generateCode(existing);

  const tag: QrTagRecord = {
    id: `qrtag_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    code,
    species,
    area,
    sterilization,
    vaccinationPointer,
    channel,
    consent: { grantedAt: new Date().toISOString(), textVersion: CONSENT_TEXT_VERSION },
    note,
    issuedBy: user.id,
    active: true,
    createdAt: new Date().toISOString(),
  };
  await db.qrTags.create(tag);

  return NextResponse.json({ ok: true, code: tag.code }, { status: 201 });
}

/** List issued tags + reports — authed ops view. */
export async function GET() {
  if (!featureFlags.communityQr) {
    return NextResponse.json({ error: "FLAG_OFF" }, { status: 404 });
  }
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const [tags, reports] = await Promise.all([db.qrTags.list(), db.qrReports.listAll()]);
  return NextResponse.json({
    tags: tags.map((t) => ({
      code: t.code,
      species: t.species,
      area: t.area,
      sterilization: t.sterilization,
      channel: t.channel.type,
      active: t.active,
      createdAt: t.createdAt,
      reportCount: reports.filter((r) => r.code === t.code).length,
    })),
    reports: reports.slice(0, 50),
  });
}
