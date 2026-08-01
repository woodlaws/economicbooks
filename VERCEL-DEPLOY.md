# GitHub·Vercel 배포 안내

이 패키지는 `woodlaws/economicbooks` 저장소의 루트에 그대로 넣어 사용할 수 있는 Next.js 프로젝트입니다.

## 1. GitHub에 올리기

1. ZIP 파일을 압축 해제합니다.
2. 압축 해제된 파일과 폴더를 GitHub 저장소 루트에 복사합니다.
3. `.next`, `node_modules`, `.env.local`, `.vercel` 폴더는 올리지 않습니다.
4. 변경사항을 커밋하고 기본 브랜치에 푸시합니다.

권장 커밋 메시지:

```text
feat: complete Economic Books publisher website
```

## 2. Vercel 프로젝트 연결

1. Vercel에서 **Add New → Project**를 선택합니다.
2. GitHub의 `woodlaws/economicbooks` 저장소를 선택합니다.
3. Framework Preset은 **Next.js**를 사용합니다.
4. Root Directory는 저장소 루트(`.`)로 둡니다.
5. Install Command와 Build Command는 자동 감지 값을 사용합니다.

이 프로젝트의 기준 명령은 다음과 같습니다.

```text
Install: pnpm install --frozen-lockfile
Build: pnpm build
```

## 3. Vercel 환경변수

Vercel의 **Project Settings → Environment Variables**에서 아래 값을 등록합니다.

### 필수

```text
NEXT_PUBLIC_SITE_URL=https://economicbooks.vercel.app
```

커스텀 도메인을 연결하면 해당 값도 실제 대표 도메인으로 변경합니다.

### 출판 소식 Notion 연동 시 필요

```text
NOTION_TOKEN=실제_Notion_통합_토큰
NOTION_NEWS_DATABASE_ID=실제_Notion_데이터소스_ID
```

`NOTION_TOKEN`은 GitHub, `.env.example`, 공개 문서에 입력하지 않습니다. Vercel 환경변수에만 저장합니다.

## 4. 배포 확인

배포가 끝나면 아래 경로를 확인합니다.

- `/`
- `/books`
- `/brands`
- `/about`
- `/news`
- `/submission`
- `/robots.txt`
- `/sitemap.xml`

Open Graph와 canonical URL이 이전 주소를 가리키면 `NEXT_PUBLIC_SITE_URL` 값을 확인한 뒤 Vercel에서 다시 배포합니다.

