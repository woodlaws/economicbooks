export type BrandSlug = "economic-books" | "amazon-books" | "jipsajae";
export type CoverTone = "navy" | "paper" | "terracotta" | "green" | "charcoal" | "sage";
export type BookSectionType = "latest" | "popular" | "archive";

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
  endorsements?: { quote: string; name: string; title: string }[];
  publisherReview: string;
  tableOfContents: string[];
  authorIntroduction: string;
  authorImage?: string;
  purchaseLinks: PurchaseLinks;
  sectionType: BookSectionType;
  featured: boolean;
  newRelease: boolean;
  isPublished: boolean;
  sample: boolean;
};

type OptionalCatalogFields = "price" | "isbn" | "pageCount" | "publisherReview" | "authorIntroduction" | "featured";
type CatalogBook = Omit<Book, "id" | "publisher" | "coverTone" | "price" | "isbn" | "format" | "pageCount" | "publisherReview" | "tableOfContents" | "authorIntroduction" | "featured" | "newRelease" | "isPublished" | "sample"> & Partial<Pick<Book, OptionalCatalogFields>>;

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
    price: book.price ?? null,
    isbn: book.isbn ?? "",
    format: "",
    pageCount: book.pageCount ?? null,
    publisherReview: book.publisherReview ?? "",
    tableOfContents: [],
    authorIntroduction: book.authorIntroduction ?? "",
    featured: book.featured ?? false,
    newRelease: book.sectionType === "latest",
    isPublished: true,
    sample: false,
  };
}

/**
 * 2026-12-16 업데이트: YES24 출판사별 검색(신상품순·인기도순)과 개별 상품 페이지에서
 * 도서명·저자·출판사·발행일을 다시 확인했습니다. 상세 출처는 BOOK-SOURCES.md에 기록합니다.
 * - latest: 출판사별 YES24 신상품순 최신 도서
 * - popular: 실시간 판매 순위가 아니라 YES24 판매지수·리뷰와 카탈로그 대표성을 참고한 대표 도서
 * - archive: 목록에서는 빠졌지만 상세 페이지 주소를 유지하는 이전 소개 도서
 * - featured: 홈 화면 EDITOR'S PICK (한 권만 지정)
 * 브랜드별로 latest → popular → archive 순서를 지켜야 브랜드 페이지(앞 8권)에 올바르게 노출됩니다.
 */
// 이소은 저자 소개: 2026-12-16 유창언 대표 제공 표지 대지(나도 옷 대지.pdf) 날개 문구 기준. 두 책 상세 페이지에서 함께 씁니다.
// 저자 사진: 경인방송(news.ifm.kr) 2022.07 이미지민 이소은 대표 인터뷰 기사의 프로필 사진(표지 날개 사진과 같은 촬영본)
const leeSoEunImage = "/images/authors/lee-so-eun.jpg";
const leeSoEunBio = "매일 아침 옷장 앞에서 “오늘 뭐 입지?”를 고민하는 사람들에게, 나에게 어울리는 옷을 스스로 고르는 기준을 전하는 20년 경력의 퍼스널 이미지 전문가.\n\n헤어, 메이크업, 패션 스타일링으로 일을 시작해 뮤지컬 <\u2060지킬 앤 하이드\u2060> 내한공연 분장 총감독, 연예인 스타일리스트로 활동했다. 이후 기업의 CEO와 리더, 직장인 등 수많은 사람들을 컨설팅하며, 옷을 잘 입는 비결은 타고난 감각이나 비싼 옷이 아니라 자신에게 어울리는 것을 구분하는 기준에 있음을 알게 되었다.\n\n대학원에서 색채와 이미지 관련 연구들을 수행했고, 현장 경험을 더해 나인이미지(Nine Image) 시스템과 이를 적용한 톤앤나인(Tone&Nine) 이미지 컨설팅을 개발했다.\n\n이미지민(IMAGEMEAN) 대표, AICI(국제 이미지 컨설턴트 협회) 서울지부 부회장. 삼성, SK, LG, POSCO, CJ, DB 등 기업 CEO·리더·임직원 컨설팅과 강연을 해 왔으며, 퍼스널 이미지 관련 지식재산권 16건을 보유하고 있다. KBS <\u2060우리말 겨루기\u2060>, 아리랑TV, MTN 등에 전문가로 출연했다.";

export const books: Book[] = [
  // ── 이코노믹북스 · 최근 출간 ──
  catalogBook({
    slug: "want-to-dress-well", title: "나도 옷 잘 입는다는 소리를 듣고 싶다", subtitle: "이소은과 함께하는 나만의 패션 기준을 만드는 10일", brand: "economic-books", category: "패션·이미지", authorName: "이소은", authorSlug: "lee-so-eun", publishedAt: "2026-12-28", coverImage: "/images/books/want-to-dress-well.jpg",
    // 2026-12-16 유창언 대표 제공 표지 대지(나도 옷 대지.pdf)의 앞표지·뒤표지·날개 문구 기준
    description: "매일 아침 옷장 앞에서 “오늘 뭐 입지?”를 고민하는 사람들에게, 20년 경력의 퍼스널 이미지 전문가 이소은이 나에게 어울리는 옷을 스스로 고르는 기준을 전합니다. 컬러와 체형 등 어울리는 이미지를 중심으로 한 나인이미지(Nine Image) 노하우를 10일 동안 쉽게 따라 할 수 있도록 담았습니다.",
    publisherReview: "“오늘 뭐 입지?” 고민하던 아침이 조금 가벼워지도록, 옷 고르는 기준을 함께 만들어 가는 책",
    targetReaders: [
      "매일 아침 옷장 앞에서 “오늘 뭐 입지?”를 고민하는 분",
      "편안함과 격식 사이에서 늘 애매한 옷차림이 고민인 직장인·강사",
      "비싼 옷보다 나에게 어울리는 옷을 고르는 기준을 갖고 싶은 분",
      "컬러와 스타일로 호감 가는 첫인상을 만들고 싶은 분",
    ],
    endorsements: [
      { quote: "옷장 문을 열 때마다 항상 고민에 빠진다. 편안함을 추구하는 나의 취향을 따라야 할까, 강의가 일상인 직무에 어울리는 격식을 갖춘 옷을 차려입을까? 이러한 딜레마가 있는 사람들에게 이 책은 아하! 그렇구나!를 느끼며, 나를 가장 적절하게 표현하도록 전문적인 도움을 준다.", name: "소영진", title: "을지대학교 대학원 미용화장품과학과 교수" },
      { quote: "아무리 AI 만능시대라고 하지만, 옷만은 개인의 취향이고 선택의 영역이다. 본 저서는 어울리는 이미지를 중심으로 컬러와 체형 등 옷을 선택하는 기준을 폭넓게 제시하고, 옷을 잘 입고 싶은 보통 사람들의 욕망과 그 해결책을 설계했다는 점에서 한 번쯤 읽어볼 만한 책이다.", name: "맹명관", title: "마케팅 스페셜리스트, 『브랜드는 변해도 마케터는 남는다』 저자" },
      { quote: "이 책에서 소개하는 나인이미지의 이론적 바탕에는 테이스트 스케일법이 자리하고 있다. 사람과 이미지가 조화를 이루는 것은 자신만의 아름다움과 개성을 발견하는 중요한 길잡이가 된다. 이 책을 통해 자신의 개성을 발견하고, 그것을 구체적으로 표현하는 방법을 찾을 수 있을 것이다.", name: "가와나미 타카코", title: "테이스트 스케일법 총괄" },
    ],
    authorImage: leeSoEunImage,
    authorIntroduction: `${leeSoEunBio}\n\n지은 책으로 『퍼스널컬러 이미지 마케팅』이 있다.`,
    price: 20000, isbn: "978-89-5775-356-9",
    keywords: ["옷 잘 입는 법", "퍼스널 이미지", "나인이미지", "컬러", "체형", "패션 스타일링"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/207204522" }, sectionType: "latest", featured: true,
  }),
  catalogBook({
    slug: "retirement-planning-at-50", title: "50에 시작하는 은퇴설계", subtitle: "부의 지도를 그리는 연금, 주식투자, 자산관리, 일자리, 행복지도", brand: "economic-books", category: "재테크", authorName: "손갑헌", authorSlug: "son-gap-heon", publishedAt: "2026-12-25", coverImage: "/images/books/retirement-planning-at-50.jpg",
    description: "국민은행 30년 경력의 저자가 연금과 일자리, 배당·리츠·채권 투자로 50부터 준비하는 은퇴설계와 자산관리 방법을 정리한 책입니다.", keywords: ["은퇴설계", "연금", "자산관리"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/204232573" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "lee-boo-jin-charm-management", title: "이부진의 매력경영", subtitle: "시도하지 않으면 바꿀 수 없다", brand: "economic-books", category: "경영", authorName: "이채윤", authorSlug: "lee-chae-yoon", publishedAt: "2026-11-30", coverImage: "/images/books/lee-boo-jin-charm-management.jpg",
    description: "매력·직관·스토리텔링·브랜드·위기 돌파력이라는 키워드로 이부진의 경영 방식을 ‘매력도 자본이다’라는 관점에서 읽어낸 책입니다.", keywords: ["경영", "리더십", "브랜드"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/201557870" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "busy-hair-designer-ai-marketing", title: "예약창 꽉꽉 찬 미용사 텅텅 빈 미용사", subtitle: "대한민국 최초 헤어디자이너를 위한 AI 마케팅 실용서", brand: "economic-books", category: "마케팅", authorName: "김서윤", authorSlug: "kim-seo-yoon", publishedAt: "2025-09-16", coverImage: "/images/books/busy-hair-designer-ai-marketing.jpg",
    description: "스마트플레이스·블로그·인스타그램·유튜브·당근까지 헤어디자이너를 위한 5대 플랫폼 SNS·AI 마케팅 로드맵을 담은 실용서입니다.", keywords: ["미용실 마케팅", "SNS", "AI 마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/153717961" }, sectionType: "latest",
  }),

  // ── 이코노믹북스 · 대표 도서 ──
  catalogBook({
    slug: "chatgpt-marketing", title: "ChatGPT 마케팅", subtitle: "매출 10배 올려주는 ChatGPT와 생성 AI를 활용한 마케팅 비법서", brand: "economic-books", category: "마케팅", authorName: "임헌수", authorSlug: "lim-heon-su", publishedAt: "2025-01-23", coverImage: "/images/books/chatgpt-marketing.jpg",
    description: "ChatGPT와 OpenAI 핵심 서비스의 활용법, 프롬프트 설계부터 생성 AI를 활용한 실전 마케팅 방법까지 정리한 책입니다.", keywords: ["ChatGPT", "생성 AI", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/141382077" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "curation", title: "큐레이션", subtitle: "정보 과잉 시대의 돌파구", brand: "economic-books", category: "비즈니스", authorName: "스티븐 로젠바움 저·이시은 역·임헌수 감수", authorSlug: "steven-rosenbaum", publishedAt: "2019-09-16", coverImage: "/images/books/curation.jpg",
    description: "콘텐츠를 목적에 맞게 가치 있게 구성하고 배포하는 큐레이션의 흐름과 방법을 미디어·광고·커머스 현장 사례로 풀어낸 책입니다.", keywords: ["큐레이션", "콘텐츠", "미디어"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/78651890" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "b2b-sales-standard", title: "B2B 영업의 정석", subtitle: "나는 영업이 두렵지 않다", brand: "economic-books", category: "비즈니스", authorName: "이창주", authorSlug: "lee-chang-ju", publishedAt: "2024-08-05", coverImage: "/images/books/b2b-sales-standard.jpg",
    description: "B2B 산업재 마케팅과 세일즈 현장에서 쌓은 경험을 바탕으로 영업과 리더십의 원칙을 정리한 책입니다.", keywords: ["B2B", "영업", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/129378611" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "before-retirement", title: "퇴직하기 전에 미리 알았더라면", subtitle: "은퇴 후 어떻게 경제적 자유를 얻을 것인가", brand: "economic-books", category: "생애설계", authorName: "이동신", authorSlug: "lee-dong-shin", publishedAt: "2022-08-22", coverImage: "/images/books/before-retirement.jpg",
    description: "조기 퇴직을 직접 겪은 저자가 퇴직 후 30년을 위한 생애설계와 경제적 자유를 얻는 방법을 세밀하게 안내하는 책입니다.", keywords: ["퇴직", "생애설계", "은퇴"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/112015244" }, sectionType: "popular",
  }),

  // ── 이코노믹북스 · 이전 소개 도서 (상세 페이지 유지) ──
  catalogBook({
    slug: "hidden-experts", title: "재야의 고수들", subtitle: "크몽으로 월 1000 버는 18인의 성공 비법", brand: "economic-books", category: "비즈니스", authorName: "이창근·최규문", authorSlug: "lee-chang-geun", publishedAt: "2023-12-20", coverImage: "/images/books/hidden-experts.jpg",
    description: "자신의 재능을 갈고닦아 프리랜서의 삶을 개척한 사람들의 성장 사례를 담은 책입니다.", keywords: ["프리랜서", "재능", "자기고용"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/124325760" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "being-a-boss-is-hard", title: "사장하기 참 어렵네요", subtitle: "사장이라면 꼭 알아야 할 51문 51답", brand: "economic-books", category: "경영", authorName: "윤상필", authorSlug: "yoon-sang-pil", publishedAt: "2023-05-20", coverImage: "/images/books/being-a-boss-is-hard.jpg",
    description: "사업자가 자주 마주하는 노무·세무·회계·리스크 관리 질문과 해법을 51문 51답으로 정리한 책입니다.", keywords: ["경영", "사장", "기업관리"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/118925760" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "dignified-sales", title: "세일즈에 품격을 더하라", subtitle: "성공과 사람 모두를 얻는 리더십과 영업 스킬", brand: "economic-books", category: "영업", authorName: "손갑헌", authorSlug: "son-gap-heon", publishedAt: "2021-12-10", coverImage: "/images/books/dignified-sales.jpg",
    description: "30년 금융 영업 경험을 바탕으로 고객 신뢰, 세일즈 기술, 리더십과 직장 생활의 지혜를 전하는 책입니다.", keywords: ["세일즈", "리더십", "영업"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/105301815" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "smartstore-marketing", title: "스마트스토어(스토어팜) 마케팅", subtitle: "", brand: "economic-books", category: "마케팅", authorName: "임헌수·김태욱", authorSlug: "lim-heon-su-kim-tae-uk", publishedAt: "2018-04-12", coverImage: "/images/books/smartstore-marketing.jpg",
    description: "네이버 스마트스토어 입점과 운영, 상품 노출, 판매 촉진, SNS 확장 전략을 다룬 실전 마케팅 안내서입니다.", keywords: ["스마트스토어", "온라인창업", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/59654523" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "live-commerce-marketing", title: "이것이 라이브커머스 마케팅이다", subtitle: "", brand: "economic-books", category: "마케팅", authorName: "안은재", authorSlug: "ahn-eun-jae", publishedAt: "2021-08-10", coverImage: "/images/books/live-commerce-marketing.jpg",
    description: "라이브커머스 방송 준비부터 판매, 고객 응대까지 현장 경험을 바탕으로 정리한 실전서입니다.", keywords: ["라이브커머스", "판매", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/103153498" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "personal-color-image-marketing", title: "퍼스널컬러 이미지 마케팅", subtitle: "컬러로 어떻게 하면 예뻐질 수 있을까", brand: "economic-books", category: "마케팅", authorName: "이소은", authorSlug: "lee-so-eun", publishedAt: "2021-07-10", coverImage: "/images/books/personal-color-image-marketing.jpg",
    description: "퍼스널컬러를 활용해 자신에게 어울리는 이미지를 찾고 표현하는 방법을 소개하는 책입니다.",
    authorImage: leeSoEunImage,
    authorIntroduction: `${leeSoEunBio}\n\n지은 책으로 『퍼스널컬러 이미지 마케팅』, 『나도 옷 잘 입는다는 소리를 듣고 싶다』가 있다.`,
    keywords: ["퍼스널컬러", "이미지", "마케팅"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/102504750" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "curation-practice", title: "큐레이션 실전편", subtitle: "만족스런 큐레이션을 위한 실질적인 가이드북", brand: "economic-books", category: "비즈니스", authorName: "스티븐 로젠바움 저·엄성수 역·임헌수 감수", authorSlug: "steven-rosenbaum", publishedAt: "2021-04-25", coverImage: "/images/books/curation-practice.jpg",
    description: "정보 과잉 시대에 콘텐츠를 목적에 맞게 선별하고 구성·배포하는 구체적인 큐레이션 방법을 다룬 책입니다.", keywords: ["큐레이션", "콘텐츠", "비즈니스"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/99955402" }, sectionType: "archive",
  }),

  // ── 아마존북스 · 최근 출간 ──
  catalogBook({
    slug: "myo-tsumego", title: "묘(妙)", subtitle: "사활묘수풀이", brand: "amazon-books", category: "바둑", authorName: "하시모토 우타로 저·정원주 편저·서중휘 감수", authorSlug: "hashimoto-utaro", publishedAt: "2026-10-30", coverImage: "/images/books/myo-tsumego.jpg",
    description: "하시모토 우타로 9단이 30년 동안 연재한 사활묘수풀이 가운데 걸작 300문제를 골라 엮은 바둑 수읽기 책입니다.", keywords: ["바둑", "사활", "묘수풀이"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/199520170" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "politics-of-god", title: "하나님의 정치학", subtitle: "예수님파가 걸어가야 할 길", brand: "amazon-books", category: "종교", authorName: "권경희", authorSlug: "kwon-kyung-hee", publishedAt: "2026-09-21", coverImage: "/images/books/politics-of-god.jpg",
    description: "28년차 기자인 저자가 성경의 공의와 정직의 기준으로 신앙과 정치의 관계를 논증하는 책입니다.", keywords: ["신앙", "정치", "성경"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/196674549" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "korean-medicinal-wild-greens-50", title: "한국의 약초산나물 50", subtitle: "", brand: "amazon-books", category: "건강", authorName: "이상각", authorSlug: "lee-sang-gak", publishedAt: "2026-08-25", coverImage: "/images/books/korean-medicinal-wild-greens-50.jpg",
    description: "우리나라 자생 약초산나물 50가지의 효능과 약성, 섭취법을 정리한 약초산나물 안내서입니다.", keywords: ["약초", "산나물", "건강"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/195255540" }, sectionType: "latest",
  }),
  catalogBook({
    slug: "pungak-tsumego", title: "풍각", subtitle: "사활묘수풀이 명작선", brand: "amazon-books", category: "바둑", authorName: "하시모토 우타로 저·정원주 편저", authorSlug: "hashimoto-utaro", publishedAt: "2026-07-25", coverImage: "/images/books/pungak-tsumego.jpg",
    description: "창의적인 발상이 돋보이는 사활 문제 810개로 수읽기 감각을 기르는 하시모토 우타로 9단의 사활묘수풀이 명작선입니다.", keywords: ["바둑", "사활", "수읽기"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/194346754" }, sectionType: "latest",
  }),

  // ── 아마존북스 · 대표 도서 ──
  catalogBook({
    slug: "easy-home-meals", title: "참 쉬운 집밥 요리책", subtitle: "혼자 먹어도, 가족과 함께해도 좋은 211가지 집밥 레시피", brand: "amazon-books", category: "요리", authorName: "노고은", authorSlug: "noh-go-eun", publishedAt: "2026-05-20", coverImage: "/images/books/easy-home-meals.jpg",
    description: "초간단 한 끼부터 국물요리, 밑반찬, 초대요리까지 누구나 따라 할 수 있는 211가지 집밥 레시피를 담은 실용 요리서입니다.", keywords: ["집밥", "요리", "레시피"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/189217447" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "easy-lifetime-side-dishes", title: "참 쉬운 평생 반찬 요리책", subtitle: "요리연구가와 조리명인이 만든 반찬 233", brand: "amazon-books", category: "요리", authorName: "노고은·지희숙", authorSlug: "noh-go-eun", publishedAt: "2022-06-07", coverImage: "/images/books/easy-lifetime-side-dishes.jpg",
    description: "요리연구가와 조리명인이 볶음·조림·무침부터 김치·소스까지 233가지 반찬 비법을 담은 요리책입니다.", keywords: ["반찬", "요리", "레시피"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/109766505" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "easy-finger-food", title: "참 쉬운 핑거푸드 요리책", subtitle: "홈파티 · 케이터링을 위한 레시피 150", brand: "amazon-books", category: "요리", authorName: "노고은·강정욱·정지윤", authorSlug: "noh-go-eun", publishedAt: "2024-10-20", coverImage: "/images/books/easy-finger-food.jpg",
    description: "홈파티와 케이터링에 활용할 수 있는 150가지 핑거푸드 레시피와 실전 운영 팁을 담은 책입니다.", keywords: ["핑거푸드", "요리", "케이터링"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/135440468" }, sectionType: "popular",
  }),
  catalogBook({
    slug: "hilgi-dictionary", title: "힐기사전", subtitle: "", brand: "amazon-books", category: "바둑", authorName: "세고에 겐사쿠 저·정원주 편저", authorSlug: "segoe-kensaku", publishedAt: "2026-03-28", coverImage: "/images/books/hilgi-dictionary.jpg",
    description: "수읽기 훈련을 위해 1,000개의 사활 문제를 맥점과 난이도별로 구성한 바둑 책입니다.", keywords: ["바둑", "사활", "수읽기"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/183756775" }, sectionType: "popular",
  }),

  // ── 아마존북스 · 이전 소개 도서 (상세 페이지 유지) ──
  catalogBook({
    slug: "glorious-solitude", title: "실패해도 오히려 빛나는 당신의 고독", subtitle: "", brand: "amazon-books", category: "에세이", authorName: "류통 저·이지수 역", authorSlug: "liu-tong", publishedAt: "2026-06-25", coverImage: "/images/books/glorious-solitude.jpg",
    description: "고독 이전의 막막함과 고독 이후의 성장을 서른세 편의 이야기로 풀어낸 에세이입니다.", keywords: ["고독", "성장", "에세이"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/192498183" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "designing-seoul-pride", title: "서울시민의 자부심을 디자인하다", subtitle: "‘시스템 디자이너’ 오세훈의 멈추지 않는 도전", brand: "amazon-books", category: "사회", authorName: "오세훈", authorSlug: "oh-se-hoon", publishedAt: "2026-02-13", coverImage: "/images/books/designing-seoul-pride.jpg",
    description: "서울의 정책 결정과 변화가 시민의 일상과 도시의 모습을 어떻게 바꾸었는지 살펴보는 책입니다.", keywords: ["서울", "도시", "정책"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/177190979" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "freedom-to-give-up", title: "포기할 자유", subtitle: "", brand: "amazon-books", category: "소설", authorName: "이재구", authorSlug: "lee-jae-gu", publishedAt: "2025-04-30", coverImage: "/images/books/freedom-to-give-up.jpg",
    description: "삼대에 걸친 한 가족의 부흥과 몰락을 통해 욕망과 현실을 그린 장편소설입니다.", keywords: ["한국소설", "가족", "욕망"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/145581964" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "effortless-english", title: "노력이 필요 없는 영어", subtitle: "", brand: "amazon-books", category: "어학", authorName: "A.J. 호그 저·손경훈 역", authorSlug: "aj-hoge", publishedAt: "2021-08-25", coverImage: "/images/books/effortless-english.jpg",
    description: "TPRS와 소리 중심 학습을 바탕으로 영어 말하기 방법을 제시하는 어학서입니다.", keywords: ["영어", "말하기", "어학"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/103347052" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "stories-about-jesus", title: "예수에 대해 우리가 잘 모르던 이야기", subtitle: "", brand: "amazon-books", category: "인문", authorName: "이종범", authorSlug: "lee-jong-beom", publishedAt: "2023-05-10", coverImage: "/images/books/stories-about-jesus.jpg",
    description: "성경의 기록을 비교하고 해석하며 예수에 관한 스물두 가지 이야기를 살펴보는 책입니다.", keywords: ["예수", "성경", "인문"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/118546092" }, sectionType: "archive",
  }),
  catalogBook({
    slug: "mz-generation-korea", title: "MZ세대 한국생각", subtitle: "", brand: "amazon-books", category: "사회", authorName: "엄경영", authorSlug: "um-kyung-young", publishedAt: "2023-06-20", coverImage: "/images/books/mz-generation-korea.jpg",
    description: "한국의 MZ세대가 사회와 정치를 바라보는 생각을 살펴보는 책입니다.", keywords: ["MZ세대", "한국사회", "사회"], purchaseLinks: { yes24: "https://www.yes24.com/product/goods/119328068" }, sectionType: "archive",
  }),

  // ── 집사재 · 최근 출간 (2026-12-16 확인: 2025-12 이후 신간 없음) ──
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

  // ── 집사재 · 대표 도서 ──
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
