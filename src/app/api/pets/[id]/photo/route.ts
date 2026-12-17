import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { ALLOWED_IMAGE_TYPES } from "@/lib/pets";

export const dynamic = "force-dynamic";

const UPLOAD_DIR = path.join(process.cwd(), ".data", "uploads");

/** GET /api/pets/[id]/photo — owner-scoped photo serving. */
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Sign in." } }, { status: 401 });

  const pet = await db.pets.find(params.id);
  if (!pet || pet.ownerId !== user.id) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Pet not found." } }, { status: 404 });
  }
  if (!pet.photoFile) {
    return NextResponse.json({ error: { code: "NO_PHOTO", message: "No photo on file." } }, { status: 404 });
  }

  try {
    const buf = await fs.readFile(path.join(UPLOAD_DIR, pet.photoFile));
    const ext = pet.photoFile.split(".").pop()?.toLowerCase();
    const contentType =
      Object.entries(ALLOWED_IMAGE_TYPES).find(([, e]) => e === ext)?.[0] ?? "image/jpeg";
    return new NextResponse(buf, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: { code: "NO_PHOTO", message: "Photo file missing." } }, { status: 404 });
  }
}
