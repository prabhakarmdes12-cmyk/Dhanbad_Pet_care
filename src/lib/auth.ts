import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { db } from "./db";
import type { OtpRecord, UserRecord } from "./db";

const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const OTP_MAX_ATTEMPTS = 5;
const OTP_MAX_RESENDS = 3;
const RESEND_COOLDOWN_MS = 30 * 1000;

const DEV_MODE = process.env.APP_ENV !== "production";

/* ---------- passwords ---------- */

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

/* ---------- OTP ---------- */

function otpSecret(): string {
  return process.env.SESSION_SECRET || "dhanbad-petcare-dev-otp-secret";
}

export function hashOtp(code: string): string {
  return createHmac("sha256", otpSecret()).update(code).digest("hex");
}

function randomOtpCode(): string {
  // 6 digits, zero-padded
  return String(Math.floor(Math.random() * 1_000_000)).padStart(OTP_LENGTH, "0");
}

export type OtpIssueResult = {
  challengeId: string;
  /** Only present outside production — preview/dev convenience. */
  devCode?: string;
};

export async function issueOtp(
  userId: string,
  purpose: OtpRecord["purpose"]
): Promise<OtpIssueResult> {
  const code = randomOtpCode();
  const record: OtpRecord = {
    id: `otp_${randomBytes(12).toString("hex")}`,
    userId,
    purpose,
    codeHash: hashOtp(code),
    expiresAt: new Date(Date.now() + OTP_TTL_MS).toISOString(),
    attempts: 0,
    issued: 1,
  };
  await db.otps.replaceForUser(userId, purpose, record);
  return { challengeId: record.id, ...(DEV_MODE ? { devCode: code } : {}) };
}

export type OtpVerifyResult =
  | { ok: true; challenge: OtpRecord }
  | { ok: false; code: "not_found" | "expired" | "locked" | "incorrect"; message: string };

export async function verifyOtp(challengeId: string, code: string): Promise<OtpVerifyResult> {
  const clean = code.replace(/\D/g, "");
  if (clean.length !== OTP_LENGTH) {
    return { ok: false, code: "incorrect", message: `Enter the ${OTP_LENGTH}-digit code.` };
  }
  const challenge = await db.otps.find(challengeId);
  if (!challenge) {
    return { ok: false, code: "not_found", message: "This verification request is no longer valid. Request a new code." };
  }
  if (new Date(challenge.expiresAt).getTime() < Date.now()) {
    await db.otps.drop(challengeId);
    return { ok: false, code: "expired", message: "This code has expired. Request a new one." };
  }
  if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
    await db.otps.drop(challengeId);
    return { ok: false, code: "locked", message: "Too many attempts. Request a new code." };
  }

  const a = Buffer.from(hashOtp(clean));
  const b = Buffer.from(challenge.codeHash);
  const match = a.length === b.length && timingSafeEqual(a, b);

  if (!match) {
    challenge.attempts += 1;
    if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
      await db.otps.drop(challengeId);
      return { ok: false, code: "locked", message: "Too many attempts. Request a new code." };
    }
    await db.otps.save(challenge);
    const left = OTP_MAX_ATTEMPTS - challenge.attempts;
    return {
      ok: false,
      code: "incorrect",
      message: `Incorrect code. ${left} attempt${left === 1 ? "" : "s"} left.`,
    };
  }

  await db.otps.drop(challengeId);
  return { ok: true, challenge };
}

export type OtpResendResult =
  | OtpIssueResult
  | { error: string; code: "not_found" | "limit" };

export async function resendOtp(challengeId: string): Promise<OtpResendResult> {
  const challenge = await db.otps.find(challengeId);
  if (!challenge) {
    return { error: "This verification request is no longer valid. Start again.", code: "not_found" };
  }
  if (challenge.issued >= OTP_MAX_RESENDS) {
    return {
      error: `Resend limit reached (${OTP_MAX_RESENDS}). Start again from sign-in.`,
      code: "limit",
    };
  }
  const code = randomOtpCode();
  challenge.codeHash = hashOtp(code);
  challenge.expiresAt = new Date(Date.now() + OTP_TTL_MS).toISOString();
  challenge.attempts = 0;
  challenge.issued += 1;
  await db.otps.save(challenge);
  return { challengeId, ...(DEV_MODE ? { devCode: code } : {}) };
}

export function resendCooldownMs(): number {
  return RESEND_COOLDOWN_MS;
}

/* ---------- validation helpers ---------- */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(\+91)?([6-9]\d{9})$/);
  return m ? `+91${m[2]}` : null;
}

export function maskPhone(phone: string | null): string {
  if (!phone) return "";
  return `${phone.slice(0, 5)}•••••${phone.slice(-2)}`;
}

export function maskEmail(email: string | null): string {
  if (!email) return "";
  const [local, domain] = email.split("@");
  const head = local.slice(0, Math.min(2, local.length));
  return `${head}•••@${domain}`;
}

export function maskedContact(user: Pick<UserRecord, "phone" | "email">): string {
  const parts: string[] = [];
  if (user.phone) parts.push(maskPhone(user.phone));
  if (user.email) parts.push(maskEmail(user.email));
  return parts.join(" · ") || "your contact";
}
