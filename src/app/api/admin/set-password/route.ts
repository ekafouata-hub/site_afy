import { NextResponse } from "next/server";
import { z } from "zod";
import { completePublisherPasswordSetup } from "@/lib/cms/users-store";
import { checkRateLimit } from "@/lib/security/rate-limit";

const setPasswordSchema = z
  .object({
    token: z.string().trim().min(16, "Jeton d'invitation invalide."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
      .max(128),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les deux mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(`set-password:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop de tentatives. Réessayez dans ${rate.retryAfterSeconds} secondes.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const parsed = setPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message || "Données invalides.",
      },
      { status: 422 }
    );
  }

  const completed = await completePublisherPasswordSetup(
    parsed.data.token,
    parsed.data.password
  );

  if (!completed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Ce lien d'invitation est invalide ou expiré. Demandez au Super Administrateur de renvoyer une invitation.",
      },
      { status: 410 }
    );
  }

  return NextResponse.json({
    ok: true,
    email: completed.email,
    name: completed.name,
  });
}
