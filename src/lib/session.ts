import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { db } from "./db";
import type { UserRecord } from "./db";

const COOKIE_NAME = "dpc_session";
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days
const DATA_DIR = path.join(process.cwd(), ".data");
const SECRET_FILE = path.join(DATA_DIR, "session-secret");

let cachedSecret: string | null = null;

async function getSecret(): Promise<string> {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (cachedSecret) return cachedSecret;
  try {
    cachedSecret = await fs.readFile(SECRET_FILE, "utf8");
  } catch {
    cachedSecret = randomBytes(32).toString("hex");
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(SECRET_FILE, cachedSecret, { mode: 0o600 });
  }
  return cachedSecret;
}

function b64url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

async function sign(payloadB64: string): Promise<string> {
  const secret = await getSecret();
  return createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export async function createSessionToken(userId: string): Promise<string> {
  const payload = b64url(
    JSON.stringify({ sub: userId, exp: Date.now() + SESSION_TTL_SECONDS * 1000 })
  );
  return `${payload}.${await sign(payload)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = await sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      sub?: string;
      exp?: number;
    };
    if (!data.sub || !data.exp || data.exp < Date.now()) return null;
    return data.sub;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string): Promise<void> {
  const token = await createSessionToken(userId);
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearSessionCookie(): void {
  cookies().delete(COOKIE_NAME);
}

export async function getSessionUserId(): Promise<string | null> {
  return verifySessionToken(cookies().get(COOKIE_NAME)?.value);
}

export async function getSessionUser(): Promise<UserRecord | null> {
  const userId = await getSessionUserId();
  if (!userId) return null;
  return db.users.findById(userId);
}
