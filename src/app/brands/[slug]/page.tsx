import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brands } from "@/data/brands";
import { publicBooks } from "@/data/books";
import { publicAuthors } from "@/data/authors";
import { publishingProcess } from "@/data/submission";
import { BookCard } from "@/components/BookCard";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { Breadcrumb, JsonLd } from "@/components/Editorial";
import { createPageMetadata, siteUrl } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return brands.map((brand) => ({ slug: brand.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return {};
  if (brand.slug === "economic-books") {
    const title = "이코노믹북스 | 책이 될 원고를 기다립니다";
    const description = "이코노믹북스의 출간 도서와 출간 분야를 확인하고 원고 투고 및 출판 상담을 신청해 보세요.";
    const canonical = `${siteUrl}/brands/economic-books`;
    const imageUrl = `${siteUrl}/images/brand/economicbooks-og.png`;
    const imageAlt = "이코노믹북스 도서 보기·원고 투고·출판 상담";

    return {
      title: { absolute: title },
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: "이코노믹북스",
        locale: "ko_KR",
        type: "website",
        images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [{ url: imageUrl, alt: imageAlt }],
      },
    };
  }
  const title = brand.slug === "amazon-books" ? "아마존북스 브랜드" : "집사재 출판 브랜드";
  const description = brand.slug === "amazon-books"
      ? "에세이·어학·실용 분야에서 친근하고 쓸모 있는 책으로 배움과 일상에 생기를 더하는 국내 출판 임프린트 아마존북스를 소개합니다."
      : "소설·에세이·건강 분야에서 사람의 내면과 삶의 온기를 깊이 들여다보는 국내 출판 임프린트 집사재를 소개합니다.";
  return createPageMetadata(title, description, `/brands/${brand.slug}`);
}

const economicFieldDescriptions: Record<string, string> = {
  경제: "경제 현상과 시장을 이해하는 관점을 다룹니다.",
  경영: "조직과 의사결정에 필요한 지식을 다룹니다.",
  비즈니스: "현장 경험과 사업의 문제를 구조화합니다.",
  마케팅: "브랜드와 고객을 연결하는 전략을 다룹니다.",
};

const economicFaqs = [
  { question: "어떤 분야의 원고를 검토하나요?", answer: "이코노믹북스는 경제·경영·비즈니스·마케팅 분야에서, 현장 경험과 분명한 관점으로 독자의 판단을 돕는 논픽션 원고를 중심으로 검토합니다." },
  { question: "완성된 원고만 투고할 수 있나요?", answer: "완성 원고뿐 아니라 주제와 예상 독자가 정리된 출간 기획 단계에서도 상담을 준비할 수 있습니다. 원고의 현재 단계에 따라 검토에 필요한 자료는 달라질 수 있습니다." },
  { question: "원고를 제출하면 출간이 확정되나요?", answer: "아닙니다. 원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다." },
  { question: "원고는 지금 바로 온라인으로 접수되나요?", answer: "현재 홈페이지의 원고 투고 화면은 시연용 준비 단계로, 입력 내용과 파일이 전송되거나 저장되지 않습니다. 정식 접수처가 연결되면 같은 안내 페이지에서 확인할 수 있습니다." },
  { question: "다른 출판 브랜드와 무엇이 다른가요?", answer: "이코노믹북스는 경제·경영·비즈니스·마케팅을, 아마존북스는 에세이·어학·실용을, 집사재는 소설·에세이·건강을 주요 분야로 삼습니다. 세 브랜드는 하나의 출판 철학 아래 운영되는 임프린트입니다." },
];

const amazonFieldDescriptions: Record<string, string> = {
  에세이: "일상의 경험과 생각을 친근한 언어로 나눕니다.",
  어학: "배운 표현을 생활에서 활용할 수 있도록 돕습니다.",
  실용: "오늘의 삶에 적용할 수 있는 방법과 도구를 전합니다.",
};

const amazonFaqs = [
  { question: "아마존북스는 어떤 분야의 원고를 검토하나요?", answer: "아마존북스는 에세이·어학·실용 분야에서 쉽게 읽히고 오늘의 생활에 적용할 수 있는 원고를 중심으로 검토합니다." },
  { question: "완성된 원고만 투고할 수 있나요?", answer: "완성 원고뿐 아니라 주제와 예상 독자가 정리된 출간 기획 단계에서도 상담을 준비할 수 있습니다. 원고의 현재 단계에 따라 검토에 필요한 자료는 달라질 수 있습니다." },
  { question: "원고를 제출하면 출간이 확정되나요?", answer: "아닙니다. 원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다." },
  { question: "원고는 지금 바로 온라인으로 접수되나요?", answer: "현재 홈페이지의 원고 투고 화면은 시연용 준비 단계로, 입력 내용과 파일이 전송되거나 저장되지 않습니다. 정식 접수처가 연결되면 같은 안내 페이지에서 확인할 수 있습니다." },
  { question: "이코노믹북스·집사재와 무엇이 다른가요?", answer: "아마존북스는 에세이·어학·실용을, 이코노믹북스는 경제·경영·비즈니스·마케팅을, 집사재는 소설·에세이·건강을 주요 분야로 삼습니다. 세 브랜드는 하나의 출판 철학 아래 운영되는 임프린트입니다." },
  { question: "해외 Amazon과 관련된 출판 브랜드인가요?", answer: "이 페이지의 아마존북스는 이코노믹북스 출판 그룹의 국내 출판 임프린트로 안내됩니다. 현재 확인된 프로젝트 정보에는 해외 Amazon 기업·서점·KDP와의 관계가 명시되어 있지 않아 관련 제휴 표기나 상표 요소를 사용하지 않습니다." },
];

const jipsajaeFieldDescriptions: Record<string, string> = {
  소설: "사람의 내면과 관계를 이야기의 흐름으로 깊이 들여다봅니다.",
  에세이: "구체적인 삶의 경험과 생각을 오래 머무는 문장으로 전합니다.",
  건강: "몸과 마음을 돌보는 건강과 회복의 주제를 다룹니다.",
};

const jipsajaeFaqs = [
  { question: "집사재는 어떤 분야의 원고를 검토하나요?", answer: "집사재는 소설·에세이·건강 분야에서 인간과 삶을 깊이 바라보며 독자 곁에 오래 머무는 문학·회복 원고를 중심으로 검토합니다." },
  { question: "완성된 원고만 투고할 수 있나요?", answer: "완성 원고뿐 아니라 주제와 예상 독자가 정리된 출간 기획 단계에서도 상담을 준비할 수 있습니다. 원고의 현재 단계에 따라 검토에 필요한 자료는 달라질 수 있습니다." },
  { question: "원고를 제출하면 출간이 확정되나요?", answer: "아닙니다. 원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다." },
  { question: "원고는 지금 바로 온라인으로 접수되나요?", answer: "현재 홈페이지의 원고 투고 화면은 시연용 준비 단계로, 입력 내용과 파일이 전송되거나 저장되지 않습니다. 정식 접수처가 연결되면 같은 안내 페이지에서 확인할 수 있습니다." },
  { question: "이코노믹북스·아마존북스와 무엇이 다른가요?", answer: "집사재는 소설·에세이·건강을, 이코노믹북스는 경제·경영·비즈니스·마케팅을, 아마존북스는 에세이·어학·실용을 주요 분야로 삼습니다. 세 브랜드는 하나의 출판 철학 아래 운영되는 임프린트입니다." },
];

function EconomicBooksBrandPage({ brandBooks, otherBrands }: { brandBooks: typeof publicBooks; otherBrands: typeof brands }) {
  const brand = brands.find((item) => item.slug === "economic-books")!;
  const brandAuthorSlugs = new Set(brandBooks.map((book) => book.authorSlug));
  const brandAuthors = publicAuthors.filter((author) => brandAuthorSlugs.has(author.slug));
  const submissionPath = "/submission?brand=economic-books#application-form";
  const consultationPath = "/submission?brand=economic-books&type=publishing-consultation#consultation-paths";
  const organizationId = `${siteUrl}/#organization`;

  return <div className="economic-brand-page">
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/brands/economic-books#brand`,
      name: brand.name,
      alternateName: brand.english,
      url: `${siteUrl}/brands/economic-books`,
      description: brand.description,
      parentOrganization: { "@type": "Organization", "@id": organizationId, name: brand.parentPublisher },
      knowsAbout: brand.categories,
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: economicFaqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    }} />
    {brandBooks.length > 0 && <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "이코노믹북스 도서",
      itemListElement: brandBooks.map((book, index) => ({ "@type": "ListItem", position: index + 1, url: `${siteUrl}/books/${book.slug}`, name: book.title })),
    }} />}

    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드", href: "/brands" }, { label: brand.name }]} /></div>

    <section className="economic-hero">
      <div className="shell economic-hero-grid">
        <div className="economic-hero-copy">
          <span className="eyebrow">ECONOMIC BOOKS · KNOWLEDGE IMPRINT</span>
          <p className="imprint-label">이코노믹북스 출판 그룹의 지식 전문 임프린트</p>
          <h1>경제와 비즈니스를 읽는<br />단단한 관점</h1>
          <p>{brand.description} 전문성·통찰·신뢰를 바탕으로 지식을 독자의 더 나은 판단과 연결합니다.</p>
          <strong>{brand.fields}</strong>
          <div className="economic-hero-actions">
            <Link href={submissionPath} className="button button-dark">이코노믹북스에 원고 투고하기</Link>
            <Link href={consultationPath} className="button button-outline">출판 상담 안내</Link>
          </div>
          <small>현재 온라인 접수 채널은 연결 준비 중이며, 안내 페이지에서 필요한 자료를 먼저 확인할 수 있습니다.</small>
        </div>
        <div className="economic-brand-mark" aria-label="이코노믹북스 브랜드 그래픽">
          <span>ECONOMIC BOOKS</span>
          <div aria-hidden="true"><i>專門性</i><i>INSIGHT</i><i>TRUST</i></div>
          <strong>세상을 읽는<br />단단한 관점</strong>
          <small>ECONOMY · MANAGEMENT<br />BUSINESS · MARKETING</small>
        </div>
      </div>
    </section>

    <section className="economic-intro shell">
      <div><span className="eyebrow">ABOUT THE IMPRINT</span><h2>전문가의 경험을<br />독자의 판단으로</h2></div>
      <div>
        <p>이코노믹북스는 경제·경영·비즈니스·마케팅 분야를 중심으로, 복잡한 시대를 이해하고 더 나은 선택을 돕는 지식의 책을 지향합니다.</p>
        <p>현장 경험과 분명한 관점을 독자가 이해하고 활용할 수 있는 책의 언어로 다듬습니다. 브랜드가 중요하게 여기는 기준은 전문성, 통찰, 신뢰입니다.</p>
        <dl>{brand.values.map((value, index) => <div key={value}><dt>0{index + 1}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>

    <section className="economic-fields">
      <div className="shell">
        <div className="economic-section-heading"><span className="eyebrow">PUBLISHING FIELDS</span><h2>주요 출간 분야</h2><p>브랜드 데이터에서 확인된 네 분야만 안내합니다.</p></div>
        <div className="economic-field-grid">{brand.categories.map((category, index) => <article key={category}><span>0{index + 1}</span><h3>{category}</h3><p>{economicFieldDescriptions[category]}</p></article>)}</div>
      </div>
    </section>

    {brandBooks.length > 0 && <section className="section shell"><div className="section-heading"><span className="eyebrow">REPRESENTATIVE BOOKS</span><div><h2>이코노믹북스의 책</h2><Link href="/books?brand=economic-books">도서 전체 보기 <span aria-hidden="true">→</span></Link></div></div><div className="book-grid">{brandBooks.slice(0, 8).map((book) => <BookCard book={book} key={book.slug} />)}</div></section>}

    {brandAuthors.length > 0 && <section className="section shell economic-authors"><div className="economic-section-heading"><span className="eyebrow">AUTHORS</span><h2>이코노믹북스의 저자</h2></div><div className="author-grid">{brandAuthors.map((author) => <Link href={`/authors/${author.slug}`} className="author-card" key={author.slug}><AuthorPortrait author={author} /><small>{author.role}</small><h3>{author.name}</h3><p>{author.bio}</p></Link>)}</div></section>}

    <section className="economic-fit shell">
      <article><span className="eyebrow">FOR READERS</span><h2>이런 독자에게<br />권합니다</h2><ul><li>경제와 시장의 변화를 이해할 관점이 필요한 독자</li><li>조직과 사업의 의사결정을 더 단단하게 만들고 싶은 독자</li><li>현장 경험을 체계적인 지식으로 배우고 싶은 독자</li><li>브랜드와 고객을 연결하는 전략을 탐색하는 독자</li></ul><small>브랜드의 확인된 출간 분야와 지향점에서 도출한 독자 안내입니다.</small></article>
      <article><span className="eyebrow">FOR AUTHORS</span><h2>이런 원고를<br />찾습니다</h2><p>{brand.manuscriptFit}</p><ul><li>저자의 전문성과 현장 경험이 분명한 원고</li><li>특정 독자의 판단과 문제 해결을 돕는 원고</li><li>전문 지식을 이해하기 쉬운 언어로 설명한 원고</li><li>독자가 적용할 관점이나 방법이 담긴 원고</li></ul><Link href={submissionPath} className="text-link">원고 투고 준비하기 <span aria-hidden="true">→</span></Link></article>
    </section>

    <section className="economic-direction">
      <div className="shell"><div className="economic-section-heading"><span className="eyebrow">EDITORIAL DIRECTION</span><h2>이코노믹북스의 출간 방향</h2></div><div className="economic-principles">{[
        ["전문성", "저자의 지식과 현장 경험이 책의 근거가 되도록 살핍니다."],
        ["통찰", "정보의 나열보다 독자가 세상을 해석할 관점을 중요하게 봅니다."],
        ["신뢰", "확인 가능한 내용과 책임 있는 표현으로 오래 참고할 책을 지향합니다."],
      ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
    </section>

    <section className="economic-process shell">
      <div><span className="eyebrow">PUBLISHING PROCESS</span><h2>원고 검토부터<br />출간까지</h2><p>원고와 출간 기획의 내용에 따라 과정과 방식은 달라질 수 있습니다.</p></div>
      <ol>{publishingProcess.map(([title, description], index) => <li key={title}><b>{String(index + 1).padStart(2, "0")}</b><span><strong>{title}</strong><small>{description}</small></span></li>)}</ol>
      <p className="economic-process-notice">원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다.</p>
    </section>

    <section className="economic-mid-cta"><div className="shell"><div><span className="eyebrow">START A CONVERSATION</span><h2>지금 단계에 맞는 출판 방향을 확인해 보세요.</h2><p>원고의 주제, 예상 독자, 집필 상태와 출간 목적을 정리하면 상담 준비가 한결 선명해집니다.</p></div><Link href={consultationPath} className="button button-paper">출판 상담 안내 보기</Link></div></section>

    <section className="economic-faq shell">
      <div className="economic-section-heading"><span className="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>
      <div>{economicFaqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">＋</span></summary><p>{item.answer}</p></details>)}</div>
    </section>

    <section className="economic-brand-choice shell">
      <div className="economic-section-heading"><span className="eyebrow">CHOOSE YOUR IMPRINT</span><h2>원고에 맞는 브랜드 찾기</h2><p>세 브랜드는 같은 출판 그룹 안에서 서로 다른 독자와 분야를 담당합니다.</p></div>
      <div className="economic-brand-choice-grid">{[brand, ...otherBrands].map((item) => <Link href={`/brands/${item.slug}`} className={`brand-${item.color}${item.slug === brand.slug ? " current" : ""}`} aria-current={item.slug === brand.slug ? "page" : undefined} key={item.slug}><small>{item.english}</small><h3>{item.name}</h3><p>{item.statement}</p><strong>{item.fields}</strong><span>{item.slug === brand.slug ? "현재 브랜드" : "브랜드 보기 →"}</span></Link>)}</div>
    </section>

    <section className="economic-final-cta">
      <div className="shell"><span className="eyebrow">WRITE WITH ECONOMIC BOOKS</span><h2>당신의 전문성과 경험을<br />오래 남는 지식의 책으로</h2><p>이코노믹북스는 경제·경영·비즈니스·마케팅 분야에서 독자의 판단을 돕는 원고를 검토합니다.</p><div><Link href={submissionPath} className="button button-paper">이코노믹북스에 원고 투고하기</Link><Link href="/books?brand=economic-books" className="text-link light">이코노믹북스 도서 보기 <span aria-hidden="true">→</span></Link><Link href={consultationPath} className="text-link light">출판 상담 안내 <span aria-hidden="true">→</span></Link></div><small>정식 온라인 접수 채널 연결 전에는 입력 내용과 파일이 전송되지 않습니다.</small></div>
    </section>
  </div>;
}

function AmazonBooksBrandPage({ brandBooks, otherBrands }: { brandBooks: typeof publicBooks; otherBrands: typeof brands }) {
  const brand = brands.find((item) => item.slug === "amazon-books")!;
  const brandAuthorSlugs = new Set(brandBooks.map((book) => book.authorSlug));
  const brandAuthors = publicAuthors.filter((author) => brandAuthorSlugs.has(author.slug));
  const submissionPath = "/submission?brand=amazon-books#application-form";
  const consultationPath = "/submission?brand=amazon-books&type=publishing-consultation#consultation-paths";

  return <div className="amazon-brand-page">
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/brands/amazon-books#brand`,
      name: brand.name,
      alternateName: brand.english,
      url: `${siteUrl}/brands/amazon-books`,
      description: brand.description,
      parentOrganization: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: brand.parentPublisher },
      knowsAbout: brand.categories,
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: amazonFaqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    }} />
    {brandBooks.length > 0 && <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "아마존북스 도서",
      itemListElement: brandBooks.map((book, index) => ({ "@type": "ListItem", position: index + 1, url: `${siteUrl}/books/${book.slug}`, name: book.title })),
    }} />}

    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드", href: "/brands" }, { label: brand.name }]} /></div>

    <section className="amazon-hero">
      <div className="shell amazon-hero-grid">
        <div className="amazon-hero-copy">
          <span className="eyebrow">AMAZON BOOKS · EVERYDAY IMPRINT</span>
          <p className="imprint-label">이코노믹북스 출판 그룹의 국내 출판 임프린트</p>
          <h1>배움과 일상을 잇는<br />친근하고 쓸모 있는 책</h1>
          <p>{brand.description} 어렵게 느껴지는 지식과 경험을 독자가 가까이에서 활용할 수 있는 콘텐츠로 다듬습니다.</p>
          <strong>{brand.fields}</strong>
          <div className="amazon-hero-actions">
            <Link href={submissionPath} className="button amazon-button">아마존북스에 원고 투고하기</Link>
            <Link href={consultationPath} className="button amazon-button-outline">출판 상담 안내</Link>
          </div>
          <small>현재 온라인 접수 채널은 연결 준비 중이며, 안내 페이지에서 필요한 자료를 먼저 확인할 수 있습니다.</small>
        </div>
        <div className="amazon-brand-mark" aria-label="아마존북스 브랜드 그래픽">
          <span>AMAZON BOOKS</span>
          <div aria-hidden="true"><i>ESSAY</i><i>LANGUAGE</i><i>PRACTICAL</i></div>
          <strong>오늘의 삶에<br />가까운 책</strong>
          <small>POPULAR · PRACTICAL · LIVELY</small>
        </div>
      </div>
    </section>

    <section className="amazon-intro shell">
      <div><span className="eyebrow">ABOUT THE IMPRINT</span><h2>배움은 쉽게,<br />쓰임은 가까이</h2></div>
      <div>
        <p>아마존북스는 에세이·어학·실용 분야를 중심으로, 배움과 일상에 생기를 더하는 친근하고 쓸모 있는 책을 지향합니다.</p>
        <p>독자가 부담 없이 읽고 자신의 생활에 적용할 수 있도록 경험과 지식을 이해하기 쉬운 책의 언어로 연결합니다. 브랜드가 중요하게 여기는 기준은 대중성, 실용성, 활력입니다.</p>
        <dl>{brand.values.map((value, index) => <div key={value}><dt>0{index + 1}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>

    <section className="amazon-fields">
      <div className="shell">
        <div className="amazon-section-heading"><span className="eyebrow">PUBLISHING FIELDS</span><h2>주요 출간 분야</h2><p>브랜드 데이터에서 확인된 세 분야만 안내합니다.</p></div>
        <div className="amazon-field-grid">{brand.categories.map((category, index) => <article key={category}><span>0{index + 1}</span><h3>{category}</h3><p>{amazonFieldDescriptions[category]}</p></article>)}</div>
      </div>
    </section>

    {brandBooks.length > 0 && <section className="section shell"><div className="section-heading"><span className="eyebrow">REPRESENTATIVE BOOKS</span><div><h2>아마존북스의 책</h2><Link href="/books?brand=amazon-books">도서 전체 보기 <span aria-hidden="true">→</span></Link></div></div><div className="book-grid">{brandBooks.slice(0, 8).map((book) => <BookCard book={book} key={book.slug} />)}</div></section>}

    {brandAuthors.length > 0 && <section className="section shell amazon-authors"><div className="amazon-section-heading"><span className="eyebrow">AUTHORS</span><h2>아마존북스의 저자</h2></div><div className="author-grid">{brandAuthors.map((author) => <Link href={`/authors/${author.slug}`} className="author-card" key={author.slug}><AuthorPortrait author={author} /><small>{author.role}</small><h3>{author.name}</h3><p>{author.bio}</p></Link>)}</div></section>}

    <section className="amazon-fit shell">
      <article><span className="eyebrow">FOR READERS</span><h2>이런 독자에게<br />권합니다</h2><ul><li>일상의 경험과 생각을 편안한 글로 만나고 싶은 독자</li><li>배운 언어를 실제 생활에서 활용하고 싶은 독자</li><li>생활에 적용할 수 있는 구체적인 방법을 찾는 독자</li><li>부담 없이 읽으면서 새로운 활력을 얻고 싶은 독자</li></ul><small>브랜드의 확인된 출간 분야와 지향점에서 도출한 독자 안내입니다.</small></article>
      <article><span className="eyebrow">FOR AUTHORS</span><h2>이런 원고를<br />찾습니다</h2><p>{brand.manuscriptFit}</p><ul><li>일상의 경험과 생각을 쉽게 나누는 에세이 원고</li><li>언어 학습을 생활의 장면과 연결하는 교육 원고</li><li>독자가 바로 적용할 수 있는 방법이 담긴 실용 원고</li><li>예상 독자와 책이 제공할 효용이 분명한 원고</li></ul><Link href={submissionPath} className="text-link">원고 투고 준비하기 <span aria-hidden="true">→</span></Link></article>
    </section>

    <section className="amazon-direction">
      <div className="shell"><div className="amazon-section-heading"><span className="eyebrow">EDITORIAL DIRECTION</span><h2>아마존북스의 출간 방향</h2></div><div className="amazon-principles">{[
        ["대중성", "독자가 어렵지 않게 읽고 내용을 자신의 언어로 받아들일 수 있는 책을 지향합니다."],
        ["실용성", "읽은 뒤 오늘의 생활에서 활용할 수 있는 구체적인 쓰임을 중요하게 봅니다."],
        ["활력", "배움과 일상에 새로운 시도와 움직임을 더하는 콘텐츠를 찾습니다."],
      ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
    </section>

    <section className="amazon-process shell">
      <div><span className="eyebrow">PUBLISHING PROCESS</span><h2>원고 검토부터<br />출간까지</h2><p>원고와 출간 기획의 내용에 따라 과정과 방식은 달라질 수 있습니다.</p></div>
      <ol>{publishingProcess.map(([title, description], index) => <li key={title}><b>{String(index + 1).padStart(2, "0")}</b><span><strong>{title}</strong><small>{description}</small></span></li>)}</ol>
      <p className="amazon-process-notice">원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다.</p>
    </section>

    <section className="amazon-mid-cta"><div className="shell"><div><span className="eyebrow">START A CONVERSATION</span><h2>오늘의 아이디어를 독자에게 가까운 책으로</h2><p>원고의 주제, 예상 독자, 집필 상태와 출간 목적을 정리하면 아마존북스의 출간 방향과 적합성을 검토하는 데 도움이 됩니다.</p></div><Link href={consultationPath} className="button button-paper">출판 상담 안내 보기</Link></div></section>

    <section className="amazon-faq shell">
      <div className="amazon-section-heading"><span className="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>
      <div>{amazonFaqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">＋</span></summary><p>{item.answer}</p></details>)}</div>
    </section>

    <section className="amazon-brand-choice shell">
      <div className="amazon-section-heading"><span className="eyebrow">CHOOSE YOUR IMPRINT</span><h2>원고에 맞는 브랜드 찾기</h2><p>세 브랜드는 같은 출판 그룹 안에서 서로 다른 독자와 분야를 담당합니다.</p></div>
      <div className="amazon-brand-choice-grid">{[brand, ...otherBrands].map((item) => <Link href={`/brands/${item.slug}`} className={`brand-${item.color}${item.slug === brand.slug ? " current" : ""}`} aria-current={item.slug === brand.slug ? "page" : undefined} key={item.slug}><small>{item.english}</small><h3>{item.name}</h3><p>{item.statement}</p><strong>{item.fields}</strong><span>{item.slug === brand.slug ? "현재 브랜드" : "브랜드 보기 →"}</span></Link>)}</div>
    </section>

    <section className="amazon-final-cta">
      <div className="shell"><span className="eyebrow">WRITE WITH AMAZON BOOKS</span><h2>당신의 경험과 아이디어를<br />오늘의 삶에 가까운 책으로</h2><p>아마존북스는 에세이·어학·실용 분야에서 쉽게 읽히고 생활에 적용할 수 있는 원고를 검토합니다.</p><div><Link href={submissionPath} className="button button-paper">아마존북스에 원고 투고하기</Link><Link href="/books?brand=amazon-books" className="text-link light">아마존북스 도서 보기 <span aria-hidden="true">→</span></Link><Link href={consultationPath} className="text-link light">출판 상담 안내 <span aria-hidden="true">→</span></Link></div><small>정식 온라인 접수 채널 연결 전에는 입력 내용과 파일이 전송되지 않습니다.</small></div>
    </section>
  </div>;
}

function JipsajaeBrandPage({ brandBooks, otherBrands }: { brandBooks: typeof publicBooks; otherBrands: typeof brands }) {
  const brand = brands.find((item) => item.slug === "jipsajae")!;
  const brandAuthorSlugs = new Set(brandBooks.map((book) => book.authorSlug));
  const brandAuthors = publicAuthors.filter((author) => brandAuthorSlugs.has(author.slug));
  const submissionPath = "/submission?brand=jipsajae#application-form";
  const consultationPath = "/submission?brand=jipsajae&type=publishing-consultation#consultation-paths";

  return <div className="jipsajae-brand-page">
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/brands/jipsajae#brand`,
      name: brand.name,
      alternateName: brand.english,
      url: `${siteUrl}/brands/jipsajae`,
      description: brand.description,
      parentOrganization: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: brand.parentPublisher },
      knowsAbout: brand.categories,
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: jipsajaeFaqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    }} />
    {brandBooks.length > 0 && <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "집사재 도서",
      itemListElement: brandBooks.map((book, index) => ({ "@type": "ListItem", position: index + 1, url: `${siteUrl}/books/${book.slug}`, name: book.title })),
    }} />}

    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드", href: "/brands" }, { label: brand.name }]} /></div>

    <section className="jipsajae-hero">
      <div className="shell jipsajae-hero-grid">
        <div className="jipsajae-hero-copy">
          <span className="eyebrow">JIPSAJAE · LIFE &amp; STORY IMPRINT</span>
          <p className="imprint-label">이코노믹북스 출판 그룹의 국내 출판 임프린트</p>
          <h1>사람의 내면과 삶을<br />깊이 바라보는 책</h1>
          <p>{brand.description} 문학성·삶·휴식을 바탕으로 이야기와 회복의 시간을 독자 곁에 오래 남깁니다.</p>
          <strong>{brand.fields}</strong>
          <div className="jipsajae-hero-actions">
            <Link href={submissionPath} className="button jipsajae-button">집사재에 원고 투고하기</Link>
            <Link href={consultationPath} className="button jipsajae-button-outline">출판 상담 안내</Link>
          </div>
          <small>현재 온라인 접수 채널은 연결 준비 중이며, 안내 페이지에서 필요한 자료를 먼저 확인할 수 있습니다.</small>
        </div>
        <div className="jipsajae-brand-mark" aria-label="집사재 브랜드 그래픽">
          <span>JIPSAJAE</span>
          <div aria-hidden="true"><i>FICTION</i><i>ESSAY</i><i>HEALTH</i></div>
          <strong>마음 곁에<br />오래 머무는<br />이야기</strong>
          <small>LITERATURE · LIFE · REST</small>
        </div>
      </div>
    </section>

    <section className="jipsajae-intro shell">
      <div><span className="eyebrow">ABOUT THE IMPRINT</span><h2>삶을 바라보는<br />깊고 다정한 시선</h2></div>
      <div>
        <p>집사재는 소설·에세이·건강 분야를 중심으로, 사람의 내면과 삶의 온기를 깊이 들여다보는 책을 지향합니다.</p>
        <p>인간과 삶을 바라보는 이야기, 구체적인 경험에서 출발한 문장, 몸과 마음의 회복을 다루는 콘텐츠를 독자 곁에 오래 머무는 책으로 다듬습니다. 브랜드가 중요하게 여기는 기준은 문학성, 삶, 휴식입니다.</p>
        <dl>{brand.values.map((value, index) => <div key={value}><dt>0{index + 1}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>

    <section className="jipsajae-fields">
      <div className="shell">
        <div className="jipsajae-section-heading"><span className="eyebrow">PUBLISHING FIELDS</span><h2>주요 출간 분야</h2><p>브랜드 데이터에서 확인된 세 분야만 안내합니다.</p></div>
        <div className="jipsajae-field-grid">{brand.categories.map((category, index) => <article key={category}><span>0{index + 1}</span><h3>{category}</h3><p>{jipsajaeFieldDescriptions[category]}</p></article>)}</div>
      </div>
    </section>

    {brandBooks.length > 0 && <section className="section shell"><div className="section-heading"><span className="eyebrow">REPRESENTATIVE BOOKS</span><div><h2>집사재의 책</h2><Link href="/books?brand=jipsajae">도서 전체 보기 <span aria-hidden="true">→</span></Link></div></div><div className="book-grid">{brandBooks.slice(0, 8).map((book) => <BookCard book={book} key={book.slug} />)}</div></section>}

    {brandAuthors.length > 0 && <section className="section shell jipsajae-authors"><div className="jipsajae-section-heading"><span className="eyebrow">AUTHORS</span><h2>집사재의 저자</h2></div><div className="author-grid">{brandAuthors.map((author) => <Link href={`/authors/${author.slug}`} className="author-card" key={author.slug}><AuthorPortrait author={author} /><small>{author.role}</small><h3>{author.name}</h3><p>{author.bio}</p></Link>)}</div></section>}

    <section className="jipsajae-fit shell">
      <article><span className="eyebrow">FOR READERS</span><h2>이런 독자에게<br />권합니다</h2><ul><li>사람의 내면과 관계를 깊이 바라보는 이야기를 찾는 독자</li><li>삶의 경험을 차분한 문장으로 돌아보고 싶은 독자</li><li>몸과 마음을 돌보는 건강과 회복의 주제에 관심 있는 독자</li><li>읽은 뒤에도 오래 남는 문학적 여운과 휴식을 원하는 독자</li></ul><small>브랜드의 확인된 출간 분야와 지향점에서 도출한 독자 안내입니다.</small></article>
      <article><span className="eyebrow">FOR AUTHORS</span><h2>이런 원고를<br />찾습니다</h2><p>{brand.manuscriptFit}</p><ul><li>인간과 삶을 깊이 바라보는 서사와 인물이 있는 소설</li><li>구체적인 경험과 자신만의 시선이 담긴 에세이</li><li>정보의 근거와 예상 독자가 분명한 건강·회복 원고</li><li>독자가 얻을 감정적·실질적 가치가 명확한 원고</li><li>집사재의 소설·에세이·건강 분야와 연결되는 원고</li></ul><Link href={submissionPath} className="text-link">원고 투고 준비하기 <span aria-hidden="true">→</span></Link></article>
    </section>

    <section className="jipsajae-direction">
      <div className="shell"><div className="jipsajae-section-heading"><span className="eyebrow">EDITORIAL DIRECTION</span><h2>집사재의 출간 방향</h2></div><div className="jipsajae-principles">{[
        ["문학성", "사람과 관계를 깊이 바라보며 독자의 마음에 오래 남는 표현을 중요하게 봅니다."],
        ["삶", "추상적인 위로보다 구체적인 경험과 삶의 장면에서 출발하는 콘텐츠를 지향합니다."],
        ["휴식", "독자가 자신의 몸과 마음을 돌아보며 천천히 머물 수 있는 읽기를 생각합니다."],
      ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
    </section>

    <section className="jipsajae-process shell">
      <div><span className="eyebrow">PUBLISHING PROCESS</span><h2>원고 검토부터<br />출간까지</h2><p>원고와 출간 기획의 내용에 따라 과정과 방식은 달라질 수 있습니다.</p></div>
      <ol>{publishingProcess.map(([title, description], index) => <li key={title}><b>{String(index + 1).padStart(2, "0")}</b><span><strong>{title}</strong><small>{description}</small></span></li>)}</ol>
      <p className="jipsajae-process-notice">원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다. 검토 결과와 출판 방식은 원고 및 상담 내용에 따라 달라질 수 있습니다.</p>
    </section>

    <section className="jipsajae-mid-cta"><div className="shell"><div><span className="eyebrow">START A CONVERSATION</span><h2>마음에 오래 남을 이야기를 들려주세요.</h2><p>원고의 주제, 예상 독자, 집필 상태와 출간 목적을 정리하면 집사재의 출간 방향과 적합성을 검토하는 데 도움이 됩니다.</p></div><Link href={consultationPath} className="button button-paper">어느 브랜드가 적합한지 상담받기</Link></div></section>

    <section className="jipsajae-faq shell">
      <div className="jipsajae-section-heading"><span className="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>
      <div>{jipsajaeFaqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">＋</span></summary><p>{item.answer}</p></details>)}</div>
    </section>

    <section className="jipsajae-brand-choice shell">
      <div className="jipsajae-section-heading"><span className="eyebrow">CHOOSE YOUR IMPRINT</span><h2>원고에 맞는 브랜드 찾기</h2><p>세 브랜드는 같은 출판 그룹 안에서 서로 다른 독자와 분야를 담당합니다.</p></div>
      <div className="jipsajae-brand-choice-grid">{[brand, ...otherBrands].map((item) => <Link href={`/brands/${item.slug}`} className={`brand-${item.color}${item.slug === brand.slug ? " current" : ""}`} aria-current={item.slug === brand.slug ? "page" : undefined} key={item.slug}><small>{item.english}</small><h3>{item.name}</h3><p>{item.statement}</p><strong>{item.fields}</strong><span>{item.slug === brand.slug ? "현재 브랜드" : "브랜드 보기 →"}</span></Link>)}</div>
    </section>

    <section className="jipsajae-final-cta">
      <div className="shell"><span className="eyebrow">WRITE WITH JIPSAJAE</span><h2>당신이 오래 바라본 삶을<br />독자 곁에 머무는 책으로</h2><p>집사재는 소설·에세이·건강 분야에서 인간과 삶을 깊이 바라보는 문학·회복 원고를 검토합니다.</p><div><Link href={submissionPath} className="button button-paper">집사재에 원고 투고하기</Link><Link href="/books?brand=jipsajae" className="text-link light">집사재 도서 보기 <span aria-hidden="true">→</span></Link><Link href={consultationPath} className="text-link light">출판 상담 안내 <span aria-hidden="true">→</span></Link></div><small>정식 온라인 접수 채널 연결 전에는 입력 내용과 파일이 전송되지 않습니다.</small></div>
    </section>
  </div>;
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) notFound();
  const brandBooks = publicBooks.filter((item) => item.brand === brand.slug);
  const otherBrands = brands.filter((item) => item.slug !== brand.slug);
  if (brand.slug === "economic-books") return <EconomicBooksBrandPage brandBooks={brandBooks} otherBrands={otherBrands} />;
  if (brand.slug === "amazon-books") return <AmazonBooksBrandPage brandBooks={brandBooks} otherBrands={otherBrands} />;
  if (brand.slug === "jipsajae") return <JipsajaeBrandPage brandBooks={brandBooks} otherBrands={otherBrands} />;
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: brand.name, alternateName: brand.english, description: brand.description, parentOrganization: { "@type": "Organization", name: brand.parentPublisher }, knowsAbout: brand.categories }} />
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "브랜드", href: "/brands" }, { label: brand.name }]} /></div>
    <section className={`brand-hero brand-${brand.color}`}><div className="shell"><span>{brand.english}</span><p className="imprint-label">이코노믹북스 출판 그룹의 전문 임프린트</p><h1>{brand.statement}</h1><p>{brand.description}</p><strong>{brand.fields}</strong><div className="brand-values">{brand.values.map((value) => <i key={value}>{value}</i>)}</div></div></section>
    <section className="brand-definition shell"><div><span className="eyebrow">IDENTITY</span><h2>{brand.name}이 만드는 책</h2></div><div><p>{brand.name}은 {brand.categories.join("·")} 분야에서 독자의 삶에 분명한 가치를 남기는 콘텐츠를 찾습니다.</p><dl><div><dt>주요 분야</dt><dd>{brand.categories.join(" · ")}</dd></div><div><dt>핵심 가치</dt><dd>{brand.values.join(" · ")}</dd></div><div><dt>어울리는 원고</dt><dd>{brand.manuscriptFit}</dd></div></dl></div></section>
    <section className="section shell"><div className="section-heading"><span className="eyebrow">BOOKS BY {brand.english}</span><div><h2>{brand.name}의 책</h2><span className="section-note">정확한 서지정보가 확인된 도서만 공개합니다.</span></div></div>{brandBooks.length > 0 ? <div className="book-grid">{brandBooks.map((book) => <BookCard book={book} key={book.slug} />)}</div> : <div className="empty-state"><strong>대표 도서 자료를 확인하고 있습니다.</strong><p>도서명·저자·ISBN과 YES24 판매 페이지가 확인되는 대로 공개합니다.</p></div>}</section>
    <section className={`brand-submission brand-${brand.color}`}><div className="shell"><div><span className="eyebrow">WRITE WITH {brand.english}</span><h2>{brand.name}과 잘 맞는 원고가 있으신가요?</h2><p>{brand.manuscriptFit}를 기다립니다.</p></div><Link href={`/submission?brand=${brand.slug}#application-form`} className="button button-paper">이 브랜드로 원고 투고</Link></div></section>
    <section className="other-brands shell"><h2>같은 철학을 공유하는 다른 임프린트</h2><p>세 브랜드는 서로 다른 회사가 아니라 이코노믹북스 출판 그룹 안에서 독자와 분야에 맞게 운영되는 임프린트입니다.</p><div>{otherBrands.map((item) => <Link href={`/brands/${item.slug}`} key={item.slug}><span><small>{item.english}</small>{item.name}</span><b>→</b></Link>)}</div></section>
  </>;
}
