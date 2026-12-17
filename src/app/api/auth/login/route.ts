import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { issueOtp, maskedContact, normalizePhone, verifyPassword } from "@/lib/auth";

export const dynamic = "force-dynamic";

function bad(code: string, message: string, status = 400) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function POST(request: Request) {
  let body: { identifier?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return bad("INVALID_JSON", "Invalid request body.");
  }

  const identifier = body.identifier?.trim() ?? "";
  const password = body.password ?? "";
  if (!identifier || !password) {
    return bad("MISSING_FIELDS", "Enter your mobile number or email and password.");
  }

  // Accept email, +91-prefixed phone, or bare 10-digit mobile.
  const normalizedPhone = normalizePhone(identifier);
  const user =
    (await db.users.findByIdentifier(identifier)) ??
    (normalizedPhone ? await db.users.findByPhone(normalizedPhone) : null);
  // Same message for unknown user and wrong password (no account enumeration).
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return bad("INVALID_CREDENTIALS", "Incorrect contact or password. Try again.", 401);
  }

  const otp = await issueOtp(user.id, "login");

  return NextResponse.json({
    challengeId: otp.challengeId,
    purpose: "login",
    maskedContact: maskedContact(user),
    ...(otp.devCode ? { devCode: otp.devCode } : {}),
  });
}
