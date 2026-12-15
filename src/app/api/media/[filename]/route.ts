import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const SAFE_FILENAME = /^[a-z0-9-]+\.(jpg|jpeg|png|webp)$/i;
const UPLOAD_DIR = path.join(process.cwd(), ".afy-data", "uploads");

const MIME_MAP: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_FILENAME.test(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const fullPath = path.join(UPLOAD_DIR, filename);
  try {
    const data = await fs.readFile(fullPath);
    const ext = filename.split(".").pop()?.toLowerCase() || "jpg";
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": MIME_MAP[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
