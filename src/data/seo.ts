import type { Metadata } from "next";

export const siteUrl = (() => {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000";
})();

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | 이코노믹북스`,
      description,
      url: path,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "이코노믹북스 소셜 미리보기" }],
    },
    twitter: { card: "summary_large_image", title: `${title} | 이코노믹북스`, description, images: ["/og.png"] },
  };
}
