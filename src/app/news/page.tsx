import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { NewsFilter } from "@/components/NewsFilter";
import { createPageMetadata } from "@/data/seo";
import { getNewsPosts } from "@/lib/notion-news";

export const revalidate = 600;
export const metadata: Metadata = createPageMetadata("출판 소식", "이코노믹북스, 아마존북스, 집사재의 공지사항, 신간 소식, 이벤트, 언론보도를 전합니다.", "/news");

export default async function NewsPage() {
  const feed = await getNewsPosts();

  return <>
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출판 소식" }]} /></div>
    <PageHero eyebrow="NEWS & STORIES" title="출판 소식" description="이코노믹북스, 아마존북스, 집사재의 공지사항, 신간 소식, 이벤트, 언론보도를 전합니다." />
    <section className="section shell news-page-section"><NewsFilter posts={feed.posts} status={feed.status} /></section>
    <section className="news-bottom-cta"><div className="shell"><div><span className="eyebrow">STAY CONNECTED</span><h2>책과 원고에 관한 이야기를<br />함께 나누고 싶다면</h2><p>출간 도서를 살펴보거나 원고 투고와 출판 상담 안내를 확인해 보세요.</p></div><div><Link href="/books" className="button button-paper">출간 도서 보기</Link><Link href="/submission" className="text-link light">원고 투고 안내 <span aria-hidden="true">→</span></Link></div></div></section>
  </>;
}
