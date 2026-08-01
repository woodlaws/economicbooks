import Image from "next/image";
import Link from "next/link";
import type { NewsPost } from "@/data/news";

function canRenderImage(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "images.unsplash.com" || hostname.endsWith("amazonaws.com");
  } catch {
    return false;
  }
}

export function NewsCard({ post, featured = false }: { post: NewsPost; featured?: boolean }) {
  const hasImage = canRenderImage(post.coverImage);

  return <article className={`notion-news-card${featured ? " is-featured" : ""}`}>
    <Link href={`/news/${post.slug}`} className="notion-news-card-link">
      <div className={`notion-news-image${hasImage ? " has-image" : ""}`}>
        {hasImage ? <Image src={post.coverImage} alt={`${post.title} 대표 이미지`} fill sizes={featured ? "(max-width: 820px) 100vw, 50vw" : "(max-width: 820px) 100vw, 33vw"} /> : <><span>{post.category}</span><small>{post.brand}</small></>}
      </div>
      <div className="notion-news-card-copy">
        <div><span>{post.category}</span><i>{post.brand}</i>{post.pinned && <em>고정</em>}</div>
        <h2>{post.title}</h2>
        {post.summary && <p>{post.summary}</p>}
        <footer><time dateTime={post.publishedAt}>{post.publishedAt.replaceAll("-", ".")}</time><strong>자세히 보기 <span aria-hidden="true">→</span></strong></footer>
      </div>
    </Link>
  </article>;
}
