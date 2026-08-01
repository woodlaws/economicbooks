# 이코노믹북스 통합 홈페이지

이코노믹북스·아마존북스·집사재를 하나의 출판 철학 아래 소개하는 Next.js 다페이지 홈페이지입니다. 현재 콘텐츠는 유창언 대표님 시연을 위한 1차 제안용 SAMPLE이며, 확인되지 않은 정보는 실제 정보처럼 공개하지 않습니다.

## 실행 방법

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 엽니다. 최종 확인은 `pnpm build`로 진행합니다.

## 실제 콘텐츠 교체 방법

관리자는 아래 네 곳만 수정하면 목록, 상세 페이지, 검색, 필터, sitemap에 자동 반영됩니다.

1. `src/data/books.ts` — 관리용 SAMPLE과 검증 완료 도서의 제목, 저자, 상세정보, 구매 링크
2. `src/data/authors.ts` — 저자 이름, 소개, 프로필 이미지
3. `src/data/brands.ts` — 브랜드 소개, 분야, 핵심 가치, 적합 원고
4. `public/images` — 실제 도서 표지, 저자 사진, 브랜드 이미지

출판사 연락처와 대표 정보는 `src/data/site.ts`에서 관리합니다.

### 도서 한 권 교체 순서

1. 실제 표지를 `public/images/books/브랜드-slug/도서-slug.webp`에 저장합니다.
2. `src/data/books.ts`의 해당 SAMPLE 항목을 실제 정보로 바꿉니다.
3. `coverImage`에 `/images/books/도서-slug.webp`를 입력합니다.
4. `sample`을 `false`, `isPublished`를 `true`로 바꿉니다. 두 조건을 모두 충족한 도서만 공개 목록·상세페이지·sitemap에 반영됩니다.
5. 확인한 온라인 서점의 개별 상품 URL만 `purchaseLinks`에 입력합니다. 검색·전자책·중고책 URL은 사용하지 않습니다.
6. 검색 키워드 자료가 있으면 `keywords: ["키워드 1", "키워드 2"]`를 추가합니다.
7. 추천 독자 자료가 있으면 `targetReaders: ["추천 대상 1", "추천 대상 2"]`를 추가합니다. 확인되지 않았다면 필드를 생략합니다.

```ts
purchaseLinks: {
  kyobo: "https://product.kyobobook.co.kr/detail/상품번호",
  yes24: "https://www.yes24.com/product/goods/상품번호",
  aladin: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=상품번호",
  naver: "https://search.shopping.naver.com/book/catalog/상품번호",
}
```

교보문고·YES24·알라딘·네이버도서와 기타 공식 구매처를 지원합니다. 빈 링크나 `#`은 사용하지 않으며 URL이 하나도 없으면 ‘구매처 확인 중’으로 표시됩니다. 검증 과정과 출처는 `BOOK-SOURCES.md`에 기록합니다.

### 이미지 권장 규격

- 도서 표지: 세로형 WebP/JPG, 약 1200×1760px
- 저자 프로필: 정사각형 WebP/JPG, 약 1000×1000px
- 소셜 공유 이미지: `public/og.png`

이미지가 없으면 브랜드 색상을 사용한 자체 제작형 SAMPLE 표지가 자동으로 표시됩니다.

## 실제 접수 시스템 연결

원고 투고 UI는 `src/components/forms/SubmissionForm.tsx`, 검증 로직은 `src/components/forms/useDemoForm.ts`로 분리되어 있습니다. 현재는 입력 내용을 전송하거나 저장하지 않습니다. 추후 Google Forms, Formspree 또는 별도 API를 연결할 때 검증 로직은 유지하고 제출 함수만 교체할 수 있습니다.

## 노션 출판 소식 게시판

`/news`와 `/news/[slug]`는 Notion 데이터베이스를 출판사 전용 CMS로 사용합니다. 일반 방문자가 글을 작성하거나 댓글을 남기는 게시판이 아니며, Notion에서 `공개 여부`를 체크한 관리자 게시글만 홈페이지에 표시됩니다.

### 필요한 환경변수

```env
NOTION_TOKEN=secret_xxx
NOTION_NEWS_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

`NOTION_TOKEN`은 서버에서만 사용되며 `NEXT_PUBLIC_` 접두사를 붙이면 안 됩니다. 실제 토큰은 `.env.example`이나 Git에 저장하지 마세요. 최신 Notion API에서는 데이터베이스 안의 데이터 소스를 조회하므로 `NOTION_NEWS_DATABASE_ID`에는 데이터 소스 ID를 권장합니다. 데이터베이스 컨테이너 ID를 넣어도 첫 번째 데이터 소스를 자동으로 확인합니다.

### Integration 및 데이터베이스 준비

1. Notion 개발자 페이지에서 Internal Integration을 만들고 읽기 권한을 설정합니다.
2. “이코노믹북스 출판 소식” 데이터베이스 우측 상단의 `Add connections`에서 Integration을 연결합니다.
3. 아래 속성을 정확한 한글 이름과 타입으로 만듭니다.

| 속성 | 타입 | 값/용도 |
| --- | --- | --- |
| 제목 | Title | 게시글 제목 |
| Slug | Rich text | 영문 소문자와 하이픈 URL |
| 카테고리 | Select | 공지사항, 신간 소식, 이벤트, 언론보도 |
| 출판 브랜드 | Select | 이코노믹북스, 아마존북스, 집사재 |
| 요약 | Rich text | 목록과 소개 문장 |
| 대표 이미지 | Files & media | 카드·상세 대표 이미지 |
| 관련 도서 | Rich text | 관련 도서명 |
| 작성일 | Date | 게시일 |
| 공개 여부 | Checkbox | 체크된 글만 공개 |
| 고정 여부 | Checkbox | 주요 소식 상단 배치 |
| SEO 설명 | Rich text | 없으면 요약 사용 |

게시글을 공개하려면 제목, Slug, 카테고리, 출판 브랜드, 요약, 작성일을 입력하고 마지막으로 `공개 여부`를 체크합니다. Slug는 `new-book-announcement`처럼 영문 소문자·숫자·하이픈만 사용합니다.

Vercel에서는 프로젝트의 Settings → Environment Variables에 두 값을 등록하고 재배포합니다. 목록과 본문은 600초 동안 캐시되므로 Notion에서 수정한 내용이 홈페이지에 반영되기까지 최대 약 10분이 걸릴 수 있습니다.

상세 연결 절차는 [docs/notion-news.md](./docs/notion-news.md)를 확인하세요.

향후 개선 항목:

- 중첩 블록·서식·링크 등 본문 블록 렌더링 고도화
- 외부 호스트 대표 이미지 최적화
- 게시글 검색
- 페이지네이션
- 관리자 미리보기

## 배포

GitHub 저장소를 Vercel에 연결하면 Next.js 프로젝트로 자동 인식됩니다. 배포 환경 변수 `NEXT_PUBLIC_SITE_URL`에 실제 도메인을 설정해야 canonical, Open Graph, sitemap 주소가 올바르게 생성됩니다.

실제 자료 요청 목록은 [CONTENT-CHECKLIST.md](./CONTENT-CHECKLIST.md)를 확인하세요.
