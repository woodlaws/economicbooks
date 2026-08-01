"use client";

import { useState } from "react";
import Link from "next/link";
import { newsCategories, type NewsConnectionStatus, type NewsPost } from "@/data/news";
import { NewsCard } from "./NewsCard";

export function NewsFilter({ posts, status }: { posts: NewsPost[]; status: NewsConnectionStatus }) {
  const [filter, setFilter] = useState<(typeof newsCategories)[number]>("전체");
  const filtered = posts.filter((post) => filter === "전체" || post.category === filter);
  const pinned = filtered.filter((post) => post.pinned);
  const regular = filtered.filter((post) => !post.pinned);

  return <div className="notion-news-explorer">
    <fieldset className="filter-group news-filters"><legend>카테고리</legend>{newsCategories.map((item) => <button type="button" className={filter === item ? "selected" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)} key={item}>{item}</button>)}</fieldset>

    {pinned.length > 0 && <section className="pinned-news" aria-labelledby="pinned-news-title"><div className="news-section-label"><span className="eyebrow">PINNED NEWS</span><h2 id="pinned-news-title">주요 소식</h2></div><div className="pinned-news-grid">{pinned.map((post) => <NewsCard post={post} featured key={post.id} />)}</div></section>}

    {regular.length > 0 && <section className="news-catalog" aria-labelledby="news-catalog-title"><div className="news-section-label"><span className="eyebrow">LATEST NEWS</span><h2 id="news-catalog-title">최근 소식</h2><p>{filter === "전체" ? "세 브랜드의 새로운 이야기를 전합니다." : `${filter} 카테고리의 소식입니다.`}</p></div><div className="notion-news-grid">{regular.map((post) => <NewsCard post={post} key={post.id} />)}</div></section>}

    {filtered.length === 0 && <div className={`news-empty-state${status === "error" ? " is-error" : ""}`}>
      <span className="eyebrow">NEWS UPDATE</span>
      <h2>{status === "error" ? "출판 소식을 불러오는 중 문제가 발생했습니다" : filter === "전체" ? "출판 소식을 준비하고 있습니다" : `${filter} 소식을 준비하고 있습니다`}</h2>
      <p>{status === "error" ? "잠시 후 다시 방문해 주세요. 다른 페이지는 정상적으로 이용할 수 있습니다." : "이코노믹북스, 아마존북스, 집사재의 공지사항과 신간 소식은 노션 데이터베이스 연결 후 순차적으로 업데이트됩니다."}</p>
      <div><Link href="/books" className="button button-dark">도서 보러가기</Link><Link href="/contact" className="button button-outline">출판사 문의하기</Link></div>
    </div>}
  </div>;
}
