import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = { ...createPageMetadata("홈페이지 이용 안내", "이코노믹북스 홈페이지에서 현재 제공하는 정보와 기능의 범위를 안내합니다.", "/terms"), robots: { index: false, follow: true } };
export default function TermsPage() { return <><div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "이용약관" }]} /></div><PageHero eyebrow="TERMS" title="홈페이지 이용 안내" description="현재 제공되는 홈페이지 정보와 기능의 범위를 안내합니다." /><section className="policy-page shell"><h2>서비스 이용 범위</h2><p>이 홈페이지는 출판 브랜드, 도서, 저자, 원고 투고와 출판 상담 정보를 제공합니다. 현재 회원가입, 결제, 온라인 원고 접수 기능은 운영하지 않습니다.</p><p>도서·저자·소식은 공식 자료가 확인된 내용만 공개하며, 외부 판매처 이용에는 해당 판매처의 정책이 적용됩니다.</p><p>온라인 서비스 범위가 확대되면 이용 조건과 책임, 게시물 정책을 반영한 약관을 이 페이지에 공개합니다.</p><Link href="/" className="button button-outline">홈으로 돌아가기</Link></section></>; }
