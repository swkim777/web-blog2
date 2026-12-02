# Jowon.log — 개인 일상·여행·에세이 블로그

일상과 여행, 사소한 순간들을 사진과 글로 기록하기 위해 **Astro**와 **Tailwind CSS**로 구축한 정적 개인 블로그입니다.

- **배포 URL**: `https://swkim777.github.io/web-blog2/`

---

## 주요 기능

- **비주얼 포토 그리드**: 메인 화면에서 썸네일 사진 중심의 3열 반응형 카드 그리드 제공
- **카테고리 & 태그 필터링**: `여행`, `일상`, `에세이` 카테고리 및 태그별 실시간 필터링
- **라이트 / 다크 모드**: 시스템 설정 연동 및 `localStorage` 기반 테마 전환 토글
- **클라이언트 정적 검색**: `Pagefind`를 활용한 한국어 제목·본문 키워드 검색 모달 (`Ctrl/Cmd + K`)
- **이미지 라이트박스 뷰어**: 포스트 내 커버 및 본문 이미지 클릭 시 전체 화면 확대 및 좌우 넘겨보기 지원
- **소개(About) 페이지**: 프로필 이미지(`assets/jowon.jpg`) WebP 자동 최적화 및 소개 섹션
- **관리 모드(`/admin`)**: GitHub Personal Access Token(PAT) 본인 인증 후 웹에서 직접 새 카드·이미지 업로드 및 자동 커밋/배포
- **GitHub Pages 자동 배포**: `main` 브랜치 푸시 시 GitHub Actions를 통한 빌드 및 배포 자동화

---

## 기술 스택

| 구분 | 기술 |
| :--- | :--- |
| **프레임워크** | [Astro 5](https://astro.build/) (`@astrojs/mdx`) |
| **스타일링** | [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| **검색 엔진** | [Pagefind](https://pagefind.app/) |
| **콘텐츠 관리** | 로컬 Markdown / MDX (`src/content/posts/`) |
| **배포** | GitHub Pages + GitHub Actions |

---

## 프로젝트 구조

```text
web-blog2/
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 자동 빌드·배포 워크플로우
├── assets/
│   └── jowon.jpg               # 프로필 원본 이미지
├── src/
│   ├── assets/covers/          # 포스트 커버 이미지
│   ├── components/
│   │   ├── Lightbox.astro      # 이미지 확대 보기 모달
│   │   └── PostCard.astro      # 포토 그리드 카드 컴포넌트
│   ├── content/posts/          # Markdown 블로그 포스트 저장소
│   ├── layouts/
│   │   └── BaseLayout.astro    # 공통 헤더, 푸터, 다크 모드, 검색 모달
│   ├── pages/
│   │   ├── index.astro         # 메인 포토 그리드 & 필터 페이지
│   │   ├── about.astro         # 소개 페이지
│   │   ├── admin.astro         # 소유자 전용 카드 추가(관리 모드) 페이지
│   │   └── posts/[...slug].astro # 글 상세 페이지
│   ├── styles/
│   │   └── global.css          # Tailwind 설정 및 본문 타이포그래피
│   ├── utils/
│   │   └── url.ts              # base 경로 조합 및 날짜 포맷 유틸
│   └── content.config.ts       # Astro Content Collections 스키마
├── astro.config.mjs            # site 및 base(/web-blog2) 설정
└── package.json
```

---

## 로컬 실행 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```
> 개발 서버 주소: `http://localhost:4321/web-blog2/`

### 3. 정적 빌드 및 검색 인덱스 포함 미리보기
```bash
npm run build
npm run preview
```
`npm run build` 실행 시 `astro build` 후 `pagefind --site dist`가 함께 실행되어 검색 인덱스가 생성됩니다.

---

## 새 글 작성 방법

`src/content/posts/` 디렉터리에 `.md` 또는 `.mdx` 파일을 추가하고 아래와 같이 Frontmatter를 작성합니다.

```markdown
---
title: "글 제목을 입력하세요"
description: "글 목록 카드와 검색 결과에 표시될 요약 문구입니다."
pubDate: 2026-12-02
category: "여행" # "일상" | "여행" | "에세이" 중 선택
tags: ["태그1", "태그2"]
coverImage: "../../assets/covers/jeju-autumn.svg"
coverAlt: "대표 이미지 설명"
---

여기에 마크다운 본문을 작성합니다.
```

---

## GitHub Pages 배포 가이드

1. 이 저장소를 GitHub(`https://github.com/swkim777/web-blog2`)의 `main` 브랜치로 푸시합니다.
2. GitHub 저장소의 **Settings → Pages → Build and deployment → Source** 항목을 **`GitHub Actions`**로 설정합니다.
3. `.github/workflows/deploy.yml` 워크플로우가 실행되며 배포가 완료됩니다.
