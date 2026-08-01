import Link from "next/link";
import { BookCover } from "./BookCover";
import { brandNames, getBookPurchaseStores, type Book } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  const purchaseStore = getBookPurchaseStores(book)[0];

  return (
    <article className="book-card">
      <Link href={`/books/${book.slug}`} className="book-card-main">
        <BookCover book={book} />
        <div className="book-card-copy"><span>{brandNames[book.brand]} · {book.category}</span><h3>{book.title}</h3><p>{book.authorName} · {book.publishedAt.includes("-") ? book.publishedAt.replaceAll("-", ".") : book.publishedAt}</p><p className="book-card-description">{book.description}</p><strong className="book-card-detail">자세히 보기 <span aria-hidden="true">→</span></strong>{book.sample && <em className="sample-badge">SAMPLE · 자료 교체 필요</em>}</div>
      </Link>
      {purchaseStore && <a className="book-card-purchase" href={purchaseStore.url} target="_blank" rel="noopener noreferrer">{purchaseStore.label} 구매 <span aria-hidden="true">↗</span></a>}
    </article>
  );
}
