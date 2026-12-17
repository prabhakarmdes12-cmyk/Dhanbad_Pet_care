import path from "path";
import { CONSENT_TEXT, CONSENT_TEXT_VERSION } from "@/config/qr-consent";

export { CONSENT_TEXT, CONSENT_TEXT_VERSION };

/**
 * Community QR identity (ADR 0004).
 *
 * Privacy rules:
 * - Public profile is a WHITELIST DTO — anything not listed here never
 *   reaches the scan page (no guardian name, number, address, records).
 * - The guardian number is used server-side only to build a consented
 *   wa.me link when channel === "whatsapp".
 * - Reports are write-only; no public listing of reports.
 */

export type QrChannel =
  | { type: "whatsapp"; number: string } // consented: number shared with scanners
  | { type: "helpdesk" }; // number never exposed

export type QrTagRecord = {
  id: string;
  code: string; // display code e.g. DPC-7K2M9Q
  species: string;
  area: string; // locality only — never an address
  sterilization: "yes" | "no" | "unknown";
  vaccinationPointer: string; // non-sensitive pointer, e.g. "held by feeder"
  channel: QrChannel;
  consent: { grantedAt: string; textVersion: string };
  note: string | null; // non-sensitive public note
  issuedBy: string; // userId of the ops operator
  active: boolean;
  createdAt: string;
};

export type QrReportRecord = {
  id: string;
  code: string;
  reason: "abuse" | "lost_tag" | "wrong_info" | "other";
  details: string | null;
  contact: string | null;
  status: "new";
  createdAt: string;
};

export type PublicQrProfile = {
  code: string;
  species: string;
  area: string;
  sterilization: "yes" | "no" | "unknown";
  vaccinationPointer: string;
  note: string | null;
  lastUpdated: string;
  channel: { type: "whatsapp" } | { type: "helpdesk" };
  consentNotice: string;
};

/** Whitelist DTO — the ONLY shape the public scan page may render. */export function publicProfile(tag: QrTagRecord): PublicQrProfile {
  return {
    code: tag.code,
    species: tag.species,
    area: tag.area,
    sterilization: tag.sterilization,
    vaccinationPointer: tag.vaccinationPointer,
    note: tag.note,
    lastUpdated: tag.createdAt,
    channel: tag.channel.type === "whatsapp" ? { type: "whatsapp" } : { type: "helpdesk" },
    consentNotice: `Guardian consented (${tag.consent.textVersion}) to this public profile.`,
  };
}

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no I/L/O/0/1

function randomCode(): string {
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return `DPC-${out}`;
}

/** Collision-safe code — retries against the store. */
export async function generateCode(existing: Set<string>): Promise<string> {
  for (let attempt = 0; attempt < 20; attempt++) {
    const code = randomCode();
    if (!existing.has(code)) return code;
  }
  throw new Error("QR_CODE_EXHAUSTED");
}

export function normalizeCode(raw: string): string {
  const clean = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (/^DPC[-_]?[A-Z0-9]{6}$/.test(clean)) {
    return clean.startsWith("DPC-") ? clean : `DPC-${clean.slice(3)}`;
  }
  return "";
}

const REPORT_REASONS = ["abuse", "lost_tag", "wrong_info", "other"] as const;

export function validateReport(body: unknown):
  | { ok: true; value: { reason: (typeof REPORT_REASONS)[number]; details: string | null; contact: string | null } }
  | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) return { ok: false, error: "INVALID_JSON" };
  const b = body as Record<string, unknown>;
  const reason = b.reason as (typeof REPORT_REASONS)[number];
  if (!REPORT_REASONS.includes(reason)) return { ok: false, error: "INVALID_REASON" };
  const details = typeof b.details === "string" ? b.details.trim().slice(0, 500) : "";
  const contact = typeof b.contact === "string" ? b.contact.trim().slice(0, 120) : "";
  return { ok: true, value: { reason, details: details || null, contact: contact || null } };
}

/** Simple per-IP throttle shared by QR write endpoints (pilot scale). */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;

export function throttle(ip: string, max = MAX_HITS): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= max) {
    hits.set(ip, list);
    return false;
  }
  list.push(now);
  hits.set(ip, list);
  return true;
}

const DATA_DIR = path.join(process.cwd(), ".data");

/** Server-side SVG for a tag's public URL (manage console only). */
export async function renderTagSvg(url: string): Promise<string> {
  const QRCode = (await import("qrcode")).default;
  return QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M" });
}

export function uploadsDir(): string {
  return DATA_DIR;
}
