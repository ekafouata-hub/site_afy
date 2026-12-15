import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { checkRateLimit, isSuspiciousSubmission } from "@/lib/security/rate-limit";
import { getSupabaseAdmin } from "@/lib/supabase/server";

interface SubmissionOptions<T extends { honeypot?: string; startedAt?: number }> {
  request: Request;
  kind: "contact" | "partners" | "volunteers";
  schema: ZodType<T>;
  successLabel: string;
}

export async function handleFormSubmission<
  T extends { honeypot?: string; startedAt?: number },
>({ request, kind, schema, successLabel }: SubmissionOptions<T>) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "local";

  const rate = checkRateLimit(`${kind}:${ip}`, 6, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop de requêtes envoyées. Veuillez patienter ${rate.retryAfterSeconds} secondes avant de réessayer.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format de requête invalide." },
      { status: 400 }
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Certains champs sont invalides ou incomplets.",
        errors,
      },
      { status: 422 }
    );
  }

  if (isSuspiciousSubmission(parsed.data.honeypot, parsed.data.startedAt)) {
    return NextResponse.json(
      { ok: false, message: "Soumission rejetée par le contrôle anti-spam." },
      { status: 400 }
    );
  }

  const referenceId = `AFY-${kind.slice(0, 3).toUpperCase()}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  const { honeypot: _h, startedAt: _s, ...sanitizedData } = parsed.data;
  void _h;
  void _s;

  const record = {
    referenceId,
    kind,
    receivedAt: new Date().toISOString(),
    data: sanitizedData,
  };

  let webhookDelivered = false;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      webhookDelivered = res.ok;
    } catch {
      webhookDelivered = false;
    }
  }

  let storedInSupabase = false;
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { error } = await supabase.from("afy_submissions").insert({
        reference_id: referenceId,
        kind,
        payload: sanitizedData,
      });
      storedInSupabase = !error;
    } catch {
      storedInSupabase = false;
    }
  }

  let storedLocally = false;
  if (!storedInSupabase) {
    try {
      const dir = path.join(process.cwd(), ".afy-submissions");
      await fs.mkdir(dir, { recursive: true });
      await fs.appendFile(
        path.join(dir, `${kind}.jsonl`),
        JSON.stringify(record) + "\n",
        "utf8"
      );
      storedLocally = true;
    } catch {
      storedLocally = false;
    }
  }

  if (!webhookDelivered && !storedInSupabase && !storedLocally) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Aucun canal de réception serveur n'est configuré sur cet environnement. Merci de contacter directement actionforyouthrights@gmail.com.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    message: `${successLabel} (référence : ${referenceId}).${
      storedInSupabase || webhookDelivered
        ? ""
        : " Votre demande a été enregistrée côté serveur en attente de raccordement Supabase/SMTP."
    }`,
  });
}
