export const newsCategories = ["전체", "공지사항", "신간 소식", "이벤트", "언론보도"] as const;
export type NewsCategory = Exclude<(typeof newsCategories)[number], "전체">;
export type NewsBrand = "이코노믹북스" | "아마존북스" | "집사재";

export type NewsPost = {
  id: string;
  slug: string;
  category: NewsCategory;
  brand: NewsBrand;
  title: string;
  summary: string;
  coverImage: string;
  relatedBook: string;
  publishedAt: string;
  pinned: boolean;
  seoDescription: string;
};

export type NewsBlock = {
  id: string;
  type: "paragraph" | "heading_2" | "heading_3" | "bulleted_list_item" | "numbered_list_item" | "image" | "quote";
  text: string;
  imageUrl?: string;
  caption?: string;
};

export type NewsConnectionStatus = "connected" | "not-configured" | "error";
export type NewsFeed = { posts: NewsPost[]; status: NewsConnectionStatus };
