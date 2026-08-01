import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/Editorial";
import { brands } from "@/data/brands";
import { siteInfo } from "@/data/site";
import { siteUrl } from "@/data/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "이코노믹북스 | 좋은 책은, 오래 남습니다", template: "%s | 이코노믹북스" },
  description: "1995년부터 책으로 사람과 세상을 연결해 온 이코노믹북스, 아마존북스, 집사재의 통합 출판사 홈페이지입니다.",
  alternates: { canonical: "/" },
  openGraph: { title: "이코노믹북스 | 좋은 책은, 오래 남습니다", description: "이코노믹북스·아마존북스·집사재의 책과 이야기를 만나보세요.", url: "/", siteName: "이코노믹북스", locale: "ko_KR", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "이코노믹북스 소셜 미리보기" }] },
  twitter: { card: "summary_large_image", title: "이코노믹북스", description: "좋은 책은, 오래 남습니다.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const publisherSchema = { "@context": "https://schema.org", "@type": "Organization", "@id": `${siteUrl}/#publisher`, name: siteInfo.publisherName, url: siteUrl, foundingDate: String(siteInfo.foundedYear), description: siteInfo.groupDescription, subOrganization: brands.map((brand) => ({ "@type": "Organization", name: brand.name, alternateName: brand.english, description: brand.description, url: `${siteUrl}/brands/${brand.slug}` })) };
  const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "이코노믹북스", inLanguage: "ko-KR", publisher: { "@id": `${siteUrl}/#publisher` }, potentialAction: { "@type": "SearchAction", target: `${siteUrl}/books?q={search_term_string}`, "query-input": "required name=search_term_string" } };
  return <html lang="ko"><body><JsonLd data={publisherSchema} /><JsonLd data={websiteSchema} /><a className="skip-link" href="#main-content">본문 바로가기</a><Header /><main id="main-content">{children}</main><Footer /></body></html>;
}
