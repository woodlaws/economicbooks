import Image from "next/image";
import type { NewsBlock } from "@/data/news";

function canRenderImage(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "images.unsplash.com" || hostname.endsWith("amazonaws.com");
  } catch {
    return false;
  }
}

export function NotionNewsBody({ blocks }: { blocks: NewsBlock[] }) {
  return <div className="notion-news-body">
    {blocks.map((block) => {
      if (block.type === "heading_2") return <h2 key={block.id}>{block.text}</h2>;
      if (block.type === "heading_3") return <h3 key={block.id}>{block.text}</h3>;
      if (block.type === "quote") return <blockquote key={block.id}>{block.text}</blockquote>;
      if (block.type === "bulleted_list_item") return <ul key={block.id}><li>{block.text}</li></ul>;
      if (block.type === "numbered_list_item") return <ol key={block.id}><li>{block.text}</li></ol>;
      if (block.type === "image" && block.imageUrl && canRenderImage(block.imageUrl)) return <figure key={block.id}><div><Image src={block.imageUrl} alt={block.caption || "출판 소식 본문 이미지"} fill sizes="(max-width: 900px) 100vw, 860px" /></div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
      return block.text ? <p key={block.id}>{block.text}</p> : null;
    })}
  </div>;
}
