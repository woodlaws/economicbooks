import Image from "next/image";
import type { Book } from "@/data/books";

export function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  if (book.coverImage) {
    return <div className={`book-cover image-cover ${large ? "cover-large" : ""}`}><Image src={book.coverImage} alt={`${book.title} ${book.authorName} 도서 표지`} fill sizes={large ? "(max-width: 820px) 80vw, 430px" : "(max-width: 560px) 46vw, (max-width: 1100px) 30vw, 22vw"} priority={large} /></div>;
  }
  return (
    <div className={`book-cover cover-${book.coverTone} ${large ? "cover-large" : ""}`} role="img" aria-label={`${book.title} ${book.authorName} 도서 표지`}>
      <span className="cover-mark">{book.sample ? "SAMPLE COVER" : "ECONOMIC BOOKS"}</span>
      <div><small>{book.subtitle}</small><strong>{book.title}</strong></div>
      <span className="cover-author">{book.authorName}</span>
    </div>
  );
}
