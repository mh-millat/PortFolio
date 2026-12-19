import { connection } from "next/server";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { compare } from "bcryptjs";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "portfolio_admin_session";

const BCRYPT_HASH_PATTERN = /^\$2[aby]\$(?:0[4-9]|[12]\d|3[01])\$[./A-Za-z0-9]{53}$/;

function secret() {
  return process.env.AUTH_SECRET || "development-only-change-this-secret";
}

function getPasswordHash() {
  const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64?.trim();
  if (hashB64) {
    const hash = Buffer.from(hashB64, "base64").toString("utf8").trim();
    if (!BCRYPT_HASH_PATTERN.test(hash)) {
      throw new Error("ADMIN_PASSWORD_HASH_B64 must decode to a valid bcrypt hash.");
    }
    return hash;
  }

  const hash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (hash && !BCRYPT_HASH_PATTERN.test(hash)) {
    throw new Error("ADMIN_PASSWORD_HASH is invalid; escape '$' in .env or configure ADMIN_PASSWORD_HASH_B64.");
  }
  return hash;
}

export function createSessionValue(email: string) {
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ email, expires })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifySessionValue(value?: string) {
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { email: string; expires: number };
    if (session.expires < Date.now()) return null;
    if (session.email !== (process.env.ADMIN_EMAIL || "millatsarkerhimel@example.com")) return null;
    return session;
  } catch {
    return null;
  }
}

export async function verifyPassword(password: string) {
  const hash = getPasswordHash();
  if (hash) return compare(password, hash);

  const plain = process.env.ADMIN_PASSWORD?.trim();
  if (!plain) return false;
  const passwordBuffer = Buffer.from(password);
  const plainBuffer = Buffer.from(plain);
  if (passwordBuffer.length !== plainBuffer.length) return false;
  return crypto.timingSafeEqual(passwordBuffer, plainBuffer);
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  await connection();
  return verifySessionValue(token);
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export function requireApiAdmin(value?: string) {
  return Boolean(verifySessionValue(value));
}
