import { NextResponse } from "next/server";
import { resendOtp, resendCooldownMs } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { challengeId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "Invalid request body." } }, { status: 400 });
  }
  if (!body.challengeId) {
    return NextResponse.json(
      { error: { code: "MISSING_FIELDS", message: "Missing verification request." } },
      { status: 400 }
    );
  }

  const result = await resendOtp(body.challengeId);
  if ("error" in result) {
    const status = result.code === "limit" ? 429 : 404;
    const code = result.code === "limit" ? "RESEND_LIMIT" : "CHALLENGE_INVALID";
    return NextResponse.json(
      { error: { code, message: result.error } },
      { status }
    );
  }

  return NextResponse.json({
    challengeId: result.challengeId,
    cooldownSeconds: Math.round(resendCooldownMs() / 1000),
    ...(result.devCode ? { devCode: result.devCode } : {}),
  });
}
