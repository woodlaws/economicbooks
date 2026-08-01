import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicAuthors } from "@/data/authors";
import { publicBooks } from "@/data/books";
import { BookCard } from "@/components/BookCard";
import { Breadcrumb, JsonLd } from "@/components/Editorial";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { createPageMetadata } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publicAuthors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = publicAuthors.find((item) => item.slug === slug);
  return author ? createPageMetadata(author.name, author.bio, `/authors/${author.slug}`) : {};
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = publicAuthors.find((item) => item.slug === slug);
  if (!author) notFound();
  const authorBooks = publicBooks.filter((book) => book.authorSlug === author.slug);

  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: author.name, description: author.bio }} />
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "저자", href: "/authors" }, { label: author.name }]} /></div>
    <section className="author-detail shell">
      <AuthorPortrait author={author} className="author-detail-portrait" />
      <div><span className="eyebrow">AUTHOR</span><h1>{author.name}</h1><h2>{author.role}</h2><p>{author.bio}</p></div>
    </section>
    <section className="section shell">
      <h2 className="standalone-title">출간 도서</h2>
      {authorBooks.length > 0 ? <div className="book-grid">{authorBooks.map((book) => <BookCard book={book} key={book.slug} />)}</div> : <div className="empty-state"><strong>연결된 출간 도서를 확인하고 있습니다.</strong></div>}
    </section>
  </>;
}
