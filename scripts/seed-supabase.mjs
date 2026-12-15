import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(process.cwd(), ".env.local"));
loadEnvFile(path.join(process.cwd(), ".env"));

const supabaseUrl =
  process.env.SUPABASE_URL?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!supabaseUrl || !serviceKey) {
  console.error(
    "Erreur : SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent être renseignés dans .env.local"
  );
  process.exit(1);
}

const superEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
const superPassword = process.env.SUPER_ADMIN_PASSWORD?.trim();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function main() {
  if (superEmail && superPassword) {
    const { error } = await supabase.from("afy_users").upsert(
      {
        name: "Super Administrateur AFY",
        email: superEmail,
        role: "super_admin",
        password_hash: hashPassword(superPassword),
        password_setup_done: true,
        active: true,
      },
      { onConflict: "email" }
    );
    if (error) {
      console.error("Erreur insertion Super Admin :", error.message);
      process.exit(1);
    }
    console.log("Super Admin synchronisé dans Supabase :", superEmail);
  }

  const localPubsPath = path.join(process.cwd(), ".afy-data", "publishers.json");
  if (fs.existsSync(localPubsPath)) {
    const pubs = JSON.parse(fs.readFileSync(localPubsPath, "utf8"));
    for (const p of pubs) {
      const { error } = await supabase.from("afy_users").upsert(
        {
          name: p.name,
          email: p.email,
          role: "publisher",
          password_hash: p.passwordHash || null,
          password_setup_done: Boolean(p.passwordSetupDone),
          invite_token_hash: p.inviteTokenHash || null,
          invite_expires_at: p.inviteExpiresAt || null,
          active: p.active !== false,
        },
        { onConflict: "email" }
      );
      if (error) console.warn("Skip publisher", p.email, error.message);
    }
    console.log("Comptes rédacteurs locaux synchronisés :", pubs.length);
  }

  const localNewsPath = path.join(process.cwd(), ".afy-data", "news.json");
  if (fs.existsSync(localNewsPath)) {
    const news = JSON.parse(fs.readFileSync(localNewsPath, "utf8"));
    for (const n of news) {
      const { error } = await supabase.from("afy_publications").upsert(
        {
          slug: n.slug,
          title: n.title,
          category: n.category,
          status: n.status || "published",
          published_at: n.publishedAt || null,
          created_at: n.createdAt || new Date().toISOString(),
          updated_at: n.updatedAt || new Date().toISOString(),
          author: n.author || "Action For Youth Rights",
          cover_image_path: n.coverImagePath || null,
          cover_image_alt: n.coverImageAlt || null,
          excerpt: n.excerpt,
          paragraphs: n.paragraphs || [],
        },
        { onConflict: "slug" }
      );
      if (error) console.warn("Skip news", n.slug, error.message);
    }
    console.log("Publications locales synchronisées :", news.length);
  }
}

main();
