import Image from "next/image";
import type { Author } from "@/data/authors";

export function AuthorPortrait({ author, className = "" }: { author: Author; className?: string }) {
  return <div className={`author-portrait ${className}`}>{author.profileImage ? <Image src={author.profileImage} alt={`${author.name} 저자 프로필`} fill sizes="(max-width: 560px) 110px, 220px" /> : <span role="img" aria-label={`${author.name} 프로필 이미지 준비 중`}>{author.initials}</span>}</div>;
}
