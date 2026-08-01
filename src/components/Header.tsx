"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/books", label: "출간 도서" },
  { href: "/brands", label: "브랜드", dropdown: true },
  { href: "/authors", label: "저자" },
  { href: "/about", label: "출판사 소개" },
  { href: "/news", label: "출판 소식" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="이코노믹북스 홈">
          <span>ECONOMIC BOOKS</span>
          <small>이코노믹북스</small>
        </Link>
        <nav className="desktop-nav" aria-label="주요 메뉴">
          {nav.map((item) => (
            <div className="nav-item" key={item.href}>
              <Link href={item.href} className={pathname.startsWith(item.href) ? "active" : ""}>{item.label}</Link>
              {item.dropdown && (
                <div className="brand-dropdown">
                  <Link href="/brands/economic-books">이코노믹북스</Link>
                  <Link href="/brands/amazon-books">아마존북스</Link>
                  <Link href="/brands/jipsajae">집사재</Link>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="/submission?type=publishing-consultation#consultation-paths" className="header-consult-link">출판 상담</Link>
          <Link href="/submission" className="button button-outline header-cta">원고 투고</Link>
          <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? "모바일 메뉴 닫기" : "모바일 메뉴 열기"} aria-expanded={open} aria-controls="mobile-navigation"><span /><span /><span /></button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="모바일 메뉴">
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <div className="mobile-brands"><Link href="/brands/economic-books">이코노믹북스</Link><Link href="/brands/amazon-books">아마존북스</Link><Link href="/brands/jipsajae">집사재</Link></div>
          <Link href="/submission" className="button button-dark">원고 투고</Link>
          <Link href="/submission?type=publishing-consultation#consultation-paths" className="mobile-consult-link">출판 상담</Link>
        </nav>
      )}
    </header>
  );
}
