import Link from "next/link";
import { siteInfo } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main shell">
        <div><div className="footer-wordmark">ECONOMIC BOOKS</div><p>좋은 책은, 오래 남습니다.</p></div>
        <div><strong>브랜드</strong><Link href="/brands/economic-books">이코노믹북스</Link><Link href="/brands/amazon-books">아마존북스</Link><Link href="/brands/jipsajae">집사재</Link></div>
        <div><strong>안내</strong><Link href="/books">출간 도서</Link><Link href="/news">출판 소식</Link><Link href="/about">출판사 소개</Link><Link href="/submission" className="footer-submission">원고 투고</Link><Link href="/submission?type=publishing-consultation#consultation-paths">출판 상담</Link><Link href="/contact">일반 문의</Link></div>
        <div><strong>출판사 정보</strong><span>{siteInfo.publisherName}</span><span>대표 {siteInfo.representativeName}</span>{siteInfo.address && <span>주소: {siteInfo.address}</span>}{siteInfo.phone && <a href={`tel:${siteInfo.phone}`}>전화: {siteInfo.phone}</a>}{siteInfo.email && <a href={`mailto:${siteInfo.email}`}>이메일: {siteInfo.email}</a>}</div>
      </div>
      <div className="footer-bottom shell"><span>© ECONOMIC BOOKS.</span><div><Link href="/privacy">개인정보처리방침</Link><Link href="/terms">이용약관</Link></div></div>
    </footer>
  );
}
