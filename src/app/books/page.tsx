import type { Metadata } from "next";
import { Suspense } from "react";
import { BooksExplorer } from "@/components/BooksExplorer";
import { BookCard } from "@/components/BookCard";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { publicBooks } from "@/data/books";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata("출간 도서", "이코노믹북스, 집사재, 아마존북스의 출간 도서를 소개합니다. 브랜드와 분야별로 도서를 살펴보세요.", "/books");

export default function BooksPage() {
  const featuredBooks = publicBooks.filter((book) => book.featured).slice(0, 4);

  return <>
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출간 도서" }]} /></div>
    <PageHero eyebrow="BOOKS" title="출간 도서" description="이코노믹북스, 집사재, 아마존북스가 펴낸 책들을 소개합니다. 정확한 서지정보가 확인되어 공개된 도서만 안내합니다." />
    {featuredBooks.length > 0 && <section className="section shell featured-books"><div className="section-heading"><span className="eyebrow">FEATURED BOOKS</span><div><h2>주목할 도서</h2></div></div><div className="book-grid">{featuredBooks.map((book) => <BookCard book={book} key={book.slug} />)}</div></section>}
    <section className="section shell explorer-section"><Suspense fallback={<p>도서 목록을 준비하고 있습니다.</p>}><BooksExplorer /></Suspense></section>
  </>;
}
