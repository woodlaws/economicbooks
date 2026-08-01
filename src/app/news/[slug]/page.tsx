import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb, JsonLd } from "@/components/Editorial";
import { NewsCard } from "@/components/NewsCard";
import { NotionNewsBody } from "@/components/NotionNewsBody";
import { siteUrl } from "@/data/seo";
import { getNewsBlocks, getNewsPostBySlug, isAllowedNewsImage } from "@/lib/notion-news";

export const revalidate = 600;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getNewsPostBySlug(slug);
  if (!post) return {};
  const description = post.seoDescription || post.summary;
  const canonical = `/news/${post.slug}`;
  const image = isAllowedNewsImage(post.coverImage) ? post.coverImage : "/og.png";
  return {
    title: `${post.title} | 이코노믹북스 출판 소식`,
    description,
    alternates: { canonical },
    openGraph: { title: post.title, description, type: "article", url: canonical, publishedTime: post.publishedAt, images: [{ url: image, alt: `${post.title} 대표 이미지` }] },
    twitter: { card: "summary_large_image", title: post.title, description, images: [image] },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const { post, feed } = await getNewsPostBySlug(slug);
  if (!post) notFound();
  const blocks = await getNewsBlocks(post.id);
  const related = feed.posts.filter((item) => item.id !== post.id && (item.category === post.category || item.brand === post.brand)).slice(0, 3);
  const hasCoverImage = isAllowedNewsImage(post.coverImage);
  const postUrl = `${siteUrl}/news/${post.slug}`;

  return <div className="notion-news-detail-page">
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${postUrl}#article`,
      headline: post.title,
      description: post.seoDescription || post.summary,
      datePublished: post.publishedAt,
      mainEntityOfPage: postUrl,
      ...(hasCoverImage ? { image: post.coverImage } : {}),
      publisher: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "이코노믹북스 출판 그룹" },
      about: [post.category, post.brand],
    }} />
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출판 소식", href: "/news" }, { label: post.title }]} /></div>
    <article className="notion-news-article shell">
      <header>
        <div className="notion-news-kicker"><span>{post.category}</span><i>{post.brand}</i>{post.pinned && <em>고정 소식</em>}</div>
        <h1>{post.title}</h1>
        <time dateTime={post.publishedAt}>{post.publishedAt.replaceAll("-", ".")}</time>
      </header>
      {hasCoverImage && <div className="notion-news-hero-image"><Image src={post.coverImage} alt={`${post.title} 대표 이미지`} fill priority sizes="(max-width: 900px) 100vw, 1100px" /></div>}
      {post.summary && <p className="notion-news-lead">{post.summary}</p>}
      {blocks.length > 0 ? <NotionNewsBody blocks={blocks} /> : <div className="notion-body-pending"><p>상세 본문은 출판 소식 원문이 준비되는 대로 업데이트됩니다.</p></div>}
      {post.relatedBook && <aside className="related-book-note"><span>RELATED BOOK</span><strong>{post.relatedBook}</strong><p>관련 도서의 정확한 상세정보는 출간 도서 목록에서 확인해 주세요.</p><Link href="/books">출간 도서 보기 <span aria-hidden="true">→</span></Link></aside>}
      <footer className="news-detail-actions"><Link href="/news" className="button button-outline">목록으로 돌아가기</Link><Link href="/submission" className="button button-dark">원고 투고 문의하기</Link><Link href="/contact" className="text-link">문의하기 <span aria-hidden="true">→</span></Link></footer>
    </article>
    {related.length > 0 && <section className="section shell related-news"><div className="news-section-label"><span className="eyebrow">RELATED NEWS</span><h2>함께 읽을 소식</h2></div><div className="notion-news-grid">{related.map((item) => <NewsCard post={item} key={item.id} />)}</div></section>}
  </div>;
}
