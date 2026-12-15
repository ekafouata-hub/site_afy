import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-session";
import {
  createNewsPublication,
  deleteNewsPublication,
  findDynamicNewsById,
  isWithinPublisherEditWindow,
  listDynamicNews,
  updateNewsPublication,
  updateNewsPublicationStatus,
} from "@/lib/cms/news-store";

const publicationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Le titre doit contenir au moins 4 caractères.")
    .max(180),
  category: z.enum([
    "Actualité institutionnelle",
    "Activité de terrain",
    "Campagne",
    "Événement",
    "Publication",
    "Annonce",
  ]),
  excerpt: z.string().trim().max(360).optional(),
  content: z
    .string()
    .trim()
    .min(
      20,
      "Le contenu de la publication doit contenir au moins 20 caractères."
    )
    .max(20000),
  coverImagePath: z.string().trim().max(400).optional(),
  coverImageAlt: z.string().trim().max(240).optional(),
  status: z.enum(["published", "draft"]).default("published"),
});

const updatePublicationSchema = publicationSchema.extend({
  id: z.string().min(1),
});

const patchPublicationSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["published", "draft"]),
});

function refreshPublicPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/actualites");
  if (slug) {
    revalidatePath(`/actualites/${slug}`);
  }
}

const LOCKED_AFTER_72H_MESSAGE =
  "Délai de 72 heures dépassé : seul le Super Administrateur peut désormais modifier ou supprimer cette publication.";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }
  const publications = await listDynamicNews({ includeDrafts: true });
  return NextResponse.json({
    ok: true,
    publications,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = publicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message || "Champs invalides.",
      },
      { status: 422 }
    );
  }

  const publication = await createNewsPublication({
    ...parsed.data,
    author: session.name,
    authorId: session.id,
  });

  refreshPublicPages(publication.slug);

  return NextResponse.json({ ok: true, publication }, { status: 201 });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = updatePublicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message || "Champs invalides.",
      },
      { status: 422 }
    );
  }

  const existing = await findDynamicNewsById(parsed.data.id);
  if (!existing) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  if (
    session.role !== "super_admin" &&
    !isWithinPublisherEditWindow(existing)
  ) {
    return NextResponse.json(
      { ok: false, message: LOCKED_AFTER_72H_MESSAGE },
      { status: 403 }
    );
  }

  const updated = await updateNewsPublication(parsed.data.id, parsed.data);
  if (!updated) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  refreshPublicPages(updated.slug);
  return NextResponse.json({ ok: true, publication: updated });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = patchPublicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Données invalides." },
      { status: 422 }
    );
  }

  const existing = await findDynamicNewsById(parsed.data.id);
  if (!existing) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  if (
    session.role !== "super_admin" &&
    !isWithinPublisherEditWindow(existing)
  ) {
    return NextResponse.json(
      { ok: false, message: LOCKED_AFTER_72H_MESSAGE },
      { status: 403 }
    );
  }

  const updated = await updateNewsPublicationStatus(
    parsed.data.id,
    parsed.data.status
  );
  if (!updated) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  refreshPublicPages(updated.slug);
  return NextResponse.json({ ok: true, publication: updated });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { ok: false, message: "Identifiant requis." },
      { status: 400 }
    );
  }

  const existing = await findDynamicNewsById(id);
  if (!existing) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  if (
    session.role !== "super_admin" &&
    !isWithinPublisherEditWindow(existing)
  ) {
    return NextResponse.json(
      { ok: false, message: LOCKED_AFTER_72H_MESSAGE },
      { status: 403 }
    );
  }

  const deleted = await deleteNewsPublication(id);
  if (!deleted) {
    return NextResponse.json(
      { ok: false, message: "Publication introuvable." },
      { status: 404 }
    );
  }

  refreshPublicPages(existing.slug);
  return NextResponse.json({ ok: true });
}
