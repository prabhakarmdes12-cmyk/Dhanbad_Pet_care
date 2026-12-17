import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { maskedContact } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      status: user.status,
      contactVerified: user.contactVerified,
      createdAt: user.createdAt,
      maskedContact: maskedContact(user),
    },
  });
}
