import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import type { NewsArticle, NewsCategory, PublishStatus } from "@/types/cms";

const DATA_DIR = path.join(process.cwd(), ".afy-data");
const NEWS_FILE = path.join(DATA_DIR, "news.json");

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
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

async function writeNews(list: NewsArticle[]): Promise<void> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.writeFile(NEWS_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function listDynamicNews(options?: {
  includeDrafts?: boolean;
}): NewsArticle[] {
  const items = readNewsSync();
  const filtered = options?.includeDrafts
    ? items
    : items.filter((a) => a.status === "published");
  return [...filtered].sort((a, b) =>
    (b.publishedAt || "").localeCompare(a.publishedAt || "")
  );
}

export function findDynamicNewsBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): NewsArticle | undefined {
  return listDynamicNews(options).find((a) => a.slug === slug);
}

export async function createNewsPublication(input: {
  title: string;
  category: NewsCategory;
  excerpt?: string;
  content: string;
  coverImagePath?: string;
  coverImageAlt?: string;
  author: string;
  status: PublishStatus;
}): Promise<NewsArticle> {
  const list = readNewsSync();
  const baseSlug = slugify(input.title) || "publication";
  let slug = baseSlug;
  let counter = 2;
  while (list.some((item) => item.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const paragraphs = input.content
    .split(/\r?\n\s*\r?\n|\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  const rawExcerpt = input.excerpt?.trim();
  const derivedExcerpt =
    rawExcerpt && rawExcerpt.length > 0
      ? rawExcerpt
      : (paragraphs[0] || input.title).slice(0, 210) +
        ((paragraphs[0] || "").length > 210 ? "…" : "");

  const created: NewsArticle = {
    id: `news-${crypto.randomBytes(4).toString("hex")}`,
    slug,
    title: input.title.trim(),
    category: input.category,
    status: input.status,
    publishedAt: new Date().toISOString().slice(0, 10),
    author: input.author.trim(),
    coverImagePath: input.coverImagePath || undefined,
    coverImageAlt:
      input.coverImageAlt?.trim() || input.title.trim(),
    excerpt: derivedExcerpt,
    paragraphs,
  };

  list.unshift(created);
  await writeNews(list);
  return created;
}

export async function updateNewsPublicationStatus(
  id: string,
  status: PublishStatus
): Promise<NewsArticle | null> {
  const list = readNewsSync();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  list[idx].status = status;
  if (status === "published" && !list[idx].publishedAt) {
    list[idx].publishedAt = new Date().toISOString().slice(0, 10);
  }
  await writeNews(list);
  return list[idx];
}

export async function deleteNewsPublication(id: string): Promise<boolean> {
  const list = readNewsSync();
  const filtered = list.filter((a) => a.id !== id);
  if (filtered.length === list.length) return false;
  await writeNews(filtered);
  return true;
}
