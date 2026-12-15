import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getConfiguredAdminCode,
  getConfiguredSuperAdminCredentials,
  verifyPassword,
} from "@/lib/auth/admin-session";
import { findUserByEmail } from "@/lib/cms/users-store";
import { checkRateLimit } from "@/lib/security/rate-limit";

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) {
    return proto.split(",")[0].trim().toLowerCase() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

function setSessionCookie(
  response: NextResponse,
  token: string,
  request: Request
) {
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop de tentatives. Réessayez dans ${rate.retryAfterSeconds} secondes.`,
      },
      { status: 429 }
    );
  }

  let body: { code?: string; email?: string; password?: string };
  try {
    body = (await request.json()) as {
      code?: string;
      email?: string;
      password?: string;
    };
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  // Connexion par Email + Mot de passe (Chargé de publications ou Super Admin)
  if (body.email && body.password) {
    const email = body.email.trim().toLowerCase();
    const password = body.password;

    const superEnv = getConfiguredSuperAdminCredentials();
    if (superEnv && superEnv.email === email) {
      const a = Buffer.from(password);
      const b = Buffer.from(superEnv.password);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const token = createAdminSessionToken({
          id: "super-admin",
          email,
          name: "Super Administrateur AFY",
          role: "super_admin",
        });
        const response = NextResponse.json({ ok: true, role: "super_admin" });
        setSessionCookie(response, token, request);
        return response;
      }
      return NextResponse.json(
        { ok: false, message: "Identifiants invalides." },
        { status: 401 }
      );
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { ok: false, message: "Adresse email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    if (!user.passwordSetupDone || !user.passwordHash) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Votre mot de passe n'a pas encore été défini. Utilisez le lien reçu par email pour activer votre accès.",
        },
        { status: 403 }
      );
    }

    if (!verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { ok: false, message: "Adresse email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    if (!user.active) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Ce compte a été suspendu par le Super Administrateur.",
        },
        { status: 403 }
      );
    }

    const userRole = user.role === "super_admin" ? "super_admin" : "publisher";
    const token = createAdminSessionToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: userRole,
    });
    const response = NextResponse.json({ ok: true, role: userRole });
    setSessionCookie(response, token, request);
    return response;
  }

  // Connexion Super Admin par Code d'accès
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

  const submitted = (body.code || "").trim();
  const a = Buffer.from(submitted);
  const b = Buffer.from(configuredCode);
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!match) {
    return NextResponse.json(
      { ok: false, message: "Code d'accès Super Administrateur invalide." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken({
    id: "super-admin",
    email: "actionforyouthrights@gmail.com",
    name: "Super Administrateur AFY",
    role: "super_admin",
  });
  const response = NextResponse.json({ ok: true, role: "super_admin" });
  setSessionCookie(response, token, request);
  return response;
}
