import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brands } from "@/data/brands";
import { brandBooks } from "@/data/brandBooks";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata(
  "브랜드",
  "이코노믹북스, 아마존북스, 집사재의 출판 철학과 브랜드별 대표 도서를 소개합니다.",
  "/brands",
);

const brandKeys = {
  "economic-books": "economicbooks",
  "amazon-books": "amazonbooks",
  jipsajae: "jibsajae",
} as const;

const bookHeadings = {
  "economic-books": "비즈니스와 마케팅 현장에서 바로 써먹을 수 있는 책들",
  "amazon-books": "삶과 배움, 오늘의 이야기를 독자 가까이에 전하는 책들",
  jipsajae: "인문과 교양, 깊이 있는 사유를 담은 책들",
} as const;

const bookAnchors = {
  "economic-books": "economicbooks",
  "amazon-books": "amazonbooks",
  jipsajae: "jibsajae",
} as const;

export default function BrandsPage() {
  return (
    <>
      <div className="shell">
        <Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드" }]} />
      </div>
      <PageHero
        eyebrow="OUR IMPRINTS"
        title="다른 시선, 같은 진심"
        description="세 브랜드는 각자의 독자와 분야를 바라보며, 오래 남을 콘텐츠를 만드는 하나의 기준을 공유합니다."
      />
      <section className="section shell brand-editorial-list" aria-label="출판 브랜드와 대표 도서">
        {brands.map((brand, index) => {
          const curatedBooks = brandBooks.filter((book) => book.brand === brandKeys[brand.slug]);
          return (
            <article className={`brand-editorial brand-${brand.color}`} key={brand.slug}>
              <div className="brand-editorial-copy">
                <span>0{index + 1} / 03</span>
                <small>{brand.english}</small>
                <h2>{brand.name}</h2>
                <h3>{brand.statement}</h3>
                <p>{brand.description}</p>
                <b>{brand.fields}</b>
                <Link href={`/brands/${brand.slug}`} className="brand-detail-link">
                  {brand.name} 소개 보기 <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="brand-books-showcase">
                <header>
                  <div>
                    <small>REPRESENTATIVE BOOKS</small>
                    <h3>{brand.name} 대표 도서</h3>
                  </div>
                  <p>{bookHeadings[brand.slug]}</p>
                </header>
                <div className="brand-books-grid">
                  {curatedBooks.map((book) => (
                    <article className="brand-book-mini" key={book.id}>
                      <a href={book.yes24Url} target="_blank" rel="noopener noreferrer" className="brand-book-cover" aria-label={`${book.title} 예스24에서 보기`}>
                        <Image src={book.coverImage} alt={`${book.title} 도서 표지`} fill sizes="(max-width: 560px) 38vw, (max-width: 1024px) 22vw, 150px" />
                      </a>
                      <div>
                        <h4>{book.title}</h4>
                        <p>{book.author}</p>
                        <time dateTime={book.publishedDate}>{book.publishedDate.replaceAll("-", ".")}</time>
                      </div>
                      <a href={book.yes24Url} target="_blank" rel="noopener noreferrer" className="brand-book-store-link">
                        예스24에서 보기 <span aria-hidden="true">↗</span>
                      </a>
                    </article>
                  ))}
                </div>
                <Link href={`/books#${bookAnchors[brand.slug]}`} className="brand-books-more">
                  {brand.name} 도서 더 보기 <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
