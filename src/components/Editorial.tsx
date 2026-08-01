import Link from "next/link";
import { siteUrl } from "@/data/seo";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  const data = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, ...(item.href ? { item: `${siteUrl}${item.href}` } : {}) })) };
  return <><nav className="breadcrumb" aria-label="현재 위치">{items.map((item, index) => <span key={item.label}>{index > 0 && <i>/</i>}{item.href ? <Link href={item.href}>{item.label}</Link> : item.label}</span>)}</nav><JsonLd data={data} /></>;
}

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-hero shell"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>;
}

export function SectionHeading({ eyebrow, title, link, linkLabel = "더 보기" }: { eyebrow?: string; title: string; link?: string; linkLabel?: string }) {
  return <div className="section-heading">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<div><h2>{title}</h2>{link && <Link href={link}>{linkLabel}<span aria-hidden="true"> →</span></Link>}</div></div>;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }} />;
}
