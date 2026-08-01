import "server-only";
import type { NewsBlock, NewsBrand, NewsCategory, NewsFeed, NewsPost } from "@/data/news";

const NOTION_API_URL = "https://api.notion.com/v1";
const NOTION_VERSION = "2026-03-11";
const REVALIDATE_SECONDS = 600;
const validCategories = new Set<NewsCategory>(["공지사항", "신간 소식", "이벤트", "언론보도"]);
const validBrands = new Set<NewsBrand>(["이코노믹북스", "아마존북스", "집사재"]);

type NotionRichText = { plain_text?: string };
type NotionProperty = {
  type?: string;
  title?: NotionRichText[];
  rich_text?: NotionRichText[];
  select?: { name?: string } | null;
  date?: { start?: string } | null;
  checkbox?: boolean;
  files?: Array<{ type?: "file" | "external"; file?: { url?: string }; external?: { url?: string } }>;
};
type NotionPage = { id?: string; properties?: Record<string, NotionProperty> };
type NotionListResponse = { results?: unknown[]; has_more?: boolean; next_cursor?: string | null };

function notionHeaders(token: string) {
  return { Authorization: `Bearer ${token}`, "Notion-Version": NOTION_VERSION, "Content-Type": "application/json" };
}

function plainText(items?: NotionRichText[]) {
  return (items ?? []).map((item) => item.plain_text ?? "").join("").trim();
}

function textProperty(property?: NotionProperty) {
  if (!property) return "";
  return property.type === "title" ? plainText(property.title) : plainText(property.rich_text);
}

function selectProperty(property?: NotionProperty) {
  return property?.select?.name?.trim() ?? "";
}

function fileProperty(property?: NotionProperty) {
  const file = property?.files?.[0];
  return file?.type === "external" ? file.external?.url ?? "" : file?.file?.url ?? "";
}

function safeSlug(value: string) {
  const slug = value.trim().toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : "";
}

function mapPage(page: NotionPage): NewsPost | null {
  const properties = page.properties ?? {};
  const slug = safeSlug(textProperty(properties.Slug));
  const title = textProperty(properties["제목"]);
  const categoryValue = selectProperty(properties["카테고리"]);
  const brandValue = selectProperty(properties["출판 브랜드"]);
  const publishedAt = properties["작성일"]?.date?.start?.slice(0, 10) ?? "";

  if (!page.id || !slug || !title || !validCategories.has(categoryValue as NewsCategory) || !validBrands.has(brandValue as NewsBrand) || !publishedAt) return null;

  return {
    id: page.id,
    slug,
    title,
    category: categoryValue as NewsCategory,
    brand: brandValue as NewsBrand,
    summary: textProperty(properties["요약"]),
    coverImage: fileProperty(properties["대표 이미지"]),
    relatedBook: textProperty(properties["관련 도서"]),
    publishedAt,
    pinned: properties["고정 여부"]?.checkbox === true,
    seoDescription: textProperty(properties["SEO 설명"]),
  };
}

async function queryDataSource(dataSourceId: string, token: string, startCursor?: string) {
  const response = await fetch(`${NOTION_API_URL}/data_sources/${dataSourceId}/query`, {
    method: "POST",
    headers: notionHeaders(token),
    body: JSON.stringify({
      page_size: 100,
      ...(startCursor ? { start_cursor: startCursor } : {}),
      filter: { property: "공개 여부", checkbox: { equals: true } },
      sorts: [
        { property: "고정 여부", direction: "descending" },
        { property: "작성일", direction: "descending" },
      ],
    }),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["notion-news"] },
  });
  if (!response.ok) throw new Error(`Notion data source query failed (${response.status})`);
  return response.json() as Promise<NotionListResponse>;
}

async function resolveDataSourceId(configuredId: string, token: string) {
  const response = await fetch(`${NOTION_API_URL}/databases/${configuredId}`, {
    headers: notionHeaders(token),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["notion-news-database"] },
  });
  if (!response.ok) return "";
  const database = await response.json() as { data_sources?: Array<{ id?: string }> };
  return database.data_sources?.[0]?.id ?? "";
}

async function loadAllPages(configuredId: string, token: string) {
  let dataSourceId = configuredId;
  let cursor: string | undefined;
  const pages: unknown[] = [];

  try {
    const first = await queryDataSource(dataSourceId, token);
    pages.push(...(first.results ?? []));
    cursor = first.has_more && first.next_cursor ? first.next_cursor : undefined;
  } catch {
    dataSourceId = await resolveDataSourceId(configuredId, token);
    if (!dataSourceId) throw new Error("Notion database or data source could not be resolved");
    const first = await queryDataSource(dataSourceId, token);
    pages.push(...(first.results ?? []));
    cursor = first.has_more && first.next_cursor ? first.next_cursor : undefined;
  }

  while (cursor) {
    const nextPage = await queryDataSource(dataSourceId, token, cursor);
    pages.push(...(nextPage.results ?? []));
    cursor = nextPage.has_more && nextPage.next_cursor ? nextPage.next_cursor : undefined;
  }

  return pages;
}

export async function getNewsPosts(): Promise<NewsFeed> {
  const token = process.env.NOTION_TOKEN;
  const configuredId = process.env.NOTION_NEWS_DATABASE_ID;
  if (!token || !configuredId) return { posts: [], status: "not-configured" };

  try {
    const pages = await loadAllPages(configuredId, token);
    const posts = pages.map((page) => mapPage(page as NotionPage)).filter((post): post is NewsPost => Boolean(post));
    posts.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.publishedAt.localeCompare(a.publishedAt));
    return { posts, status: "connected" };
  } catch (error) {
    console.error("[Notion News] 출판 소식 조회 실패:", error instanceof Error ? error.message : "Unknown error");
    return { posts: [], status: "error" };
  }
}

export async function getNewsPostBySlug(slug: string) {
  const feed = await getNewsPosts();
  return { post: feed.posts.find((item) => item.slug === slug) ?? null, feed };
}

function mapBlock(block: Record<string, unknown>): NewsBlock | null {
  const id = typeof block.id === "string" ? block.id : "";
  const type = typeof block.type === "string" ? block.type : "";
  const supported = new Set(["paragraph", "heading_2", "heading_3", "bulleted_list_item", "numbered_list_item", "image", "quote"]);
  if (!id || !supported.has(type)) return null;
  const value = block[type] as { rich_text?: NotionRichText[]; caption?: NotionRichText[]; type?: "file" | "external"; file?: { url?: string }; external?: { url?: string } } | undefined;
  if (type === "image") {
    const imageUrl = value?.type === "external" ? value.external?.url : value?.file?.url;
    if (!imageUrl) return null;
    return { id, type: "image", text: "", imageUrl, caption: plainText(value?.caption) };
  }
  return { id, type: type as NewsBlock["type"], text: plainText(value?.rich_text) };
}

export async function getNewsBlocks(pageId: string): Promise<NewsBlock[]> {
  const token = process.env.NOTION_TOKEN;
  if (!token) return [];
  const blocks: NewsBlock[] = [];
  let cursor: string | undefined;

  try {
    do {
      const url = new URL(`${NOTION_API_URL}/blocks/${pageId}/children`);
      url.searchParams.set("page_size", "100");
      if (cursor) url.searchParams.set("start_cursor", cursor);
      const response = await fetch(url, { headers: notionHeaders(token), next: { revalidate: REVALIDATE_SECONDS, tags: [`notion-news-${pageId}`] } });
      if (!response.ok) throw new Error(`Notion block query failed (${response.status})`);
      const data = await response.json() as NotionListResponse;
      for (const block of data.results ?? []) {
        const mapped = mapBlock(block as Record<string, unknown>);
        if (mapped) blocks.push(mapped);
      }
      cursor = data.has_more && data.next_cursor ? data.next_cursor : undefined;
    } while (cursor);
  } catch (error) {
    console.error("[Notion News] 본문 블록 조회 실패:", error instanceof Error ? error.message : "Unknown error");
  }

  return blocks;
}

export function isAllowedNewsImage(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "images.unsplash.com" || hostname.endsWith("amazonaws.com");
  } catch {
    return false;
  }
}
