export type BrandSlug = "economic-books" | "amazon-books" | "jipsajae";
export type CoverTone = "navy" | "paper" | "terracotta" | "green" | "charcoal" | "sage";

export type PurchaseLinks = {
  kyobo?: string;
  yes24?: string;
  aladin?: string;
  naver?: string;
  other?: { label: string; url: string }[];
};

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  brand: BrandSlug;
  category: string;
  authorName: string;
  authorSlug: string;
  coverImage: string;
  coverTone: CoverTone;
  publishedAt: string;
  price: number | null;
  isbn: string;
  format: string;
  pageCount: number | null;
  description: string;
  /** 검색과 도서의 핵심 주제를 위한 검증 완료 키워드입니다. */
  keywords?: string[];
  /** 실제 도서 자료가 제공된 경우에만 노출합니다. */
  targetReaders?: string[];
  publisherReview: string;
  tableOfContents: string[];
  authorIntroduction: string;
  purchaseLinks: PurchaseLinks;
  featured: boolean;
  newRelease: boolean;
  /** 공개 준비가 끝난 도서만 목록·상세·sitemap에 포함합니다. */
  isPublished: boolean;
  sample: boolean;
};

const sampleDetails = {
  price: null,
  isbn: "자료 교체 필요",
  format: "자료 교체 필요",
  pageCount: null,
  coverImage: "",
  purchaseLinks: {},
  isPublished: false,
  sample: true,
} satisfies Pick<Book, "price" | "isbn" | "format" | "pageCount" | "coverImage" | "purchaseLinks" | "isPublished" | "sample">;

export const books: Book[] = [
  {
    ...sampleDetails,
    slug: "thinking-market", title: "생각하는 시장", subtitle: "변화 속에서 기회를 읽는 법", brand: "economic-books", category: "경제·경영", authorName: "김도윤", authorSlug: "kim-do-yoon", coverTone: "navy", publishedAt: "2026-07-18",
    description: "시장과 사람을 바라보는 관점을 차분하게 정리한 제안용 SAMPLE 도서입니다.", publisherReview: "숫자보다 먼저 질문을 세우는 독자를 위한 편집 방향을 담았습니다.", tableOfContents: ["1부 변화의 신호", "2부 질문하는 조직", "3부 오래가는 선택"], authorIntroduction: "변화하는 시장과 조직의 선택을 연구한다는 설정의 SAMPLE 저자 소개입니다.", featured: true, newRelease: true,
  },
  {
    ...sampleDetails,
    slug: "quiet-leadership", title: "조용한 리더십", subtitle: "말보다 오래 남는 태도", brand: "economic-books", category: "경제·경영", authorName: "이서진", authorSlug: "lee-seo-jin", coverTone: "paper", publishedAt: "2026-06-03",
    description: "빠른 결론보다 깊은 신뢰를 만드는 리더의 태도를 다룬 제안용 SAMPLE 도서입니다.", publisherReview: "일의 속도와 사람의 리듬 사이에서 균형을 찾는 책입니다.", tableOfContents: ["태도가 문화를 만든다", "듣는 사람의 힘", "오래 가는 팀"], authorIntroduction: "일과 삶의 조용한 장면을 기록한다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: true,
  },
  {
    ...sampleDetails,
    slug: "brand-letters", title: "브랜드의 문장들", subtitle: "마음을 움직이는 말의 설계", brand: "economic-books", category: "마케팅", authorName: "박해인", authorSlug: "park-hae-in", coverTone: "charcoal", publishedAt: "2026-04-21",
    description: "좋은 브랜드가 자신의 목소리를 발견하는 과정을 담은 제안용 SAMPLE 도서입니다.", publisherReview: "화려한 표현보다 정확한 문장이 오래 기억된다는 믿음으로 만들었습니다.", tableOfContents: ["목소리를 찾는 일", "고객의 언어", "한 줄의 기준"], authorIntroduction: "브랜드의 언어와 고객 경험을 다룬다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: true,
  },
  {
    ...sampleDetails,
    slug: "decision-architecture", title: "선택의 구조", subtitle: "좋은 결정이 반복되는 조직", brand: "economic-books", category: "비즈니스", authorName: "김도윤", authorSlug: "kim-do-yoon", coverTone: "sage", publishedAt: "자료 교체 필요",
    description: "브랜드별 4권 구성을 확인하기 위한 자료 교체용 SAMPLE 슬롯입니다.", publisherReview: "실제 대표 도서 자료를 받으면 제목부터 구매 링크까지 한곳에서 교체됩니다.", tableOfContents: ["SAMPLE 목차 1", "SAMPLE 목차 2", "SAMPLE 목차 3", "SAMPLE 목차 4", "SAMPLE 목차 5", "SAMPLE 목차 6", "SAMPLE 목차 7", "SAMPLE 목차 8"], authorIntroduction: "실제 저자 소개로 교체해야 하는 SAMPLE 영역입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "today-in-english", title: "오늘의 영어 한 문장", subtitle: "매일 쓰는 생활 표현 100", brand: "amazon-books", category: "어학", authorName: "Sara Kim", authorSlug: "sara-kim", coverTone: "terracotta", publishedAt: "2026-03-11",
    description: "부담 없이 익히는 생활 영어 표현을 모은 제안용 SAMPLE 도서입니다.", publisherReview: "매일 한 문장씩, 작은 성취가 이어지도록 구성했습니다.", tableOfContents: ["아침의 영어", "일터의 영어", "여행의 영어"], authorIntroduction: "일상에서 바로 쓰는 영어를 가르친다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: true,
  },
  {
    ...sampleDetails,
    slug: "room-for-myself", title: "나를 위한 한 칸", subtitle: "마음을 정돈하는 작은 습관", brand: "amazon-books", category: "에세이", authorName: "이서진", authorSlug: "lee-seo-jin", coverTone: "sage", publishedAt: "2025-12-08",
    description: "일상에 여백을 만드는 방법을 기록한 제안용 SAMPLE 에세이입니다.", publisherReview: "독자의 하루에 조용히 놓이는 책을 지향합니다.", tableOfContents: ["비우는 마음", "천천히 보는 연습", "나에게 돌아오는 길"], authorIntroduction: "일과 삶의 조용한 장면을 기록한다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "everyday-writing", title: "매일 쓰는 마음", subtitle: "나를 발견하는 기록의 습관", brand: "amazon-books", category: "실용", authorName: "정유나", authorSlug: "jung-yu-na", coverTone: "paper", publishedAt: "자료 교체 필요",
    description: "브랜드별 4권 구성을 확인하기 위한 자료 교체용 SAMPLE 슬롯입니다.", publisherReview: "실제 도서 소개와 편집부 서평으로 교체해 주세요.", tableOfContents: ["SAMPLE 목차 1", "SAMPLE 목차 2", "SAMPLE 목차 3"], authorIntroduction: "실제 저자 소개로 교체해야 하는 SAMPLE 영역입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "first-travel-korean", title: "처음 만나는 여행 한국어", subtitle: "장면으로 익히는 실용 표현", brand: "amazon-books", category: "어학", authorName: "정유나", authorSlug: "jung-yu-na", coverTone: "terracotta", publishedAt: "자료 교체 필요",
    description: "브랜드별 4권 구성을 확인하기 위한 자료 교체용 SAMPLE 슬롯입니다.", publisherReview: "실제 도서 자료가 들어올 자리를 보여주는 제안용 콘텐츠입니다.", tableOfContents: ["SAMPLE 목차 1", "SAMPLE 목차 2", "SAMPLE 목차 3"], authorIntroduction: "실제 저자 소개로 교체해야 하는 SAMPLE 영역입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "morning-forest", title: "아침의 숲", subtitle: "다시 시작하는 사람을 위한 소설", brand: "jipsajae", category: "소설", authorName: "최예린", authorSlug: "choi-ye-rin", coverTone: "green", publishedAt: "2026-01-16",
    description: "상실 이후의 계절을 섬세하게 따라가는 제안용 SAMPLE 장편소설입니다.", publisherReview: "말하지 못한 마음에도 새로운 아침이 온다는 이야기를 전합니다.", tableOfContents: ["겨울 끝", "숲으로 가는 길", "다시, 아침"], authorIntroduction: "계절과 관계의 결을 섬세하게 그린다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: true,
  },
  {
    ...sampleDetails,
    slug: "gentle-table", title: "다정한 식탁", subtitle: "몸과 마음을 돌보는 한 끼", brand: "jipsajae", category: "건강", authorName: "최예린", authorSlug: "choi-ye-rin", coverTone: "paper", publishedAt: "2025-10-02",
    description: "일상적인 식사를 돌봄의 시간으로 바꾸는 제안용 SAMPLE 실용서입니다.", publisherReview: "거창한 규칙보다 지속할 수 있는 한 끼를 제안합니다.", tableOfContents: ["나를 먹이는 일", "계절의 접시", "함께 먹는 마음"], authorIntroduction: "계절과 관계의 결을 섬세하게 그린다는 설정의 SAMPLE 저자 소개입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "after-the-rain", title: "비가 그친 뒤에", subtitle: "서로의 계절을 건너는 이야기", brand: "jipsajae", category: "소설", authorName: "한서우", authorSlug: "han-seo-woo", coverTone: "green", publishedAt: "자료 교체 필요",
    description: "브랜드별 4권 구성을 확인하기 위한 자료 교체용 SAMPLE 슬롯입니다.", publisherReview: "실제 작품 소개와 출판사 서평으로 교체해 주세요.", tableOfContents: ["SAMPLE 목차 1", "SAMPLE 목차 2", "SAMPLE 목차 3"], authorIntroduction: "실제 저자 소개로 교체해야 하는 SAMPLE 영역입니다.", featured: false, newRelease: false,
  },
  {
    ...sampleDetails,
    slug: "slow-breath", title: "천천히 숨 쉬는 법", subtitle: "회복을 위한 작은 생활 연습", brand: "jipsajae", category: "건강", authorName: "한서우", authorSlug: "han-seo-woo", coverTone: "sage", publishedAt: "자료 교체 필요",
    description: "브랜드별 4권 구성을 확인하기 위한 자료 교체용 SAMPLE 슬롯입니다.", publisherReview: "건강 정보는 실제 원고와 감수를 거쳐 교체해야 합니다.", tableOfContents: ["SAMPLE 목차 1", "SAMPLE 목차 2", "SAMPLE 목차 3"], authorIntroduction: "실제 저자 소개로 교체해야 하는 SAMPLE 영역입니다.", featured: false, newRelease: false,
  },
];

/**
 * 공개 화면은 검증이 끝나고 sample=false로 전환된 도서만 사용합니다.
 * SAMPLE 데이터는 실제 자료 교체를 위한 관리용 슬롯으로 books에 보존합니다.
 */
export const publicBooks = books.filter((book) => book.isPublished && !book.sample);

export const brandNames: Record<BrandSlug, string> = {
  "economic-books": "이코노믹북스",
  "amazon-books": "아마존북스",
  jipsajae: "집사재",
};

export type PurchaseStore = { key: string; label: string; url: string };

function isOfficialUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

/** 빈 값과 # 링크를 제외하고 실제 상품 URL이 있는 판매처만 반환합니다. */
export function getBookPurchaseStores(book: Book): PurchaseStore[] {
  const stores: PurchaseStore[] = [
    ...(isOfficialUrl(book.purchaseLinks.kyobo) ? [{ key: "kyobo", label: "교보문고", url: book.purchaseLinks.kyobo }] : []),
    ...(isOfficialUrl(book.purchaseLinks.yes24) ? [{ key: "yes24", label: "YES24", url: book.purchaseLinks.yes24 }] : []),
    ...(isOfficialUrl(book.purchaseLinks.aladin) ? [{ key: "aladin", label: "알라딘", url: book.purchaseLinks.aladin }] : []),
    ...(isOfficialUrl(book.purchaseLinks.naver) ? [{ key: "naver", label: "네이버도서", url: book.purchaseLinks.naver }] : []),
  ];

  for (const [index, store] of (book.purchaseLinks.other ?? []).entries()) {
    if (store.label.trim() && isOfficialUrl(store.url)) stores.push({ key: `other-${index}`, label: store.label, url: store.url });
  }

  return stores;
}
