import type { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/data/brands";
import { publicBooks } from "@/data/books";
import { BookCover } from "@/components/BookCover";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata("브랜드", "하나의 출판 철학 아래 운영되는 이코노믹북스, 아마존북스, 집사재를 소개합니다.", "/brands");
export default function BrandsPage() { return <><div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드" }]} /></div><PageHero eyebrow="OUR IMPRINTS" title="다른 시선, 같은 진심" description="세 브랜드는 각자의 독자와 분야를 바라보며, 오래 남을 콘텐츠를 만드는 하나의 기준을 공유합니다." /><section className="section shell brand-editorial-list">{brands.map((brand, index) => { const book = publicBooks.find((item) => item.brand === brand.slug); return <Link href={`/brands/${brand.slug}`} className={`brand-editorial brand-${brand.color}`} key={brand.slug}><div><span>0{index + 1} / 03</span><small>{brand.english}</small><h2>{brand.name}</h2><h3>{brand.statement}</h3><p>{brand.description}</p><b>{brand.fields}</b></div>{book ? <BookCover book={book} /> : <div className="brand-catalog-mark" aria-label={`${brand.name} 대표 도서 준비 중`}><small>{brand.english}</small><strong>BOOKS<br />COMING<br />SOON</strong></div>}</Link>; })}</section></>; }
