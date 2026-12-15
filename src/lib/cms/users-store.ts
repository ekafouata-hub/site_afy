import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { hashPassword } from "@/lib/auth/admin-session";

export interface StoredPublisher {
  id: string;
  name: string;
  email: string;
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

const DATA_DIR = path.join(process.cwd(), ".afy-data");
const USERS_FILE = path.join(DATA_DIR, "publishers.json");
const INVITE_TTL_MS = 72 * 60 * 60 * 1000; // 72 heures

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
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

async function writePublishers(list: StoredPublisher[]): Promise<void> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.writeFile(USERS_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function toPublicPublisher(user: StoredPublisher): PublicPublisher {
  const {
    passwordHash: _ph,
    inviteTokenHash: _ith,
    ...rest
  } = user;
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

export function listPublishers(): PublicPublisher[] {
  return readPublishersSync()
    .map(toPublicPublisher)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function findPublisherByEmail(email: string): StoredPublisher | undefined {
  const normalized = email.trim().toLowerCase();
  return readPublishersSync().find(
    (u) => u.email.trim().toLowerCase() === normalized
  );
}

export async function invitePublisher(input: {
  name: string;
  email: string;
  password?: string;
}): Promise<{ publisher: PublicPublisher; rawToken: string }> {
  const list = readPublishersSync();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (list.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("Un compte existe déjà avec cette adresse email.");
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const hasInitialPassword = Boolean(input.password && input.password.length >= 8);

  const created: StoredPublisher = {
    id: `pub-${crypto.randomBytes(4).toString("hex")}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: hasInitialPassword ? hashPassword(input.password!) : undefined,
    passwordSetupDone: hasInitialPassword,
    inviteTokenHash: hasInitialPassword ? undefined : hashToken(rawToken),
    inviteExpiresAt: hasInitialPassword
      ? undefined
      : new Date(Date.now() + INVITE_TTL_MS).toISOString(),
    active: true,
    createdAt: new Date().toISOString(),
  };

  list.push(created);
  await writePublishers(list);
  return { publisher: toPublicPublisher(created), rawToken };
}

export async function regenerateInviteToken(
  id: string
): Promise<{ publisher: PublicPublisher; rawToken: string } | null> {
  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.id === id);
  if (idx === -1) return null;

  const rawToken = crypto.randomBytes(32).toString("hex");
  list[idx].inviteTokenHash = hashToken(rawToken);
  list[idx].inviteExpiresAt = new Date(Date.now() + INVITE_TTL_MS).toISOString();
  await writePublishers(list);

  return { publisher: toPublicPublisher(list[idx]), rawToken };
}

export function findPublisherByInviteToken(
  rawToken: string
): PublicPublisher | null {
  if (!rawToken || rawToken.trim().length < 16) return null;
  const targetHash = hashToken(rawToken.trim());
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
  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.inviteTokenHash === targetHash);
  if (idx === -1) return null;

  const user = list[idx];
  if (!user.inviteExpiresAt || new Date(user.inviteExpiresAt).getTime() < Date.now()) {
    return null;
  }

  user.passwordHash = hashPassword(newPassword);
  user.passwordSetupDone = true;
  user.inviteTokenHash = undefined;
  user.inviteExpiresAt = undefined;
  user.active = true;

  await writePublishers(list);
  return toPublicPublisher(user);
}

export async function togglePublisherActive(
  id: string,
  active: boolean
): Promise<PublicPublisher | null> {
  const list = readPublishersSync();
  const idx = list.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  list[idx].active = active;
  await writePublishers(list);
  return toPublicPublisher(list[idx]);
}

export async function deletePublisher(id: string): Promise<boolean> {
  const list = readPublishersSync();
  const filtered = list.filter((u) => u.id !== id);
  if (filtered.length === list.length) return false;
  await writePublishers(filtered);
  return true;
}
