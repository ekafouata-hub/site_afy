import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { NewsArticle, NewsCategory, PublishStatus } from "@/types/cms";

const DATA_DIR = path.join(process.cwd(), ".afy-data");
const NEWS_FILE = path.join(DATA_DIR, "news.json");

export const PUBLISHER_EDIT_WINDOW_HOURS = 72;
export const PUBLISHER_EDIT_WINDOW_MS =
  PUBLISHER_EDIT_WINDOW_HOURS * 60 * 60 * 1000;

interface SupabasePublicationRow {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  author: string;
  author_id: string | null;
  cover_image_path: string | null;
  cover_image_alt: string | null;
  excerpt: string;
  paragraphs: string[];
}

function mapSupabaseRow(row: SupabasePublicationRow): NewsArticle {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    status: row.status,
    publishedAt: row.published_at ?? row.created_at.slice(0, 10),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    author: row.author,
    authorId: row.author_id ?? undefined,
    coverImagePath: row.cover_image_path ?? undefined,
    coverImageAlt: row.cover_image_alt ?? undefined,
    excerpt: row.excerpt,
    paragraphs: Array.isArray(row.paragraphs) ? row.paragraphs : [],
  };
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

function parseParagraphs(content: string): string[] {
  return content
    .split(/\r?\n\s*\r?\n|\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function buildExcerpt(
  title: string,
  paragraphs: string[],
  rawExcerpt?: string
): string {
  const clean = rawExcerpt?.trim();
  if (clean && clean.length > 0) return clean;
  const first = paragraphs[0] || title;
  return first.slice(0, 210) + (first.length > 210 ? "…" : "");
}

function readNewsSync(): NewsArticle[] {
  try {
    const raw = fs.readFileSync(NEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NewsArticle[]) : [];
  } catch {
    return [];
  }
}

async function writeNewsLocal(list: NewsArticle[]): Promise<void> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.writeFile(NEWS_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function isWithinPublisherEditWindow(
  article: NewsArticle,
  nowMs = Date.now()
): boolean {
  const ref = article.createdAt || article.publishedAt;
  if (!ref) return false;
  const createdMs = new Date(ref).getTime();
  if (!Number.isFinite(createdMs)) return false;
  return nowMs - createdMs <= PUBLISHER_EDIT_WINDOW_MS;
}

export async function listDynamicNews(options?: {
  includeDrafts?: boolean;
}): Promise<NewsArticle[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    let query = supabase
      .from("afy_publications")
      .select("*")
      .order("created_at", { ascending: false });

    if (!options?.includeDrafts) {
      query = query.eq("status", "published");
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Erreur Supabase (afy_publications): ${error.message}`);
    }
    return (data as SupabasePublicationRow[]).map(mapSupabaseRow);
  }

  const items = readNewsSync();
  const filtered = options?.includeDrafts
    ? items
    : items.filter((a) => a.status === "published");
  return [...filtered].sort((a, b) =>
    (b.createdAt || b.publishedAt || "").localeCompare(
      a.createdAt || a.publishedAt || ""
    )
  );
}

export async function findDynamicNewsById(
  id: string
): Promise<NewsArticle | undefined> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_publications")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return undefined;
    return mapSupabaseRow(data as SupabasePublicationRow);
  }

  return readNewsSync().find((a) => a.id === id);
}

export async function findDynamicNewsBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<NewsArticle | undefined> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    let query = supabase
      .from("afy_publications")
      .select("*")
      .eq("slug", slug);
    if (!options?.includeDrafts) {
      query = query.eq("status", "published");
    }
    const { data, error } = await query.maybeSingle();
    if (error || !data) return undefined;
    return mapSupabaseRow(data as SupabasePublicationRow);
  }

  const list = await listDynamicNews(options);
  return list.find((a) => a.slug === slug);
}

export async function createNewsPublication(input: {
  title: string;
  category: NewsCategory;
  excerpt?: string;
  content: string;
  coverImagePath?: string;
  coverImageAlt?: string;
  author: string;
  authorId?: string;
  status: PublishStatus;
}): Promise<NewsArticle> {
  const paragraphs = parseParagraphs(input.content);
  const excerpt = buildExcerpt(input.title.trim(), paragraphs, input.excerpt);
  const baseSlug = slugify(input.title) || "publication";
  const nowIso = new Date().toISOString();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data: existingSlugs } = await supabase
      .from("afy_publications")
      .select("slug")
      .ilike("slug", `${baseSlug}%`);

    const slugSet = new Set(
      (existingSlugs || []).map((r: { slug: string }) => r.slug)
    );
    let slug = baseSlug;
    let counter = 2;
    while (slugSet.has(slug)) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const { data, error } = await supabase
      .from("afy_publications")
      .insert({
        slug,
        title: input.title.trim(),
        category: input.category,
        status: input.status,
        published_at: nowIso.slice(0, 10),
        author: input.author.trim(),
        author_id: input.authorId ?? null,
        cover_image_path: input.coverImagePath || null,
        cover_image_alt: input.coverImageAlt?.trim() || input.title.trim(),
        excerpt,
        paragraphs,
      })
      .select("*")
      .single();

    if (error) {
      throw new Error(`Erreur Supabase lors de la publication : ${error.message}`);
    }
    return mapSupabaseRow(data as SupabasePublicationRow);
  }

  const list = readNewsSync();
  let slug = baseSlug;
  let counter = 2;
  while (list.some((item) => item.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const created: NewsArticle = {
    id: `news-${crypto.randomBytes(4).toString("hex")}`,
    slug,
    title: input.title.trim(),
    category: input.category,
    status: input.status,
    publishedAt: nowIso.slice(0, 10),
    createdAt: nowIso,
    updatedAt: nowIso,
    author: input.author.trim(),
    authorId: input.authorId,
    coverImagePath: input.coverImagePath || undefined,
    coverImageAlt: input.coverImageAlt?.trim() || input.title.trim(),
    excerpt,
    paragraphs,
  };

  list.unshift(created);
  await writeNewsLocal(list);
  return created;
}

export async function updateNewsPublication(
  id: string,
  input: {
    title: string;
    category: NewsCategory;
    excerpt?: string;
    content: string;
    coverImagePath?: string;
    coverImageAlt?: string;
    status: PublishStatus;
  }
): Promise<NewsArticle | null> {
  const paragraphs = parseParagraphs(input.content);
  const excerpt = buildExcerpt(input.title.trim(), paragraphs, input.excerpt);
  const nowIso = new Date().toISOString();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_publications")
      .update({
        title: input.title.trim(),
        category: input.category,
        status: input.status,
        updated_at: nowIso,
        cover_image_path: input.coverImagePath || null,
        cover_image_alt: input.coverImageAlt?.trim() || input.title.trim(),
        excerpt,
        paragraphs,
      })
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !data) return null;
    return mapSupabaseRow(data as SupabasePublicationRow);
  }

  const list = readNewsSync();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;

  const existing = list[idx];
  const updated: NewsArticle = {
    ...existing,
    title: input.title.trim(),
    category: input.category,
    status: input.status,
    publishedAt: existing.publishedAt || nowIso.slice(0, 10),
    createdAt: existing.createdAt || nowIso,
    updatedAt: nowIso,
    coverImagePath: input.coverImagePath || undefined,
    coverImageAlt: input.coverImageAlt?.trim() || input.title.trim(),
    excerpt,
    paragraphs,
  };

  list[idx] = updated;
  await writeNewsLocal(list);
  return updated;
}

export async function updateNewsPublicationStatus(
  id: string,
  status: PublishStatus
): Promise<NewsArticle | null> {
  const nowIso = new Date().toISOString();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("afy_publications")
      .update({
        status,
        updated_at: nowIso,
      })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error || !data) return null;
    return mapSupabaseRow(data as SupabasePublicationRow);
  }

  const list = readNewsSync();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  list[idx].status = status;
  list[idx].updatedAt = nowIso;
  if (status === "published" && !list[idx].publishedAt) {
    list[idx].publishedAt = nowIso.slice(0, 10);
  }
  await writeNewsLocal(list);
  return list[idx];
}

export async function deleteNewsPublication(id: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error, count } = await supabase
      .from("afy_publications")
      .delete({ count: "exact" })
      .eq("id", id);
    if (error) return false;
    return (count ?? 0) > 0;
  }

  const list = readNewsSync();
  const filtered = list.filter((a) => a.id !== id);
  if (filtered.length === list.length) return false;
  await writeNewsLocal(filtered);
  return true;
}
