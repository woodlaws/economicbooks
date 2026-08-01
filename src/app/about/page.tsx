import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brands } from "@/data/brands";
import { siteInfo } from "@/data/site";
import { Breadcrumb, JsonLd, PageHero } from "@/components/Editorial";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata("출판사 소개", "1995년부터 좋은 책을 만들어온 이코노믹북스와 세 임프린트의 출판 철학을 소개합니다.", "/about");

export default function AboutPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: siteInfo.publisherName, foundingDate: String(siteInfo.foundedYear), description: siteInfo.groupDescription, subOrganization: brands.map((brand) => ({ "@type": "Organization", name: brand.name, description: brand.description })) }} />
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "출판사 소개" }]} /></div>
    <PageHero eyebrow="SINCE 1995" title="좋은 책은, 오래 남습니다" description="이코노믹북스는 사람의 생각과 세상의 시간을 책으로 잇고, 이코노믹북스·아마존북스·집사재 세 임프린트를 하나의 출판 철학 아래 운영합니다." />

    <section className="about-heritage shell"><div className="heritage-number"><small>SINCE</small><strong>1995</strong><span>30+ YEARS OF PUBLISHING</span></div><div><span className="eyebrow">OUR HERITAGE</span><h2>한 권을 오래 만드는 태도</h2><p>1995년부터 이어온 시간은 책을 빨리 만드는 방법보다 어떤 이야기가 독자의 삶에 오래 남는지를 묻는 시간이었습니다.</p><p>확인된 사실을 정직하게 전하고, 저자의 생각이 가장 정확한 형태로 독자에게 닿도록 기획과 편집의 과정을 쌓아갑니다.</p></div></section>

    <section className="publisher-profile shell" aria-labelledby="publisher-heading">
      <div className="publisher-profile-copy">
        <span className="eyebrow">PUBLISHER</span>
        <h2 id="publisher-heading">유창언 대표</h2>
        <blockquote>“좋은 책은 오래 남습니다.”</blockquote>
        <p>독자에게 오래 남는 책을 만들기 위해 출판의 본질을 지켜갑니다. 이코노믹북스는 사람과 세상을 연결하는 콘텐츠를 고민합니다.</p>
        <strong>이코노믹북스 대표 유창언</strong>
      </div>
      <figure className="publisher-portrait">
        <div>
          <Image src="/images/about/yuchangeon-ceo.png" alt="이코노믹북스 유창언 대표" width={1084} height={1451} sizes="(max-width: 820px) 88vw, 520px" loading="eager" />
        </div>
        <figcaption>책과 사람을 잇는 출판의 시간을 이어갑니다.</figcaption>
      </figure>
    </section>

    <section className="about-manifesto"><div className="shell"><span>OUR PHILOSOPHY</span><blockquote>“한 사람의 오래된 질문이<br />또 다른 사람의 내일에 닿도록.”</blockquote><div><h2>출판 철학</h2><p>좋은 콘텐츠를 발견하고, 정성껏 다듬고, 필요한 독자에게 정확히 연결합니다. 분야는 달라도 세 임프린트가 공유하는 기준입니다.</p></div></div></section>

    <section className="section shell imprint-relationship"><span className="eyebrow">ONE PUBLISHER, THREE IMPRINTS</span><h2 className="standalone-title">하나의 출판사, 세 개의 전문적인 시선</h2><p className="relationship-lead">세 브랜드는 별개의 회사가 아니라 독자와 출간 분야에 따라 전문성을 나눈 이코노믹북스 출판 그룹의 임프린트입니다.</p><div className="brand-grid compact">{brands.map((brand) => <Link href={`/brands/${brand.slug}`} className={`brand-card brand-${brand.color}`} key={brand.slug}><div><small>{brand.english}</small><h3>{brand.name}</h3><p>{brand.statement}</p><span>{brand.fields}</span></div><b>↗</b></Link>)}</div></section>

    <section className="timeline"><div className="shell"><span className="eyebrow">HISTORY</span><h2>1995년부터 지금까지</h2><div className="timeline-row"><strong>1995</strong><p>이코노믹북스 출판 시작</p></div><div className="timeline-row"><strong>현재</strong><p>이코노믹북스·아마존북스·집사재 세 임프린트 운영</p></div><div className="timeline-row muted"><strong>다음 기록</strong><p>주요 연혁은 공식 자료 확인 후 순서대로 공개합니다.</p></div></div></section>

    <section className="publishing-process shell"><div><span className="eyebrow">HOW WE PUBLISH</span><h2>한 권이 독자를 만나기까지</h2><p>좋은 원고의 가능성을 발견하고, 독자에게 닿는 완성도를 함께 만듭니다.</p></div><ol><li><b>01</b><span><strong>발견</strong>원고와 기획의 가능성을 살핍니다.</span></li><li><b>02</b><span><strong>기획</strong>독자와 시장, 책의 방향을 정합니다.</span></li><li><b>03</b><span><strong>편집</strong>저자의 목소리를 선명하게 다듬습니다.</span></li><li><b>04</b><span><strong>디자인</strong>내용에 가장 어울리는 형태를 만듭니다.</span></li><li><b>05</b><span><strong>연결</strong>책이 필요한 독자에게 소개합니다.</span></li></ol></section>

    <section className="company-info shell"><div><span className="eyebrow">COMPANY INFORMATION</span><h2>출판사 기본정보</h2></div><dl><div><dt>출판사</dt><dd>{siteInfo.publisherName}</dd></div><div><dt>대표</dt><dd>{siteInfo.representativeName}</dd></div><div><dt>설립</dt><dd>{siteInfo.foundedYear}년</dd></div>{siteInfo.address && <div><dt>주소</dt><dd>{siteInfo.address}</dd></div>}{siteInfo.phone && <div><dt>전화</dt><dd><a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a></dd></div>}{siteInfo.email && <div><dt>이메일</dt><dd><a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></dd></div>}</dl></section>

    <section className="about-contact shell"><div><span className="eyebrow">START A CONVERSATION</span><h2>책이 될 이야기를 기다립니다.</h2><p>원고 투고와 출판 상담을 통해 새로운 책의 가능성을 함께 찾아보세요.</p></div><div><Link className="button button-dark" href="/submission">원고 투고 안내</Link><Link className="button button-outline" href="/submission?type=publishing-consultation#consultation-paths">출판 상담 문의</Link></div></section>
  </>;
}
