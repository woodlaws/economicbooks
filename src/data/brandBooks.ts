import { publicBooks, type BrandSlug } from "./books";

export type BrandBook = {
  id: string;
  brand: "economicbooks" | "amazonbooks" | "jibsajae";
  publisher: string;
  title: string;
  author: string;
  publishedDate: string;
  coverImage: string;
  yes24Url: string;
  label: "브랜드 대표 도서";
  isVerified: true;
};

const brandKeys: Record<BrandSlug, BrandBook["brand"]> = {
  "economic-books": "economicbooks",
  "amazon-books": "amazonbooks",
  jipsajae: "jibsajae",
};

const coverPaths: Record<string, string> = {
  "retirement-planning-at-50": "/images/brand-books/economicbooks-01.jpg",
  "lee-boo-jin-charm-management": "/images/brand-books/economicbooks-02.jpg",
  "busy-hair-designer-ai-marketing": "/images/brand-books/economicbooks-03.jpg",
  "chatgpt-marketing": "/images/brand-books/economicbooks-04.jpg",
  "myo-tsumego": "/images/brand-books/amazonbooks-01.jpg",
  "politics-of-god": "/images/brand-books/amazonbooks-02.jpg",
  "korean-medicinal-wild-greens-50": "/images/brand-books/amazonbooks-03.jpg",
  "easy-home-meals": "/images/brand-books/amazonbooks-04.jpg",
  "korean-feng-shui": "/images/brand-books/jibsajae-01.jpg",
  "ahn-jung-geun-in-my-heart": "/images/brand-books/jibsajae-02.jpg",
  "talking-to-grass-flowers-trees": "/images/brand-books/jibsajae-03.jpg",
  solaris: "/images/brand-books/jibsajae-04.jpg",
};

const selectedSlugs = Object.keys(coverPaths);

/**
 * 2026-12-16 YES24 개별 종이책 상품 페이지에서 도서명, 저자,
 * 출판사, 발행일, 상세 URL을 확인한 큐레이션입니다.
 * 판매 순위가 아니라 공개 리뷰·판매지수, 최근성, 브랜드 대표성을 함께 고려했습니다.
 */
export const brandBooks: BrandBook[] = selectedSlugs.map((slug) => {
  const book = publicBooks.find((item) => item.slug === slug);
  if (!book?.purchaseLinks.yes24) throw new Error(`검증된 브랜드 도서 데이터가 없습니다: ${slug}`);

  return {
    id: slug,
    brand: brandKeys[book.brand],
    publisher: book.publisher,
    title: book.title,
    author: book.authorName,
    publishedDate: book.publishedAt,
    coverImage: coverPaths[slug],
    yes24Url: book.purchaseLinks.yes24,
    label: "브랜드 대표 도서",
    isVerified: true,
  };
});

