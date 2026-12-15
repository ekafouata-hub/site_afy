import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-session";
import {
  deletePublisher,
  invitePublisher,
  listPublishers,
  regenerateInviteToken,
  togglePublisherActive,
} from "@/lib/cms/users-store";
import { sendPublisherInvitationEmail } from "@/lib/email/mailer";

const createPublisherSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom du membre est requis (au moins 2 caractères).")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide.")
    .max(160),
  password: z.string().min(8).max(128).optional(),
});

const patchPublisherSchema = z.object({
  id: z.string().min(1),
  active: z.boolean().optional(),
  resendInvite: z.boolean().optional(),
});

function buildOrigin(request: Request): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (envUrl && !envUrl.includes("localhost")) {
    return envUrl;
  }
  const host = request.headers.get("host");
  const proto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
    (host?.startsWith("localhost") || host?.startsWith("127.0.0.1")
      ? "http"
      : "http");
  if (host) return `${proto}://${host}`;
  return envUrl || "http://localhost:3000";
}

async function requireSuperAdmin() {
  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json(
        { ok: false, message: "Authentification requise." },
        { status: 401 }
      ),
    };
  }
  if (session.role !== "super_admin") {
    return {
      error: NextResponse.json(
        { ok: false, message: "Accès réservé au Super Administrateur." },
        { status: 403 }
      ),
    };
  }
  return { session };
}

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;
  const publishers = await listPublishers();
  return NextResponse.json({ ok: true, publishers });
}

export async function POST(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = createPublisherSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message || "Données invalides.",
      },
      { status: 422 }
    );
  }

  try {
    const { publisher, rawToken } = await invitePublisher(parsed.data);

    if (publisher.passwordSetupDone) {
      return NextResponse.json(
        {
          ok: true,
          publisher,
          emailSent: false,
          emailNote: "Compte créé avec mot de passe initial.",
        },
        { status: 201 }
      );
    }

    const origin = buildOrigin(request);
    const setupUrl = `${origin}/admin/definir-mot-de-passe?token=${encodeURIComponent(
      rawToken
    )}`;

    const mailResult = await sendPublisherInvitationEmail({
      toEmail: publisher.email,
      toName: publisher.name,
      setupUrl,
    });

    return NextResponse.json(
      {
        ok: true,
        publisher,
        setupUrl,
        emailSent: mailResult.sent,
        emailNote: mailResult.sent
          ? `Invitation envoyée par email à ${publisher.email}.`
          : mailResult.reason,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        message:
          err instanceof Error
            ? err.message
            : "Impossible de créer ce compte.",
      },
      { status: 409 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = patchPublisherSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Paramètres invalides." },
      { status: 422 }
    );
  }

  if (parsed.data.resendInvite) {
    const regen = await regenerateInviteToken(parsed.data.id);
    if (!regen) {
      return NextResponse.json(
        { ok: false, message: "Compte introuvable." },
        { status: 404 }
      );
    }
    const origin = buildOrigin(request);
    const setupUrl = `${origin}/admin/definir-mot-de-passe?token=${encodeURIComponent(
      regen.rawToken
    )}`;
    const mailResult = await sendPublisherInvitationEmail({
      toEmail: regen.publisher.email,
      toName: regen.publisher.name,
      setupUrl,
    });
    return NextResponse.json({
      ok: true,
      publisher: regen.publisher,
      setupUrl,
      emailSent: mailResult.sent,
      emailNote: mailResult.sent
        ? `Nouvelle invitation envoyée à ${regen.publisher.email}.`
        : mailResult.reason,
    });
  }

  if (typeof parsed.data.active === "boolean") {
    const updated = await togglePublisherActive(
      parsed.data.id,
      parsed.data.active
    );
    if (!updated) {
      return NextResponse.json(
        { ok: false, message: "Compte introuvable." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, publisher: updated });
  }

  return NextResponse.json(
    { ok: false, message: "Aucune action demandée." },
    { status: 400 }
  );
}

export async function DELETE(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { ok: false, message: "Identifiant requis." },
      { status: 400 }
    );
  }

  const removed = await deletePublisher(id);
  if (!removed) {
    return NextResponse.json(
      { ok: false, message: "Compte introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true });
}
