export type BrandSlug = "economic-books" | "amazon-books" | "jipsajae";
export type CoverTone = "navy" | "paper" | "terracotta" | "green" | "charcoal" | "sage";
export type BookSectionType = "latest" | "popular";

export type PurchaseLinks = {
  kyobo?: string;
  yes24?: string;
  aladin?: string;
  naver?: string;
  other?: { label: string; url: string }[];
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  brand: BrandSlug;
  publisher: string;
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
  keywords?: string[];
  targetReaders?: string[];
  publisherReview: string;
  tableOfContents: string[];
  authorIntroduction: string;
  purchaseLinks: PurchaseLinks;
  sectionType: BookSectionType;
  featured: boolean;
  newRelease: boolean;
  isPublished: boolean;
  sample: boolean;
};

type CatalogBook = Omit<Book, "id" | "publisher" | "coverTone" | "price" | "isbn" | "format" | "pageCount" | "publisherReview" | "tableOfContents" | "authorIntroduction" | "featured" | "newRelease" | "isPublished" | "sample">;

const publisherNames: Record<BrandSlug, string> = {
  "economic-books": "이코노믹북스",
  "amazon-books": "아마존북스",
  jipsajae: "집사재",
};

const coverTones: Record<BrandSlug, CoverTone> = {
  "economic-books": "navy",
  "amazon-books": "terracotta",
  jipsajae: "green",
};

function catalogBook(book: CatalogBook): Book {
  return {
    ...book,
    id: book.slug,
    publisher: publisherNames[book.brand],
    coverTone: coverTones[book.brand],
    price: null,
    isbn: "",
    format: "",
    pageCount: null,
    publisherReview: "",
    tableOfContents: [],
    authorIntroduction: "",
    featured: book.sectionType === "popular",
    newRelease: book.sectionType === "latest",
    isPublished: true,
    sample: false,
  };
}

/**
 * 공개 도서 24권은 2026-08-02 YES24 개별 상품 페이지에서
 * 도서명·저자·출판사·발행일을 확인했습니다. 상세 출처는 BOOK-SOURCES.md에 기록합니다.
 * sectionType="popular"은 실시간 판매 순위가 아니라 공개 지표와 카탈로그 대표성을 바탕으로 한 대표 도서 분류입니다.
 */
export const books: Book[] = [
  catalogBook({
    slug: "b2b-sales-standard", title: "B2B 영업의 정석", subtitle: "나는 영업이 두렵지 않다", brand: "economic-books", category: "비즈니스", authorName: "이창주", authorSlug: "lee-chang-ju", publishedAt: "2024-08-05", coverImage: "/images/books/b2b-sales-standard.jpg",
    description: "B2B 산업재 마케팅과 세일즈 현장에서 쌓은 경험을 바탕으로 영업과 리더십의 원칙을 정리한 책입니다.", keywords: ["B2B", "영업", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/129378611" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "hidden-experts", title: "재야의 고수들", subtitle: "크몽으로 월 1000 버는 18인의 성공 비법", brand: "economic-books", category: "비즈니스", authorName: "이창근·최규문", authorSlug: "lee-chang-geun", publishedAt: "2023-12-20", coverImage: "/images/books/hidden-experts.jpg",
    description: "자신의 재능을 갈고닦아 프리랜서의 삶을 개척한 사람들의 성장 사례를 담은 책입니다.", keywords: ["프리랜서", "재능", "자기고용"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/124325760" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "being-a-boss-is-hard", title: "사장하기 참 어렵네요", subtitle: "사장이라면 꼭 알아야 할 51문 51답", brand: "economic-books", category: "경영", authorName: "윤상필", authorSlug: "yoon-sang-pil", publishedAt: "2023-05-20", coverImage: "/images/books/being-a-boss-is-hard.jpg",
    description: "사업자가 자주 마주하는 노무·세무·회계·리스크 관리 질문과 해법을 51문 51답으로 정리한 책입니다.", keywords: ["경영", "사장", "기업관리"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/118925760" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "dignified-sales", title: "세일즈에 품격을 더하라", subtitle: "성공과 사람 모두를 얻는 리더십과 영업 스킬", brand: "economic-books", category: "영업", authorName: "손갑헌", authorSlug: "son-gap-heon", publishedAt: "2021-12-10", coverImage: "/images/books/dignified-sales.jpg",
    description: "30년 금융 영업 경험을 바탕으로 고객 신뢰, 세일즈 기술, 리더십과 직장 생활의 지혜를 전하는 책입니다.", keywords: ["세일즈", "리더십", "영업"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/105301815" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "smartstore-marketing", title: "스마트스토어(스토어팜) 마케팅", subtitle: "", brand: "economic-books", category: "마케팅", authorName: "임헌수·김태욱", authorSlug: "lim-heon-su-kim-tae-uk", publishedAt: "2018-04-12", coverImage: "/images/books/smartstore-marketing.jpg",
    description: "네이버 스마트스토어 입점과 운영, 상품 노출, 판매 촉진, SNS 확장 전략을 다룬 실전 마케팅 안내서입니다.", keywords: ["스마트스토어", "온라인창업", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/59654523" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "live-commerce-marketing", title: "이것이 라이브커머스 마케팅이다", subtitle: "", brand: "economic-books", category: "마케팅", authorName: "안은재", authorSlug: "ahn-eun-jae", publishedAt: "2021-08-10", coverImage: "/images/books/live-commerce-marketing.jpg",
    description: "라이브커머스 방송 준비부터 판매, 고객 응대까지 현장 경험을 바탕으로 정리한 실전서입니다.", keywords: ["라이브커머스", "판매", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/103153498" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "personal-color-image-marketing", title: "퍼스널컬러 이미지 마케팅", subtitle: "컬러로 어떻게 하면 예뻐질 수 있을까", brand: "economic-books", category: "마케팅", authorName: "이소은", authorSlug: "lee-so-eun", publishedAt: "2021-07-10", coverImage: "/images/books/personal-color-image-marketing.jpg",
    description: "퍼스널컬러를 활용해 자신에게 어울리는 이미지를 찾고 표현하는 방법을 소개하는 책입니다.", keywords: ["퍼스널컬러", "이미지", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/102504750" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "curation-practice", title: "큐레이션 실전편", subtitle: "만족스런 큐레이션을 위한 실질적인 가이드북", brand: "economic-books", category: "비즈니스", authorName: "스티븐 로젠바움 저·엄성수 역·임헌수 감수", authorSlug: "steven-rosenbaum", publishedAt: "2021-04-25", coverImage: "/images/books/curation-practice.jpg",
    description: "정보 과잉 시대에 콘텐츠를 목적에 맞게 선별하고 구성·배포하는 구체적인 큐레이션 방법을 다룬 책입니다.", keywords: ["큐레이션", "콘텐츠", "비즈니스"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/99955402" }, sectionType: "popular",
  }),

  catalogBook({
    slug: "glorious-solitude", title: "실패해도 오히려 빛나는 당신의 고독", subtitle: "", brand: "amazon-books", category: "에세이", authorName: "류통 저·이지수 역", authorSlug: "liu-tong", publishedAt: "2026-06-25", coverImage: "/images/books/glorious-solitude.jpg",
    description: "고독 이전의 막막함과 고독 이후의 성장을 서른세 편의 이야기로 풀어낸 에세이입니다.", keywords: ["고독", "성장", "에세이"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/192498183" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "hilgi-dictionary", title: "힐기사전", subtitle: "", brand: "amazon-books", category: "바둑", authorName: "세고에 겐사쿠 저·정원주 편저", authorSlug: "segoe-kensaku", publishedAt: "2026-03-28", coverImage: "/images/books/hilgi-dictionary.jpg",
    description: "수읽기 훈련을 위해 1,000개의 사활 문제를 맥점과 난이도별로 구성한 바둑 책입니다.", keywords: ["바둑", "사활", "수읽기"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/183756775" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "designing-seoul-pride", title: "서울시민의 자부심을 디자인하다", subtitle: "‘시스템 디자이너’ 오세훈의 멈추지 않는 도전", brand: "amazon-books", category: "사회", authorName: "오세훈", authorSlug: "oh-se-hoon", publishedAt: "2026-02-13", coverImage: "/images/books/designing-seoul-pride.jpg",
    description: "서울의 정책 결정과 변화가 시민의 일상과 도시의 모습을 어떻게 바꾸었는지 살펴보는 책입니다.", keywords: ["서울", "도시", "정책"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/177190979" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "freedom-to-give-up", title: "포기할 자유", subtitle: "", brand: "amazon-books", category: "소설", authorName: "이재구", authorSlug: "lee-jae-gu", publishedAt: "2025-04-30", coverImage: "/images/books/freedom-to-give-up.jpg",
    description: "삼대에 걸친 한 가족의 부흥과 몰락을 통해 욕망과 현실을 그린 장편소설입니다.", keywords: ["한국소설", "가족", "욕망"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/145581964" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "easy-finger-food", title: "참 쉬운 핑거푸드 요리책", subtitle: "홈파티 · 케이터링을 위한 레시피 150", brand: "amazon-books", category: "요리", authorName: "노고은·강정욱·정지윤", authorSlug: "noh-go-eun", publishedAt: "2024-10-20", coverImage: "/images/books/easy-finger-food.jpg",
    description: "홈파티와 케이터링에 활용할 수 있는 150가지 핑거푸드 레시피와 실전 운영 팁을 담은 책입니다.", keywords: ["핑거푸드", "요리", "케이터링"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/135440468" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "effortless-english", title: "노력이 필요 없는 영어", subtitle: "", brand: "amazon-books", category: "어학", authorName: "A.J. 호그 저·손경훈 역", authorSlug: "aj-hoge", publishedAt: "2021-08-25", coverImage: "/images/books/effortless-english.jpg",
    description: "TPRS와 소리 중심 학습을 바탕으로 영어 말하기 방법을 제시하는 어학서입니다.", keywords: ["영어", "말하기", "어학"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/103347052" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "stories-about-jesus", title: "예수에 대해 우리가 잘 모르던 이야기", subtitle: "", brand: "amazon-books", category: "인문", authorName: "이종범", authorSlug: "lee-jong-beom", publishedAt: "2023-05-10", coverImage: "/images/books/stories-about-jesus.jpg",
    description: "성경의 기록을 비교하고 해석하며 예수에 관한 스물두 가지 이야기를 살펴보는 책입니다.", keywords: ["예수", "성경", "인문"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/118546092" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "mz-generation-korea", title: "MZ세대 한국생각", subtitle: "", brand: "amazon-books", category: "사회", authorName: "엄경영", authorSlug: "um-kyung-young", publishedAt: "2023-06-20", coverImage: "/images/books/mz-generation-korea.jpg",
    description: "한국의 MZ세대가 사회와 정치를 바라보는 생각을 살펴보는 책입니다.", keywords: ["MZ세대", "한국사회", "사회"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/119328068" }, sectionType: "popular",
  }),

  catalogBook({
    slug: "korean-feng-shui", title: "이것이 한국 풍수다", subtitle: "대자연활용법 창조론", brand: "jipsajae", category: "인문", authorName: "박무승", authorSlug: "park-mu-seung", publishedAt: "2025-12-20", coverImage: "/images/books/korean-feng-shui.jpg",
    description: "대자연을 활용하는 관점에서 한국 풍수의 원리를 설명하는 책입니다.", keywords: ["풍수", "자연", "인문"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/169090824" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "ahn-jung-geun-in-my-heart", title: "내 마음의 안중근", subtitle: "안중근 의사와 여순형무소 간수 일본 헌병 치바 토시치 이야기", brand: "jipsajae", category: "역사", authorName: "사이토 타이켄 저·이송은 역", authorSlug: "saito-taiken", publishedAt: "2024-12-25", coverImage: "/images/books/ahn-jung-geun-in-my-heart.jpg",
    description: "안중근 의사와 여순형무소 간수 치바 토시치의 관계와 당시의 역사적 배경을 다룬 책입니다.", keywords: ["안중근", "한국사", "인물"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/140372283" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "talking-to-grass-flowers-trees", title: "풀, 꽃, 나무에게 말 걸기", subtitle: "", brand: "jipsajae", category: "시", authorName: "김오민", authorSlug: "kim-oh-min", publishedAt: "2023-11-15", coverImage: "/images/books/talking-to-grass-flowers-trees.jpg",
    description: "풀과 꽃과 나무의 속삭임을 따뜻한 시선으로 읽어낸 시집입니다.", keywords: ["시", "꽃", "자연"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/123665266" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "choe-chiwon-set", title: "최치원 1~5 세트", subtitle: "", brand: "jipsajae", category: "소설", authorName: "최진호", authorSlug: "choi-jin-ho", publishedAt: "2021-02-10", coverImage: "/images/books/choe-chiwon-set.jpg",
    description: "고운 최치원의 삶과 사상을 다섯 권에 걸쳐 그린 역사 장편소설 세트입니다.", keywords: ["최치원", "역사소설", "신라"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/97794530" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "golf-is-distance", title: "골프는 거리다", subtitle: "혼자 연습해 만드는 장타스윙 가이드북", brand: "jipsajae", category: "실용", authorName: "김태균", authorSlug: "kim-tae-kyun", publishedAt: "2017-06-30", coverImage: "/images/books/golf-is-distance.jpg",
    description: "혼자 연습하며 장타 스윙을 익힐 수 있도록 구성한 골프 실전 가이드입니다.", keywords: ["골프", "스윙", "장타"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/43246928" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "solaris", title: "솔라리스", subtitle: "", brand: "jipsajae", category: "소설", authorName: "스타니스와프 렘 저·안종설 역", authorSlug: "stanislaw-lem", publishedAt: "2003-04-25", coverImage: "/images/books/solaris.jpg",
    description: "지능을 가진 바다로 알려진 행성 솔라리스를 배경으로 인간 인식의 한계를 탐구하는 SF 소설입니다.", keywords: ["SF", "소설", "솔라리스"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/356504" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "sugeun-dictionary", title: "수근대사전", subtitle: "", brand: "jipsajae", category: "바둑", authorName: "일본기원 저·유재수 역·정연우 감수", authorSlug: "nihon-kiin", publishedAt: "2021-11-15", coverImage: "/images/books/sugeun-dictionary.jpg",
    description: "다양한 바둑 수읽기 상황을 실전에 응용할 수 있도록 정리한 대사전입니다.", keywords: ["바둑", "수읽기", "사전"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/105055188" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "korean-spacing-dictionary", title: "우리말 띄어쓰기 대사전", subtitle: "관용어 사전·격언 사전을 겸한", brand: "jipsajae", category: "국어", authorName: "권오운 편저", authorSlug: "kwon-oh-woon", publishedAt: "2018-10-25", coverImage: "/images/books/korean-spacing-dictionary.jpg",
    description: "한글 맞춤법 규정에 따라 9만여 어휘와 사례, 관용어와 격언을 정리한 띄어쓰기 사전입니다.", keywords: ["띄어쓰기", "국어", "사전"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/65760252" }, sectionType: "popular",
  }),
];

export const publicBooks = books.filter((book) => book.isPublished && !book.sample);

export const brandNames: Record<BrandSlug, string> = publisherNames;

export type PurchaseStore = { key: string; label: string; url: string };

function isOfficialUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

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
