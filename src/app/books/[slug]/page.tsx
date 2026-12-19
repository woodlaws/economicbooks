import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { BookCard } from "@/components/BookCard";
import { BookCover } from "@/components/BookCover";
import { Breadcrumb, JsonLd } from "@/components/Editorial";
import { ExpandableContents } from "@/components/ExpandableContents";
import { publicAuthors } from "@/data/authors";
import { publicBooks, brandNames, getBookPurchaseStores, type Book } from "@/data/books";
import { brands } from "@/data/brands";
import { siteUrl } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

function getRelatedBooks(book: Book) {
  return publicBooks
    .filter((item) => item.slug !== book.slug && (item.brand === book.brand || item.category === book.category))
    .sort((a, b) => Number(b.brand === book.brand) - Number(a.brand === book.brand))
    .slice(0, 4);
}

export function generateStaticParams() {
  return publicBooks.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = publicBooks.find((item) => item.slug === slug);
  if (!book) return {};

  const canonical = `/books/${book.slug}`;
  const image = book.coverImage || "/og.png";
  const title = `${book.title} | ${book.publisher}`;
  const description = `${book.title}은 ${book.authorName} 저자의 ${book.publisher} 출간 도서입니다.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: "book",
      url: canonical,
      images: [{ url: image, alt: `${book.title} ${book.authorName} 도서 표지` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BookDetailPage({ params }: Props) {
  const { slug } = await params;
  const book = publicBooks.find((item) => item.slug === slug);
  if (!book) notFound();

  const brand = brands.find((item) => item.slug === book.brand)!;
  const author = publicAuthors.find((item) => item.slug === book.authorSlug);
  const authorBooks = publicBooks.filter((item) => item.authorSlug === book.authorSlug && item.slug !== book.slug).slice(0, 3);
  const related = getRelatedBooks(book);
  const purchaseStores = getBookPurchaseStores(book);
  const publishedLabel = book.publishedAt.includes("-") ? book.publishedAt.replaceAll("-", ".") : book.publishedAt;
  const bookUrl = `${siteUrl}/books/${book.slug}`;
  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${bookUrl}#book`,
    url: bookUrl,
    name: book.title,
    ...(book.subtitle ? { alternateName: book.subtitle } : {}),
    description: book.description,
    inLanguage: "ko",
    ...(book.coverImage ? { image: new URL(book.coverImage, siteUrl).toString() } : {}),
    author: { "@type": "Person", name: book.authorName, ...(author ? { url: `${siteUrl}/authors/${book.authorSlug}` } : {}) },
    publisher: {
      "@type": "Organization",
      name: brandNames[book.brand],
      parentOrganization: { "@type": "Organization", name: "이코노믹북스 출판 그룹" },
    },
    ...(book.publishedAt.match(/^\d{4}-\d{2}-\d{2}$/) ? { datePublished: book.publishedAt } : {}),
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.pageCount ? { numberOfPages: book.pageCount } : {}),
    ...(book.format ? { bookFormat: book.format } : {}),
    ...(book.keywords?.length ? { keywords: book.keywords.join(", ") } : {}),
    ...(purchaseStores.length ? { sameAs: purchaseStores.map((store) => store.url) } : {}),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "출간 도서", item: `${siteUrl}/books` },
      { "@type": "ListItem", position: 3, name: book.title, item: bookUrl },
    ],
  };

  return (
    <div className={`book-detail-page brand-accent-${brand.color}`}>
      <JsonLd data={bookSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="shell">
        <Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출간 도서", href: "/books" }, { label: book.title }]} />
      </div>

      <article className="book-detail shell">
        <div className="detail-cover">
          <div className="detail-cover-inner">
            <BookCover book={book} large />
            <span>{book.title} 표지</span>
          </div>
        </div>

        <div className="detail-intro">
          <Link className="book-brand-badge" href={`/brands/${book.brand}`}>{brandNames[book.brand]} · {book.category}</Link>
          <h1>{book.title}</h1>
          {book.subtitle && <p className="detail-subtitle">{book.subtitle}</p>}
          <p className="detail-author">{author ? <Link href={`/authors/${book.authorSlug}`}>{book.authorName}</Link> : book.authorName}</p>

          <dl className="book-meta">
            <div><dt>출판사</dt><dd>{book.publisher}</dd></div>
            <div><dt>출간일</dt><dd>{publishedLabel}</dd></div>
            {book.price ? <div><dt>정가</dt><dd>{book.price.toLocaleString("ko-KR")}원</dd></div> : null}
            {book.isbn ? <div><dt>ISBN</dt><dd>{book.isbn}</dd></div> : null}
            {book.pageCount ? <div><dt>페이지</dt><dd>{book.pageCount}쪽</dd></div> : null}
            {book.format ? <div><dt>판형</dt><dd>{book.format}</dd></div> : null}
          </dl>

          <div className="book-key-message">
            <span>이 책을 한 문장으로</span>
            <p>{book.description}</p>
          </div>

          <section className="purchase-box" aria-labelledby="purchase-title">
            <strong id="purchase-title">온라인 서점에서 구매하기</strong>
            {purchaseStores.length > 0 ? (
              <div>
                {purchaseStores.map((store) => <a href={store.url} target="_blank" rel="noopener noreferrer" key={store.key}>{store.label}<small>상품 상세페이지 열기 ↗</small></a>)}
              </div>
            ) : (
              <p className="purchase-pending" role="status">구매처 확인 중</p>
            )}
          </section>
        </div>

        <div className="detail-body">
          <section>
            <span className="eyebrow">ABOUT THE BOOK</span>
            <h2>책 소개</h2>
            <p>{book.description}</p>
          </section>

          {book.targetReaders && book.targetReaders.length > 0 && (
            <section className="target-readers">
              <span className="eyebrow">RECOMMENDED FOR</span>
              <h2>이런 분께 추천합니다</h2>
              <ul>{book.targetReaders.map((reader) => <li key={reader}>{reader}</li>)}</ul>
            </section>
          )}

          {book.keywords && book.keywords.length > 0 && <section className="book-keywords"><span className="eyebrow">KEYWORDS</span><h2>이 책의 키워드</h2><ul>{book.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}</ul></section>}

          {book.publisherReview ? <section>
            <span className="eyebrow">PUBLISHER&apos;S REVIEW</span>
            <h2>출판사 서평</h2>
            <blockquote>{book.publisherReview}</blockquote>
          </section> : null}

          {book.endorsements && book.endorsements.length > 0 ? <section className="book-endorsements">
            <span className="eyebrow">ENDORSEMENTS</span>
            <h2>추천사</h2>
            {book.endorsements.map((item) => <figure key={item.name}><blockquote>{item.quote}</blockquote><figcaption><strong>{item.name}</strong> {item.title}</figcaption></figure>)}
          </section> : null}

          {book.tableOfContents.length > 0 ? <section className="contents-section">
            <span className="eyebrow">CONTENTS</span>
            <h2>주요 목차</h2>
            <ExpandableContents items={book.tableOfContents} />
          </section> : null}

          {author || book.authorIntroduction || authorBooks.length > 0 ? <section className="book-author-section">
            <span className="eyebrow">AUTHOR</span>
            <h2>저자 소개</h2>
            <div className={`book-author-profile${author || book.authorImage ? "" : " no-portrait"}`}>
              {author ? <AuthorPortrait author={author} className="book-author-portrait" /> : book.authorImage ? <div className="author-portrait book-author-portrait"><Image src={book.authorImage} alt={`${book.authorName} 저자 사진`} fill sizes="(max-width: 560px) 180px, 240px" /></div> : null}
              <div className="book-author-copy">
                <h3>{book.authorName}</h3>
                {(author?.bio || book.authorIntroduction) ? (author?.bio || book.authorIntroduction).split(/\n{2,}/).map((paragraph, index) => <p key={index}>{paragraph}</p>) : null}
                {author && <Link className="text-link" href={`/authors/${book.authorSlug}`}>저자 상세페이지 <span>→</span></Link>}
              </div>
            </div>
            {authorBooks.length > 0 && <div className="author-other-books"><strong>{book.authorName} 저자의 다른 도서</strong><div>{authorBooks.map((item) => <Link href={`/books/${item.slug}`} key={item.slug}>{item.title}<span>→</span></Link>)}</div></div>}
          </section> : null}
        </div>
      </article>

      {related.length > 0 && (
        <section className="section shell related">
          <span className="eyebrow">RELATED BOOKS</span>
          <h2>함께 살펴볼 책</h2>
          <p>{brandNames[book.brand]}의 책과 같은 분야의 도서를 모았습니다.</p>
          <div className="book-grid">{related.map((item) => <BookCard book={item} key={item.slug} />)}</div>
        </section>
      )}

      <section className="book-conversion-cta">
        <div className="shell">
          <div><span>FOR AUTHORS</span><h2>독자에게 오래 남을 원고를 기다립니다.</h2><p>{brandNames[book.brand]}에 어울리는 원고가 있다면 출간 방향을 함께 살펴보세요.</p></div>
          <div><Link className="button button-paper" href={`/submission?brand=${book.brand}#application-form`}>원고 투고 안내</Link><Link className="text-link light" href="/submission?type=publishing-consultation#consultation-paths">출판 상담 <span>→</span></Link></div>
        </div>
      </section>

      {purchaseStores.length > 0 && <div className="mobile-purchase-cta"><span>{book.title}</span><a href={purchaseStores[0].url} target="_blank" rel="noopener noreferrer">{purchaseStores[0].label} 구매하기</a></div>}
    </div>
  );
}
