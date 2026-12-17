import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db, type UserRecord } from "@/lib/db";
import {
  EMAIL_RE,
  hashPassword,
  issueOtp,
  maskEmail,
  maskPhone,
  normalizePhone,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

function bad(code: string, message: string, status = 400) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function POST(request: Request) {
  let body: {
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
    consent?: { terms?: boolean; privacy?: boolean };
  };
  try {
    body = await request.json();
  } catch {
    return bad("INVALID_JSON", "Invalid request body.");
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const rawPhone = body.phone?.trim() ?? "";
  const password = body.password ?? "";
  const consent = body.consent ?? {};

  if (name.length < 2) return bad("INVALID_NAME", "Enter your name (at least 2 characters).");

  const phone = rawPhone ? normalizePhone(rawPhone) : null;
  if (rawPhone && !phone) {
    return bad("INVALID_PHONE", "Enter a valid Indian mobile number (10 digits, starting 6-9).");
  }
  if (!phone && !email) {
    return bad("CONTACT_REQUIRED", "A mobile number is required. Email is optional.");
  }
  if (email && !EMAIL_RE.test(email)) return bad("INVALID_EMAIL", "Enter a valid email address.");

  if (password.length < 8) {
    return bad("WEAK_PASSWORD", "Password must be at least 8 characters.");
  }
  if (!consent.terms || !consent.privacy) {
    return bad("CONSENT_REQUIRED", "Please accept the terms and privacy notice to continue.");
  }

  // Existing-account check (one account per role/portal — SOT WF02).
  const existing = phone ? await db.users.findByPhone(phone) : await db.users.findByEmail(email);
  if (existing) {
    return NextResponse.json(
      {
        error: {
          code: "ACCOUNT_EXISTS",
          message: "An account already exists for this contact. Sign in instead.",
        },
      },
      { status: 409 }
    );
  }

  const user: UserRecord = {
    id: `usr_${randomBytes(10).toString("hex")}`,
    name,
    email: email || null,
    phone,
    passwordHash: hashPassword(password),
    consent: {
      terms: true,
      privacy: true,
      acceptedAt: new Date().toISOString(),
    },
    status: "pending", // Pending / Unverified until OTP succeeds (WF02)
    contactVerified: false,
    createdAt: new Date().toISOString(),
  };
  await db.users.create(user);

  const otp = await issueOtp(user.id, "register");

  return NextResponse.json({
    challengeId: otp.challengeId,
    purpose: "register",
    maskedContact: phone ? maskPhone(phone) : maskEmail(email),
    ...(otp.devCode ? { devCode: otp.devCode } : {}),
  });
}
