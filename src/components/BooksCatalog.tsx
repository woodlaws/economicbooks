import Link from "next/link";
import { BookCard } from "./BookCard";
import { brands } from "@/data/brands";
import { publicBooks, type BrandSlug, type BookSectionType } from "@/data/books";

const anchorIds: Record<BrandSlug, string> = {
  "economic-books": "economicbooks",
  "amazon-books": "amazonbooks",
  jipsajae: "jibsajae",
};

const sectionLabels: Record<Exclude<BookSectionType, "archive">, { eyebrow: string; title: string }> = {
  latest: { eyebrow: "LATEST RELEASES", title: "최근 출간 도서" },
  popular: { eyebrow: "SELECTED BOOKS", title: "대표 도서" },
};

export function BooksCatalog() {
  return (
    <div className="books-catalog" id="books-catalog">
      <nav className="books-brand-nav shell" aria-label="출판 브랜드별 도서 이동">
        <a href="#books-catalog">전체</a>
        {brands.map((brand) => <a href={`#${anchorIds[brand.slug]}`} key={brand.slug}>{brand.name}</a>)}
      </nav>

      {brands.map((brand, index) => {
        const brandBooks = publicBooks.filter((book) => book.brand === brand.slug);
        return (
          <section className={`catalog-brand catalog-brand-${brand.color}`} id={anchorIds[brand.slug]} key={brand.slug}>
            <div className="shell">
              <header className="catalog-brand-header">
                <div><span>0{index + 1} / 03</span><small>{brand.english}</small></div>
                <div><h2>{brand.name}</h2><p>{brand.description}</p><strong>{brand.fields}</strong></div>
                <Link href={`/brands/${brand.slug}`}>브랜드 소개 <span aria-hidden="true">→</span></Link>
              </header>

              {(["latest", "popular"] as const).map((sectionType) => {
                const sectionBooks = brandBooks.filter((book) => book.sectionType === sectionType).slice(0, 4);
                return (
                  <div className="catalog-shelf" key={sectionType}>
                    <div className="catalog-shelf-heading">
                      <span className="eyebrow">{sectionLabels[sectionType].eyebrow}</span>
                      <h3>{sectionLabels[sectionType].title}</h3>
                    </div>
                    <div className="book-grid">{sectionBooks.map((book) => <BookCard book={book} key={book.slug} />)}</div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
