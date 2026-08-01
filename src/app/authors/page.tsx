import type { Metadata } from "next";
import Link from "next/link";
import { publicAuthors } from "@/data/authors";
import { publicBooks } from "@/data/books";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata("저자", "이코노믹북스 출판 그룹의 공식 저자와 출간 도서를 소개하는 페이지입니다.", "/authors");
export default function AuthorsPage() { return <><div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "저자" }]} /></div><PageHero eyebrow="AUTHORS" title="한 사람의 생각이 한 권의 책이 될 때" description="공식 프로필과 출간 도서가 확인된 저자를 소개합니다." /><section className="section shell author-list">{publicAuthors.length > 0 ? publicAuthors.map((author, index) => <Link href={`/authors/${author.slug}`} className="author-list-card" key={author.slug}><AuthorPortrait author={author} className={`portrait-${(index % 3) + 1}`} /><div><small>{author.role}</small><h2>{author.name}</h2><p>{author.bio}</p><strong>{publicBooks.filter((book) => book.authorSlug === author.slug).map((book) => book.title).join(" · ")}</strong></div><b>→</b></Link>) : <div className="empty-state"><strong>공식 저자 자료를 확인하고 있습니다.</strong><p>프로필과 출간 도서가 확인된 저자부터 소개합니다.</p></div>}</section></>; }
