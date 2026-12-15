import crypto from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "afy_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 heures

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "afy-dev-only-session-secret-configure-in-env"
  );
}

export function getConfiguredAdminCode(): string | null {
  const code = process.env.ADMIN_ACCESS_CODE;
  if (code && code.trim().length > 0) {
    return code.trim();
  }
  if (process.env.NODE_ENV !== "production") {
    return "AFY-Admin-ChangeMe-2026";
  }
  return null;
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
}

export function createAdminSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin:${exp}`;
  const sig = signPayload(payload);
  return `${payload}:${sig}`;
}

export function verifyAdminSessionToken(token?: string): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }
  const expected = signPayload(`${role}:${expStr}`);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export const ADMIN_COOKIE_NAME = SESSION_COOKIE_NAME;
export const ADMIN_COOKIE_MAX_AGE = SESSION_TTL_SECONDS;

