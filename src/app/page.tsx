import Link from "next/link";
import { publicBooks } from "@/data/books";
import { brands } from "@/data/brands";
import { publicAuthors } from "@/data/authors";
import { BookCover } from "@/components/BookCover";
import { BookCard } from "@/components/BookCard";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { SectionHeading } from "@/components/Editorial";
import { NewsCard } from "@/components/NewsCard";
import { getNewsPosts } from "@/lib/notion-news";

export const revalidate = 600;

export default async function Home() {
  const { posts: newsPosts } = await getNewsPosts();
  const featured = publicBooks.find((book) => book.featured);
  const featuredPurchase = featured?.purchaseLinks.yes24;
  const newBooks = publicBooks.filter((book) => book.newRelease).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 5);
  return <>
    <section className="home-hero">
      <div className="home-hero-inner">
        <div className="hero-copy"><span className="eyebrow">SINCE 1995 · THREE IMPRINTS</span><h1>좋은 책은,<br />오래 남습니다</h1><p>1995년부터 사람과 세상을 연결하는<br className="desktop-only" /> 책을 만들어왔습니다.</p><div className="hero-buttons"><Link href="/books" className="button button-dark">신간 도서 보기</Link><Link href="/submission" className="text-link">원고 투고하기 <span>→</span></Link></div><div className="heritage"><span>⌁</span><div><small>SINCE 1995</small><strong>30+ YEARS</strong></div><span>⌁</span></div></div>
        <div className="hero-books" aria-label="세 출판 브랜드를 상징하는 추상형 책 표지">
          <div className="hero-book hero-book-navy"><small>생각을 움직이는 책</small><strong>전문성과<br />통찰</strong><i>ECONOMIC BOOKS</i></div>
          <div className="hero-book hero-book-paper"><small>오늘의 삶에 가까운</small><strong>실용성과<br />활력</strong><i>AMAZON BOOKS</i></div>
          <div className="hero-book hero-book-green"><small>마음 곁에 머무는</small><strong>문학성과<br />휴식</strong><i>JIPSAJAE</i></div>
        </div>
      </div>
    </section>

    {newBooks.length > 0 && <section className="section shell"><SectionHeading eyebrow="NEW BOOKS" title="새로 나온 책" link="/books" linkLabel="전체 도서 보기" /><div className="book-grid home-books">{newBooks.map((book) => <BookCard book={book} key={book.slug} />)}</div></section>}

    <section className="section brand-section"><div className="shell"><SectionHeading eyebrow="OUR IMPRINTS" title="세 개의 이름, 하나의 출판 철학" /><div className="brand-grid">{brands.map((brand, index) => <Link href={`/brands/${brand.slug}`} className={`brand-card brand-${brand.color}`} key={brand.slug}><span className="brand-number">0{index + 1}</span><div><small>{brand.english}</small><h3>{brand.name}</h3><p>{brand.statement}</p><span>{brand.fields}</span></div><b aria-hidden="true">↗</b></Link>)}</div></div></section>

    {featured && <section className="featured-section shell"><div className="featured-art"><BookCover book={featured} large /></div><div className="featured-copy"><span className="eyebrow">EDITOR&apos;S PICK</span><h2>{featured.title}</h2><h3>{featured.subtitle}</h3><p>{featured.description}</p><blockquote>{featured.publisherReview}</blockquote><div><Link href={`/books/${featured.slug}`} className="button button-dark">책 자세히 보기</Link>{featuredPurchase && <a href={featuredPurchase} target="_blank" rel="noopener noreferrer" className="button button-outline">YES24에서 구매하기</a>}</div></div></section>}

    <section className="numbers"><div className="shell number-grid"><div><small>FOUNDATION</small><strong>1995</strong><span>SINCE</span></div><div><small>HERITAGE</small><strong>30+</strong><span>YEARS</span></div><div><small>BRANDS</small><strong>3</strong><span>IMPRINTS</span></div></div></section>

    {publicAuthors.length > 0 && <section className="section shell"><SectionHeading eyebrow="AUTHORS" title="책으로 만나는 사람들" link="/authors" linkLabel="저자 전체 보기" /><div className="author-grid">{publicAuthors.slice(0, 4).map((author) => <Link href={`/authors/${author.slug}`} className="author-card" key={author.slug}><AuthorPortrait author={author} /><small>{author.role}</small><h3>{author.name}</h3><p>{author.bio}</p></Link>)}</div></section>}

    <section className="story-section"><div className="shell story-grid"><div><span className="eyebrow">OUR STORY</span><h2>한 권의 책이<br />한 사람의 시간을<br />바꿀 수 있도록</h2></div><div><p>1995년부터 이어온 시간은 책을 빨리 만드는 방법보다, 오래 남을 이야기를 알아보는 태도를 가르쳐주었습니다.</p><p>이코노믹북스, 아마존북스, 집사재는 서로 다른 분야를 바라보지만 좋은 콘텐츠를 정성껏 다듬는 하나의 출판 철학을 공유합니다.</p><Link href="/about" className="text-link light">출판사의 이야기 <span>→</span></Link></div></div></section>

    {newsPosts.length > 0 && <section className="section shell"><SectionHeading eyebrow="NEWS & STORIES" title="출판 소식" link="/news" linkLabel="소식 전체 보기" /><div className="notion-news-grid">{newsPosts.slice(0, 3).map((post) => <NewsCard post={post} key={post.id} />)}</div></section>}

    <section className="submission-cta shell"><div><small>MANUSCRIPT SUBMISSION</small><h2>세상에 오래 남을<br />당신의 이야기를 기다립니다.</h2><p>좋은 원고와 성실한 기획이 독자를 만나는 길을 함께 찾겠습니다.</p></div><div><Link href="/submission" className="button button-paper">원고 투고 안내</Link><Link href="/submission?type=publishing-consultation#consultation-paths" className="text-link light">출판 상담하기 <span>→</span></Link></div></section>
  </>;
}
