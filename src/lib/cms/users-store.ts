import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { hashPassword, type AdminRole } from "@/lib/auth/admin-session";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export interface StoredPublisher {
  id: string;
  name: string;
  email: string;
  role?: AdminRole;
  passwordHash?: string;
  passwordSetupDone: boolean;
  inviteTokenHash?: string;
  inviteExpiresAt?: string;
  active: boolean;
  createdAt: string;
}

export type PublicPublisher = Omit<
  StoredPublisher,
  "passwordHash" | "inviteTokenHash"
>;

interface SupabaseUserRow {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  password_hash: string | null;
  password_setup_done: boolean;
  invite_token_hash: string | null;
  invite_expires_at: string | null;
  active: boolean;
  created_at: string;
}

const DATA_DIR = path.join(process.cwd(), ".afy-data");
const USERS_FILE = path.join(DATA_DIR, "publishers.json");
const INVITE_TTL_MS = 72 * 60 * 60 * 1000;

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

function mapSupabaseRow(row: SupabaseUserRow): StoredPublisher {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    passwordHash: row.password_hash ?? undefined,
    passwordSetupDone: row.password_setup_done,
    inviteTokenHash: row.invite_token_hash ?? undefined,
    inviteExpiresAt: row.invite_expires_at ?? undefined,
    active: row.active,
    createdAt: row.created_at,
  };
}

function readPublishersSync(): StoredPublisher[] {
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredPublisher[]) : [];
  } catch {
    return [];
  }
}

async function writePublishersLocal(list: StoredPublisher[]): Promise<void> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.writeFile(USERS_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function toPublicPublisher(user: StoredPublisher): PublicPublisher {
  const { passwordHash: _ph, inviteTokenHash: _ith, ...rest } = user;
  void _ph;
  void _ith;
  return {
    ...rest,
    passwordSetupDone:
      typeof rest.passwordSetupDone === "boolean"
        ? rest.passwordSetupDone
        : Boolean(user.passwordHash),
  };
}

export async function listPublishers(): Promise<PublicPublisher[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_users")
      .select("*")
      .eq("role", "publisher")
      .order("created_at", { ascending: false });
    if (error) {
      throw new Error(`Erreur Supabase (afy_users): ${error.message}`);
    }
    return (data as SupabaseUserRow[]).map(mapSupabaseRow).map(toPublicPublisher);
  }

  return readPublishersSync()
    .map(toPublicPublisher)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function findUserByEmail(
  email: string
): Promise<StoredPublisher | undefined> {
  const normalized = email.trim().toLowerCase();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_users")
      .select("*")
      .ilike("email", normalized)
      .maybeSingle();
    if (error) {
      throw new Error(`Erreur Supabase (findUserByEmail): ${error.message}`);
    }
    return data ? mapSupabaseRow(data as SupabaseUserRow) : undefined;
  }

  return readPublishersSync().find(
    (u) => u.email.trim().toLowerCase() === normalized
  );
}

export async function invitePublisher(input: {
  name: string;
  email: string;
  password?: string;
}): Promise<{ publisher: PublicPublisher; rawToken: string }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hasInitialPassword = Boolean(input.password && input.password.length >= 8);
  const expiresAt = hasInitialPassword
    ? null
    : new Date(Date.now() + INVITE_TTL_MS).toISOString();
  const pwdHash = hasInitialPassword ? hashPassword(input.password!) : null;
  const tokenHash = hasInitialPassword ? null : hashToken(rawToken);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      throw new Error("Un compte existe déjà avec cette adresse email.");
    }

    const { data, error } = await supabase
      .from("afy_users")
      .insert({
        name: input.name.trim(),
        email: normalizedEmail,
        role: "publisher",
        password_hash: pwdHash,
        password_setup_done: hasInitialPassword,
        invite_token_hash: tokenHash,
        invite_expires_at: expiresAt,
        active: true,
      })
      .select("*")
      .single();

    if (error) {
      throw new Error(`Erreur Supabase lors de l'ajout : ${error.message}`);
    }

    return {
      publisher: toPublicPublisher(mapSupabaseRow(data as SupabaseUserRow)),
      rawToken,
    };
  }

  const list = readPublishersSync();
  if (list.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("Un compte existe déjà avec cette adresse email.");
  }

  const created: StoredPublisher = {
    id: `pub-${crypto.randomBytes(4).toString("hex")}`,
    name: input.name.trim(),
    email: normalizedEmail,
    role: "publisher",
    passwordHash: pwdHash ?? undefined,
    passwordSetupDone: hasInitialPassword,
    inviteTokenHash: tokenHash ?? undefined,
    inviteExpiresAt: expiresAt ?? undefined,
    active: true,
    createdAt: new Date().toISOString(),
  };

  list.push(created);
  await writePublishersLocal(list);
  return { publisher: toPublicPublisher(created), rawToken };
}

export async function regenerateInviteToken(
  id: string
): Promise<{ publisher: PublicPublisher; rawToken: string } | null> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + INVITE_TTL_MS).toISOString();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_users")
      .update({
        invite_token_hash: tokenHash,
        invite_expires_at: expiresAt,
      })
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !data) return null;
    return {
      publisher: toPublicPublisher(mapSupabaseRow(data as SupabaseUserRow)),
      rawToken,
    };
  }

  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.id === id);
  if (idx === -1) return null;

  list[idx].inviteTokenHash = tokenHash;
  list[idx].inviteExpiresAt = expiresAt;
  await writePublishersLocal(list);
  return { publisher: toPublicPublisher(list[idx]), rawToken };
}

export async function findPublisherByInviteToken(
  rawToken: string
): Promise<PublicPublisher | null> {
  if (!rawToken || rawToken.trim().length < 16) return null;
  const targetHash = hashToken(rawToken.trim());

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_users")
      .select("*")
      .eq("invite_token_hash", targetHash)
      .maybeSingle();
    if (error || !data) return null;
    const mapped = mapSupabaseRow(data as SupabaseUserRow);
    if (!mapped.inviteExpiresAt) return null;
    if (new Date(mapped.inviteExpiresAt).getTime() < Date.now()) return null;
    return toPublicPublisher(mapped);
  }

  const user = readPublishersSync().find(
    (u) => u.inviteTokenHash === targetHash
  );
  if (!user || !user.inviteExpiresAt) return null;
  if (new Date(user.inviteExpiresAt).getTime() < Date.now()) return null;
  return toPublicPublisher(user);
}

export async function completePublisherPasswordSetup(
  rawToken: string,
  newPassword: string
): Promise<PublicPublisher | null> {
  if (!rawToken || rawToken.trim().length < 16) return null;
  const targetHash = hashToken(rawToken.trim());
  const pwdHash = hashPassword(newPassword);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const existing = await findPublisherByInviteToken(rawToken);
    if (!existing) return null;

    const { data, error } = await supabase
      .from("afy_users")
      .update({
        password_hash: pwdHash,
        password_setup_done: true,
        invite_token_hash: null,
        invite_expires_at: null,
        active: true,
      })
      .eq("id", existing.id)
      .select("*")
      .single();

    if (error || !data) return null;
    return toPublicPublisher(mapSupabaseRow(data as SupabaseUserRow));
  }

  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.inviteTokenHash === targetHash);
  if (idx === -1) return null;

  const user = list[idx];
  if (
    !user.inviteExpiresAt ||
    new Date(user.inviteExpiresAt).getTime() < Date.now()
  ) {
    return null;
  }

  user.passwordHash = pwdHash;
  user.passwordSetupDone = true;
  user.inviteTokenHash = undefined;
  user.inviteExpiresAt = undefined;
  user.active = true;

  await writePublishersLocal(list);
  return toPublicPublisher(user);
}

export async function togglePublisherActive(
  id: string,
  active: boolean
): Promise<PublicPublisher | null> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_users")
      .update({ active })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error || !data) return null;
    return toPublicPublisher(mapSupabaseRow(data as SupabaseUserRow));
  }

  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  list[idx].active = active;
  await writePublishersLocal(list);
  return toPublicPublisher(list[idx]);
}

export async function deletePublisher(id: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error, count } = await supabase
      .from("afy_users")
      .delete({ count: "exact" })
      .eq("id", id);
    if (error) return false;
    return (count ?? 0) > 0;
  }

  const list = readPublishersSync();
  const filtered = list.filter((u) => u.id !== id);
  if (filtered.length === list.length) return false;
  await writePublishersLocal(filtered);
  return true;
}
