import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { validatePet } from "@/lib/pets";

export const dynamic = "force-dynamic";

const UPLOAD_DIR = path.join(process.cwd(), ".data", "uploads");

function jsonError(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

/** Load pet and enforce owner scope; nulls mean 401 / 404 respectively. */
async function loadOwned(id: string) {
  const user = await getSessionUser();
  if (!user) return { user: null, pet: null };
  const pet = await db.pets.find(id);
  if (!pet || pet.ownerId !== user.id) return { user, pet: null };
  return { user, pet };
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { user, pet } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to view this pet.", 401);
  if (!pet) return jsonError("NOT_FOUND", "Pet not found.", 404);
  return NextResponse.json({ pet });
}

/** PATCH /api/pets/[id] — update editable fields (JSON). */
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const { user, pet } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to edit this pet.", 401);
  if (!pet) return jsonError("NOT_FOUND", "Pet not found.", 404);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "Invalid request body.", 400);
  }

  const check = validatePet({
    name: (body.name as string) ?? pet.name,
    type: (body.type as string) ?? pet.type,
    breed: body.breed !== undefined ? (body.breed as string) : (pet.breed ?? ""),
    dateOfBirth:
      body.dateOfBirth !== undefined ? (body.dateOfBirth as string) : (pet.dateOfBirth ?? ""),
    gender: (body.gender as string) ?? pet.gender,
  });
  if (!check.ok) return jsonError("INVALID_PET", check.message, 400);

  const updated = await db.pets.update(pet.id, check.value);
  return NextResponse.json({ pet: updated });
}

/** DELETE /api/pets/[id] — remove pet and its photo file. */
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const { user, pet } = await loadOwned(params.id);
  if (!user) return jsonError("UNAUTHORIZED", "Sign in to delete this pet.", 401);
  if (!pet) return jsonError("NOT_FOUND", "Pet not found.", 404);

  await db.pets.drop(pet.id);
  if (pet.photoFile) {
    await fs.unlink(path.join(UPLOAD_DIR, pet.photoFile)).catch(() => undefined);
  }
  return NextResponse.json({ ok: true });
}
