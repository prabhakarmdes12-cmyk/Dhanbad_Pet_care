import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { maskedContact, verifyOtp } from "@/lib/auth";
import { setSessionCookie } from "@/lib/session";

export const dynamic = "force-dynamic";

function bad(code: string, message: string, status = 400) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function POST(request: Request) {
  let body: { challengeId?: string; code?: string };
  try {
    body = await request.json();
  } catch {
    return bad("INVALID_JSON", "Invalid request body.");
  }
  if (!body.challengeId || !body.code) {
    return bad("MISSING_FIELDS", "Enter the 6-digit code.");
  }

  const result = await verifyOtp(body.challengeId, body.code);
  if (!result.ok) {
    return bad(result.code.toUpperCase(), result.message);
  }

  const user = await db.users.findById(result.challenge.userId);
  if (!user) return bad("USER_NOT_FOUND", "Account not found. Register again.", 404);

  // Correct OTP: Pending/Unverified → Active; contact → Verified (WF02).
  const updated =
    user.status === "pending" || !user.contactVerified
      ? await db.users.update(user.id, { status: "active", contactVerified: true })
      : user;

  await setSessionCookie(user.id);

  return NextResponse.json({
    ok: true,
    user: {
      id: updated?.id ?? user.id,
      name: updated?.name ?? user.name,
      status: updated?.status ?? user.status,
      contactVerified: updated?.contactVerified ?? user.contactVerified,
      maskedContact: maskedContact(user),
    },
  });
}
