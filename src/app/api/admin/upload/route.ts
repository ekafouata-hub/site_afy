import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/admin-session";
import { getSupabaseAdmin } from "@/lib/supabase/server";

const MAX_BYTES = 5 * 1024 * 1024; // 5 Mo
const UPLOAD_DIR = path.join(process.cwd(), ".afy-data", "uploads");

const MIME_BY_EXT: Record<"jpg" | "png" | "webp", string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

function detectImageExtension(buf: Buffer): "jpg" | "png" | "webp" | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "png";
  }
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Authentification requise." },
      { status: 401 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format multipart/form-data attendu." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, message: "Aucun fichier image fourni." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        message: "L'image doit faire entre 1 octet et 5 Mo maximum.",
      },
      { status: 422 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const ext = detectImageExtension(buffer);
  if (!ext) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Format d'image non supporté. Utilisez uniquement JPG, PNG ou WebP.",
      },
      { status: 422 }
    );
  }

  const filename = `news-${Date.now()}-${crypto.randomBytes(5).toString("hex")}.${ext}`;
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const objectPath = `publications/${filename}`;
    const { error } = await supabase.storage
      .from("afy-media")
      .upload(objectPath, buffer, {
        contentType: MIME_BY_EXT[ext],
        upsert: false,
      });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: `Erreur Supabase Storage : ${error.message}`,
        },
        { status: 500 }
      );
    }

    const { data: pubData } = supabase.storage
      .from("afy-media")
      .getPublicUrl(objectPath);

    return NextResponse.json({
      ok: true,
      url: pubData.publicUrl,
      filename,
    });
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

  return NextResponse.json({
    ok: true,
    url: `/api/media/${filename}`,
    filename,
  });
}
