import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getConfiguredAdminCode,
} from "@/lib/auth/admin-session";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop de tentatives. Réessayez dans ${rate.retryAfterSeconds} secondes.`,
      },
      { status: 429 }
    );
  }

  const configuredCode = getConfiguredAdminCode();
  if (!configuredCode) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "ADMIN_ACCESS_CODE n'est pas configuré dans les variables d'environnement serveur.",
      },
      { status: 503 }
    );
  }

  let body: { code?: string };
  try {
    body = (await request.json()) as { code?: string };
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const submitted = (body.code || "").trim();
  const a = Buffer.from(submitted);
  const b = Buffer.from(configuredCode);
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!match) {
    return NextResponse.json(
      { ok: false, message: "Code d'accès administrateur invalide." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });

  return response;
}

