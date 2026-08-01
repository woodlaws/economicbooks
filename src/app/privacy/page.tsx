import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, PageHero } from "@/components/Editorial";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = { ...createPageMetadata("개인정보처리방침", "이코노믹북스 홈페이지의 현재 개인정보 처리 범위를 안내합니다.", "/privacy"), robots: { index: false, follow: true } };
export default function PrivacyPage() { return <><div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "개인정보처리방침" }]} /></div><PageHero eyebrow="PRIVACY" title="개인정보처리방침" description="온라인 접수 채널 운영 전 개인정보 처리 기준을 안내합니다." /><section className="policy-page shell"><h2>현재 홈페이지의 개인정보 처리</h2><p>현재 홈페이지는 회원가입, 결제, 원고 파일 업로드 기능을 운영하지 않으며 문의 양식의 입력 내용을 서버로 전송하거나 저장하지 않습니다.</p><p>온라인 접수 채널을 연결하기 전 수집 항목, 이용 목적, 보유 기간, 처리 책임자와 파기 절차를 확정하고 이 방침에 공개합니다.</p><p>접수 채널이 마련되기 전에는 홈페이지에 이름, 연락처, 원고 파일 등 개인정보를 제출하지 마세요.</p><Link href="/submission" className="button button-outline">원고 투고 안내 확인</Link></section></>; }
