import type { Metadata } from "next";
import Link from "next/link";
import { BooksCatalog } from "@/components/BooksCatalog";
import { Breadcrumb, JsonLd, PageHero } from "@/components/Editorial";
import { siteUrl } from "@/data/seo";

const title = "출간 도서 | 이코노믹북스";
const description = "이코노믹북스, 아마존북스, 집사재가 펴낸 최신 도서와 대표 도서를 소개합니다.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/books" },
  openGraph: {
    type: "website",
    url: "/books",
    title,
    description: "이코노믹북스, 아마존북스, 집사재의 최근 출간 도서와 대표 도서를 한눈에 확인해 보세요.",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function BooksPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "출간 도서", item: `${siteUrl}/books` },
    ],
  };

  return <>
    <JsonLd data={breadcrumbSchema} />
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출간 도서" }]} /></div>
    <PageHero eyebrow="BOOKS" title="출간 도서" description="이코노믹북스, 아마존북스, 집사재가 펴낸 대표 도서를 소개합니다." />
    <BooksCatalog />
    <aside className="catalog-update-note shell" aria-label="도서 정보 안내">
      <strong>도서 정보 안내</strong>
      <p>도서명·저자·출판사·출간일은 YES24 상품 페이지를 기준으로 확인했습니다. 대표 도서는 실시간 판매 순위가 아닌 공개 지표와 브랜드 카탈로그의 대표성을 바탕으로 구성했습니다.</p>
    </aside>
    <section className="submission-cta shell">
      <div><small>FOR AUTHORS</small><h2>오래 남을 원고를<br />기다립니다</h2><p>원고의 성격에 맞는 브랜드를 살펴보고 출간 방향을 함께 이야기해 보세요.</p></div>
      <div><Link href="/submission" className="button button-paper">원고 투고 안내</Link><Link href="/submission?type=publishing-consultation#consultation-paths" className="text-link light">출판 상담 <span aria-hidden="true">→</span></Link></div>
    </section>
  </>;
}
