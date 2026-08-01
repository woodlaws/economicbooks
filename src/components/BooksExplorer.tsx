"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { brands } from "@/data/brands";
import { publicBooks, brandNames, type BrandSlug } from "@/data/books";
import { BookCard } from "./BookCard";

const categories = ["전체", ...Array.from(new Set(brands.flatMap((brand) => brand.categories)))];
const brandOptions: { value: "all" | BrandSlug; label: string }[] = [
  { value: "all", label: "전체" },
  ...Object.entries(brandNames).map(([value, label]) => ({ value: value as BrandSlug, label })),
];
const brandAliases: Record<string, BrandSlug> = {
  economicbooks: "economic-books",
  amazonbooks: "amazon-books",
  jibsajae: "jipsajae",
};

function normalizeBrand(value: string | null): "all" | BrandSlug {
  if (!value || value === "all") return "all";
  const normalized = brandAliases[value] ?? value;
  return normalized in brandNames ? normalized as BrandSlug : "all";
}

export function BooksExplorer() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const query = searchParams.get("q") ?? "";
  const brand = normalizeBrand(searchParams.get("brand"));
  const requestedCategory = searchParams.get("category") ?? "전체";
  const category = categories.includes(requestedCategory) ? requestedCategory : "전체";
  const sort = searchParams.get("sort") === "title" ? "title" : "latest";

  const updateFilters = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "all" || value === "전체" || (key === "sort" && value === "latest")) params.delete(key);
      else params.set(key, value);
    }
    const next = params.toString();
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => publicBooks.filter((book) => {
    const haystack = [book.title, book.subtitle, book.authorName, brandNames[book.brand], book.category, ...(book.keywords ?? [])].join(" ").toLowerCase();
    return (!query.trim() || haystack.includes(query.trim().toLowerCase()))
      && (brand === "all" || book.brand === brand)
      && (category === "전체" || book.category === category);
  }).sort((a, b) => sort === "title"
    ? a.title.localeCompare(b.title, "ko")
    : (b.publishedAt.match(/^\d/) ? b.publishedAt : "").localeCompare(a.publishedAt.match(/^\d/) ? a.publishedAt : "")), [query, brand, category, sort]);

  const hasFilters = Boolean(query || brand !== "all" || category !== "전체" || sort !== "latest");
  const resetFilters = () => router.replace(pathname, { scroll: false });

  return <div className="explorer">
    <div className="search-row">
      <label htmlFor="book-search">도서 검색</label>
      <input id="book-search" type="search" value={query} onChange={(event) => updateFilters({ q: event.target.value })} placeholder="제목, 저자, 브랜드, 분야, 키워드" />
      <select aria-label="도서 정렬" value={sort} onChange={(event) => updateFilters({ sort: event.target.value })}><option value="latest">최신순</option><option value="title">제목순</option></select>
    </div>
    <fieldset className="filter-group"><legend>브랜드</legend>{brandOptions.map((item) => <button type="button" className={brand === item.value ? "selected" : ""} aria-pressed={brand === item.value} onClick={() => updateFilters({ brand: item.value })} key={item.value}>{item.label}</button>)}</fieldset>
    <fieldset className="filter-group"><legend>분야</legend>{categories.map((item) => <button type="button" className={category === item ? "selected" : ""} aria-pressed={category === item} onClick={() => updateFilters({ category: item })} key={item}>{item}</button>)}</fieldset>
    <div className="result-summary"><p className="result-count">공개 도서 {filtered.length}권</p>{hasFilters && <button type="button" className="filter-reset" onClick={resetFilters}>검색·필터 초기화</button>}</div>
    {filtered.length ? <div className="book-grid">{filtered.map((book) => <BookCard book={book} key={book.slug} />)}</div> : hasFilters ? (
      <div className="empty-state"><strong>조건에 맞는 공개 도서가 없습니다.</strong><p>검색어 또는 필터를 바꾸거나 전체 도서를 확인해 주세요.</p><button type="button" className="button button-outline" onClick={resetFilters}>전체 도서 보기</button></div>
    ) : (
      <div className="catalog-ready-state">
        <div className="catalog-ready-copy"><span className="eyebrow">CATALOG UPDATE</span><h2>도서 자료를 확인하고 있습니다.</h2><p>현재 등록된 12권은 내부 교체용 SAMPLE이라 공개하지 않습니다. 실제 도서명·저자·출간일·표지와 판매처가 검증되면 이 화면과 상세페이지, sitemap에 자동 반영됩니다.</p></div>
        <div className="catalog-ready-grid">{brands.map((item) => <Link href={`/brands/${item.slug}`} className={`brand-${item.color}`} key={item.slug}><small>{item.english}</small><strong>{item.name}</strong><span>{item.fields}</span><em>브랜드 소개 보기 →</em></Link>)}</div>
      </div>
    )}
  </div>;
}
