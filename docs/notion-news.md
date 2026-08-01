# 노션 출판 소식 연결 안내

이 문서는 Notion의 “이코노믹북스 출판 소식” 데이터베이스를 홈페이지 `/news`와 연결하는 순서를 설명합니다.

## 1. 데이터베이스 만들기

Notion에서 새 데이터베이스를 만들고 이름을 `이코노믹북스 출판 소식`으로 지정합니다. 아래 속성 이름과 타입은 코드에서 그대로 사용하므로 띄어쓰기까지 동일해야 합니다.

- [ ] 제목 — Title
- [ ] Slug — Rich text
- [ ] 카테고리 — Select: 공지사항, 신간 소식, 이벤트, 언론보도
- [ ] 출판 브랜드 — Select: 이코노믹북스, 아마존북스, 집사재
- [ ] 요약 — Rich text
- [ ] 대표 이미지 — Files & media
- [ ] 관련 도서 — Rich text
- [ ] 작성일 — Date
- [ ] 공개 여부 — Checkbox
- [ ] 고정 여부 — Checkbox
- [ ] SEO 설명 — Rich text

## 2. Integration 만들기

1. [Notion Integrations](https://www.notion.so/my-integrations)에서 새 Internal Integration을 만듭니다.
2. 콘텐츠 읽기 권한을 허용합니다.
3. Internal Integration Token을 발급받습니다.
4. 토큰은 메신저나 공개 문서에 공유하지 말고 배포 환경변수에만 저장합니다.

## 3. 데이터베이스에 연결하기

1. 데이터베이스 우측 상단 `•••` 메뉴를 엽니다.
2. `Add connections`에서 위 Integration을 선택합니다.
3. 데이터베이스 또는 데이터 소스 ID를 확인합니다.
4. 최신 Notion API에서는 데이터 소스 ID 사용을 권장합니다. 이 프로젝트는 데이터베이스 컨테이너 ID가 입력되면 첫 번째 데이터 소스를 자동 확인합니다.

## 4. 환경변수 등록하기

로컬 개발에서는 `.env.local`에 다음 값을 넣습니다. `.env.local`은 Git에 커밋하지 않습니다.

```env
NOTION_TOKEN=secret_xxx
NOTION_NEWS_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Vercel에서는 프로젝트의 Settings → Environment Variables에서 같은 두 값을 Production, Preview, Development 환경에 필요한 범위로 등록한 후 재배포합니다.

## 5. 글 공개하기

1. 제목 입력
2. Slug 입력 — 예: `economicbooks-homepage-open`
3. 카테고리 선택
4. 출판 브랜드 선택
5. 요약 입력
6. 작성일 입력
7. 필요하면 대표 이미지, 관련 도서, SEO 설명 입력
8. 중요 공지는 고정 여부 체크
9. 공개 여부 체크
10. `/news`와 `/news/[slug]`에서 노출 확인

제목·Slug·카테고리·출판 브랜드·작성일 중 하나가 없거나 Slug 형식이 잘못된 글은 공개 목록에서 제외됩니다. Notion 데이터는 600초 동안 캐시되므로 수정 후 최대 약 10분 뒤 반영될 수 있습니다.

## 6. 오류 점검

- 글이 보이지 않으면 `공개 여부`와 필수 속성을 확인합니다.
- 403 또는 404 오류가 나면 데이터베이스의 `Add connections` 설정을 확인합니다.
- 환경변수 이름에 `NEXT_PUBLIC_`을 붙이지 않습니다.
- 서버 로그에는 상태 코드와 오류 원인만 남고 토큰은 출력되지 않습니다.

## 향후 TODO

- 중첩 목록, 링크, 강조, 토글 등 본문 블록 지원 확대
- 외부 이미지 호스트 최적화
- 검색 기능
- 페이지네이션
- 관리자 미리보기
