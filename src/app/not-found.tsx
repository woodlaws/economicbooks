import Link from "next/link";
export default function NotFound() { return <section className="not-found shell"><span>404</span><h1>페이지를 찾을 수 없습니다.</h1><p>주소가 변경되었거나 존재하지 않는 페이지입니다.</p><div><Link href="/" className="button button-dark">홈으로 가기</Link><Link href="/books" className="button button-outline">도서 둘러보기</Link></div></section>; }
