import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getNotifications } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/** GET /api/notifications — in-app notification centre (WF21 lite, derived). */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ signedIn: false, notifications: [] });
  const notifications = await getNotifications(user.id);
  return NextResponse.json({ signedIn: true, notifications });
}
