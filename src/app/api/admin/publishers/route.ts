import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-session";
import {
  createPublisher,
  deletePublisher,
  listPublishers,
  resetPublisherPassword,
  togglePublisherActive,
} from "@/lib/cms/users-store";

const createPublisherSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom du rédacteur est requis (au moins 2 caractères).")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide.")
    .max(160),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
    .max(128),
});

const patchPublisherSchema = z.object({
  id: z.string().min(1),
  active: z.boolean().optional(),
  newPassword: z.string().min(8).max(128).optional(),
});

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
        {
          ok: false,
          message: "Accès réservé au Super Administrateur.",
        },
        { status: 403 }
      ),
    };
  }
  return { session };
}

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;
  return NextResponse.json({ ok: true, publishers: listPublishers() });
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
    const publisher = await createPublisher(parsed.data);
    return NextResponse.json({ ok: true, publisher }, { status: 201 });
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
      {
        ok: false,
        message: parsed.error.issues[0]?.message || "Paramètres invalides.",
      },
      { status: 422 }
    );
  }

  let updated = null;
  if (typeof parsed.data.active === "boolean") {
    updated = await togglePublisherActive(parsed.data.id, parsed.data.active);
  }
  if (parsed.data.newPassword) {
    updated = await resetPublisherPassword(
      parsed.data.id,
      parsed.data.newPassword
    );
  }

  if (!updated) {
    return NextResponse.json(
      { ok: false, message: "Compte rédacteur introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, publisher: updated });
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
