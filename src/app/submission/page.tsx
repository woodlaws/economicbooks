import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, JsonLd } from "@/components/Editorial";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { brands } from "@/data/brands";
import { siteInfo } from "@/data/site";
import { siteUrl } from "@/data/seo";
import { applicantTypes, applicationPaths, faqs, legalNotices, manuscriptFields, materials, publishingProcess, reviewCriteria, submissionSettings } from "@/data/submission";

export const metadata: Metadata = {
  title: "원고 투고·출판 상담",
  description: "완성 원고 검토부터 출간 기획, 책쓰기 방향, 기업가 출판 상담까지 이코노믹북스·아마존북스·집사재와 출판 방향을 검토하세요.",
  alternates: { canonical: "/submission" },
  openGraph: { title: "원고 투고·출판 상담 | 이코노믹북스", description: submissionSettings.hero.description, url: "/submission", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "이코노믹북스 원고 투고와 출판 상담" }] },
  twitter: { card: "summary_large_image", title: "원고 투고·출판 상담 | 이코노믹북스", description: submissionSettings.hero.description, images: ["/og.png"] },
};

export default async function SubmissionPage({ searchParams }: { searchParams: Promise<{ brand?: string; type?: string }> }) {
  const query = await searchParams;
  const defaultBrand = brands.find((brand) => brand.slug === query.brand)?.name ?? "";
  const defaultType = applicationPaths.some((path) => path.type === query.type) ? query.type ?? "" : "";
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };
  const publisherSchema = { "@context": "https://schema.org", "@type": "Organization", name: siteInfo.publisherName, url: siteUrl, foundingDate: String(siteInfo.foundedYear), description: siteInfo.groupDescription, subOrganization: brands.map((brand) => ({ "@type": "Organization", name: brand.name, description: brand.description, url: `${siteUrl}/brands/${brand.slug}` })) };

  return <div className="submission-page">
    <div className="shell"><Breadcrumb items={[{ label: "홈", href: "/" }, { label: "원고 투고·출판 상담" }]} /></div>
    <JsonLd data={faqSchema} /><JsonLd data={publisherSchema} />

    <section className="submission-hero">
      <div className="shell submission-hero-grid">
        <div className="submission-hero-copy"><span className="eyebrow">MANUSCRIPT SUBMISSION</span><h1>{submissionSettings.hero.title}</h1><p>{submissionSettings.hero.description}</p><div className="submission-hero-actions"><Link href="/submission?type=formal-review#application-form" className="button button-dark">{submissionSettings.hero.reviewCta}</Link><Link href="/submission?type=publishing-consultation#consultation-paths" className="button button-outline">{submissionSettings.hero.consultationCta}</Link></div><small>원고 제출은 출판 계약이나 출간 확정을 의미하지 않습니다.</small></div>
        <div className="manuscript-visual" aria-label="원고가 편집과 디자인을 거쳐 책이 되는 과정">
          <div className="manuscript-sheet"><span>01 · MANUSCRIPT</span><i /><i /><i /><strong>당신의 이야기</strong></div>
          <div className="editorial-marks"><span>EDIT</span><b>+</b><span>DESIGN</span></div>
          <div className="finished-book"><small>ECONOMIC BOOKS</small><strong>한 권의<br />책으로</strong><span>BOOK 01</span></div>
        </div>
      </div>
    </section>

    <section className="submission-audience shell section"><div className="submission-heading"><span className="eyebrow">WHO CAN APPLY</span><h2>원고의 현재 단계에 맞춰 시작하세요</h2><p>완성도와 출간 목적에 따라 필요한 자료와 검토 방향이 달라집니다.</p></div><div className="applicant-grid">{applicantTypes.map((item) => <article key={item.id}><span>{item.number}</span><h3>{item.title}</h3><dl><div><dt>대상</dt><dd>{item.target}</dd></div><div><dt>준비 자료</dt><dd>{item.materials}</dd></div><div><dt>검토 방향</dt><dd>{item.outcome}</dd></div></dl><Link href={`/submission?type=${item.id}#application-form`}>{item.cta}<b aria-hidden="true">→</b></Link></article>)}</div></section>

    <section className="submission-brand-section"><div className="shell"><div className="submission-heading"><span className="eyebrow">FIND YOUR IMPRINT</span><h2>하나의 출판 철학, 세 개의 임프린트</h2><p>세 브랜드는 서로 다른 전문 분야를 맡지만 이코노믹북스의 출판 철학 아래 함께 운영됩니다.</p></div><div className="submission-brand-grid">{brands.map((brand) => <article className={`submission-brand-card brand-${brand.color}`} key={brand.slug}><small>{brand.english}</small><h3>{brand.name}</h3><strong>{brand.fields}</strong><p>{brand.manuscriptFit}</p><div>{brand.values.map((value) => <span key={value}>{value}</span>)}</div><Link href={`/submission?brand=${brand.slug}#application-form`}>이 브랜드로 투고하기 <b aria-hidden="true">→</b></Link></article>)}</div></div></section>

    <section className="manuscript-fields shell section"><div className="submission-heading"><span className="eyebrow">MANUSCRIPT FIELDS</span><h2>모집 원고 분야</h2><p>현재 확인된 각 브랜드의 출간 분야를 기준으로 안내합니다.</p></div><div className="field-directory">{manuscriptFields.map((field) => <article className={`brand-${field.color}`} key={`${field.brandSlug}-${field.category}`}><h3>{field.category}</h3><p>{field.subject}</p><span>관련 브랜드 · {field.brandName}</span></article>)}</div></section>

    <section className="process-section"><div className="shell"><div className="submission-heading"><span className="eyebrow">PUBLISHING PROCESS</span><h2>제안에서 출간까지</h2><p>계약과 이후 과정은 검토 및 상호 협의가 완료된 경우에 진행되며, 원고와 출판 조건에 따라 달라질 수 있습니다.</p></div><ol className="process-timeline">{publishingProcess.map(([title, description], index) => <li key={title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol></div></section>

    <section className="materials-section shell section"><div className="submission-heading"><span className="eyebrow">WHAT TO PREPARE</span><h2>제출 자료 안내</h2><p>먼저 핵심 정보를 정리하고, 선택 자료는 준비된 범위에서 알려주세요.</p></div><div className="materials-grid"><article><span>REQUIRED</span><h3>필수 입력</h3><ul>{materials.required.map((item) => <li key={item}>{item}</li>)}</ul></article><article><span>OPTIONAL</span><h3>선택 입력</h3><ul>{materials.optional.map((item) => <li key={item}>{item}</li>)}</ul></article></div></section>

    <section className="criteria-section"><div className="shell criteria-grid"><div><span className="eyebrow">EDITORIAL REVIEW</span><h2>원고 검토 기준</h2><p>아래 항목은 출판 가능성을 살피는 종합적인 관점입니다. 모든 기준을 동일한 수준으로 충족해야 한다는 의미는 아닙니다.</p></div><ol>{reviewCriteria.map((criterion, index) => <li key={criterion}><span>{String(index + 1).padStart(2, "0")}</span>{criterion}</li>)}</ol></div></section>

    <section className="consultation-paths shell section" id="consultation-paths"><div className="submission-heading"><span className="eyebrow">CHOOSE YOUR PATH</span><h2>어떤 도움이 필요한가요?</h2><p>현재 상태를 선택하면 아래 신청 양식의 상담 유형에 자동 반영됩니다.</p></div><div className="path-grid">{applicationPaths.map((path) => <Link href={`/submission?type=${path.type}#application-form`} key={path.type}><small>{path.state}</small><strong>{path.route}</strong><span aria-hidden="true">→</span></Link>)}</div></section>

    <section className="application-section" id="application-form"><div className="shell application-layout"><div className="form-heading"><span className="eyebrow">APPLICATION</span><h2>원고 투고 및 출판 상담 신청</h2><p>필수 항목을 작성하면 준비할 내용을 미리 확인할 수 있습니다. 현재는 온라인 접수를 시작하기 전으로 내용이나 파일을 저장하지 않습니다.</p><div className="channel-status"><span>현재 상태</span><strong>온라인 접수 준비 중</strong><p>공식 접수처가 확정되면 이곳에서 안내합니다.</p></div></div><SubmissionForm defaultBrand={defaultBrand} defaultType={defaultType} /></div></section>

    <section className="faq shell section"><div className="submission-heading"><span className="eyebrow">FAQ</span><h2>자주 묻는 질문</h2><p>정책 확인이 필요한 사항은 확정적으로 안내하지 않고 상담 과정에서 설명합니다.</p></div>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</section>

    <section className="submission-legal shell"><div><span className="eyebrow">PRIVACY & COPYRIGHT</span><h2>개인정보 및 파일 제출 유의사항</h2></div><div><ul>{legalNotices.map((notice) => <li key={notice}>{notice}</li>)}</ul><Link href={submissionSettings.privacyPath} className="text-link">개인정보처리방침 확인 <span aria-hidden="true">→</span></Link></div></section>

    <section className="submission-final"><div className="shell"><div><span className="eyebrow">START YOUR BOOK</span><h2>{submissionSettings.finalCta.title}</h2><p>{submissionSettings.finalCta.description}</p></div><div><Link href="/submission?type=formal-review#application-form" className="button button-paper">{submissionSettings.hero.reviewCta}</Link><Link href="/submission?type=publishing-consultation#application-form" className="text-link light">{submissionSettings.hero.consultationCta} <span aria-hidden="true">→</span></Link>{submissionSettings.submissionEmail && <a href={`mailto:${submissionSettings.submissionEmail}`}>{submissionSettings.submissionEmail}</a>}</div></div></section>
  </div>;
}
