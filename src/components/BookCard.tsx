import Link from "next/link";
import { BookCover } from "./BookCover";
import { brandNames, getBookPurchaseStores, type Book } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  const purchaseStore = getBookPurchaseStores(book)[0];

  return (
    <article className="book-card">
      <Link href={`/books/${book.slug}`} className="book-card-main">
        <BookCover book={book} />
        <div className="book-card-copy"><span>{brandNames[book.brand]} · {book.category}</span><h3>{book.title}</h3><p>{book.authorName}</p><p>{book.publisher} · {book.publishedAt.replaceAll("-", ".")}</p><p className="book-card-description">{book.description}</p><strong className="book-card-detail">도서 상세 보기 <span aria-hidden="true">→</span></strong></div>
      </Link>
      {purchaseStore && <a className="book-card-purchase" href={purchaseStore.url} target="_blank" rel="noopener noreferrer">{purchaseStore.label}에서 보기 <span aria-hidden="true">↗</span></a>}
    </article>
  );
}
