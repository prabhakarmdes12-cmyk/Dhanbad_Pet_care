import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { db, type PetRecord } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { ALLOWED_IMAGE_TYPES, MAX_PHOTO_BYTES, validatePet } from "@/lib/pets";

export const dynamic = "force-dynamic";

const UPLOAD_DIR = path.join(process.cwd(), ".data", "uploads");

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

async function savePhoto(file: File, petId: string): Promise<string> {
  const ext = ALLOWED_IMAGE_TYPES[file.type];
  if (!ext) throw Object.assign(new Error("Photo must be a JPG, PNG, or WebP image."), { status: 400 });
  if (file.size > MAX_PHOTO_BYTES) {
    throw Object.assign(new Error("Photo must be 5 MB or smaller."), { status: 400 });
  }
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const filename = `${petId}-${randomBytes(4).toString("hex")}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buf);
  return filename;
}

/** GET /api/pets — owner-scoped list. */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view pets.", 401);
  const pets = await db.pets.listByOwner(user.id);
  return NextResponse.json({ pets });
}

/**
 * POST /api/pets — create pet (multipart/form-data, photo optional).
 * WF03 pet onboarding.
 */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to add a pet.", 401);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError("INVALID_FORM", "Invalid form data.", 400);
  }

  const check = validatePet({
    name: String(form.get("name") ?? ""),
    type: String(form.get("type") ?? ""),
    breed: String(form.get("breed") ?? ""),
    dateOfBirth: String(form.get("dateOfBirth") ?? ""),
    gender: String(form.get("gender") ?? ""),
  });
  if (!check.ok) return jsonError("INVALID_PET", check.message, 400);

  const petId = `pet_${randomBytes(10).toString("hex")}`;
  const photo = form.get("photo");
  let photoFile: string | null = null;
  if (photo instanceof File && photo.size > 0) {
    try {
      photoFile = await savePhoto(photo, petId);
    } catch (err) {
      return jsonError("INVALID_PHOTO", (err as Error).message, (err as { status?: number }).status ?? 400);
    }
  }

  const now = new Date().toISOString();
  const pet: PetRecord = {
    id: petId,
    ownerId: user.id,
    ...check.value,
    photoFile,
    createdAt: now,
    updatedAt: now,
  };
  await db.pets.create(pet);

  // Unknown species → auto "new species requested" lead for admin review (ADR 0006).
  if (!["dog", "cat"].includes(pet.type)) {
    await db.leads.create({
      id: `lead_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
      kind: "species_request",
      detail: pet.type,
      locality: "not provided",
      name: user.name,
      contact: user.phone ?? user.email ?? "unknown",
      message: `Auto-recorded from add-pet: new species "${pet.type}" (admin review).`,
      source: "/account/pets/new",
      status: "new",
      createdAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ pet }, { status: 201 });
}
