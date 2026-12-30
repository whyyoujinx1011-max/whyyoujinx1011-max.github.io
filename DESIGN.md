# 체크노트(CheckNote) 디자인 시스템 — Editorial v3 "Paper & Ink"

> 최종 갱신: 2026-12-30 · 적용 페이지: 메인, 글 3편, about, privacy, contact, 404
> 스타일: `assets/css/style.css?v=6` · 스크립트: `assets/js/main.js?v=3` · 폰트 CDN: jsDelivr(Pretendard Variable) + Google Fonts(Gowun Batang)

---

## 1. 벤치마킹 리서치 (실제 페이지·CSS 확인)

| 블로그 | 확인한 것 (구조·폰트·컬러·수익화/체류 장치) | 체크노트에 적용한 점 |
|---|---|---|
| **토스피드** (`toss.im/tossfeed`, `blog.toss.im`) | 전용 폰트 `Toss Product Sans`(+Tossface), 잉크 `#191f28` · 본문 회색 `#424242` · 보조 `#6b7684` · 포인트 블루 `#3182f6`. 큰 커버 카드 → 주제별 큐레이션 → 읽는 시간 표시. 문장은 짧고 결론 먼저, 카드 간 여백이 넓다. | 잉크 `#111827`+뮤트 그레이 위계, 카테고리 라벨·읽는 시간 메타, "결론 먼저" 요약 카드와 큰 타이포의 대표 글 카드. |
| **요즘IT** (`yozm.wishket.com`) | `media.wishket.com/fonts/font.css`에서 **Pretendard**(300/400/500/700) 서브셋 사용, 포인트 퍼플 `#5a00db`. 썸네일 그리드 + 읽는 시간 배지 + "인기 글 모음" 모듈, 목록 카드가 균일한 비율. | Pretendard Variable 단일 축 + 세리프 악센트, 3열 노트 그리드(4:3 커버 통일), 읽는 시간 표기. |
| **뱅크샐러드** (`banksalad.com/articles`) | `cdn.banksalad.com/resources/font/pretendard.css` — Pretendard 기반. 직관(결론 요약) 후 논리(표·계산) 순서로 배열하는 정보 설계 철학(디자인 철학 글에서 확인). | 글 상세의 "핵심만 30초 요약" → 핵심 숫자 카드 → 표·계산 순서. 숫자에 `tabular-nums` 적용. |
| **어피티 / 뉴닉** (`uppity.co.kr`) | 뉴스레터형 카드 리스트, 짧은 제목+한 줄 데크, 날짜·섹션 라벨을 작은 캡션으로 처리. 브랜드 톤이 뚜렷한 단일 포인트 컬러. | 브랜드 단일 포인트 컬러(체크 그린), 에디토리얼 인트로의 "이슈 라인", "오늘의 체크" 카드. |

공통 결론: 한국 상위 매거진형 블로그는 모두 **Pretendard 계열의 정제된 그로테스크 + 잉크/뮤트 그레이 + 단일 포인트 컬러 + 넓은 여백 + 카드 비율 통일 + 읽는 시간/카테고리 라벨**을 쓴다. 체크노트는 여기에 **"검증된 숫자"라는 정체성**을 살리기 위해 잉크 블랙 커버 포스터(숫자 중심 타이포)와 세리프(Gowun Batang) 악센트를 더했다.

---

## 2. 디자인 토큰

### 컬러
| 역할 | 값 | 비고 |
|---|---|---|
| 잉크(제목·본문 강조) | `#111827` | 과장된 네온·그림자 없음 |
| 본문 | `#2b3340`, 보조 `#4b5563`, 뮤트 `#6b7280` | `#111827` 계열 |
| 캔버스 | `#ffffff` / 웜 페이퍼 `#f7f6f1` / 헤어라인 `#e7e5df` | 섹션 대비는 페이퍼 톤만 |
| **시그니처 포인트** | **체크 그린 `#0e7a5f`** (딥 `#0a5745`, 소프트 `#e9f4ef`) | 링크·키커·포커스·체크아이콘·진행률 바 |
| 카테고리 서브 톤 | 절세·금융 `#2b4acb` / 정부지원 `#b45309` / IT·트러블슈팅 `#5b3fd1` | 배지·작은 점에만 절제 사용 |
| 커버 포스터 | 잉크 베이스 `#0e131f`·`#15120e`·`#0d0f1a` + 카테고리 액센트(블루 `#7c93ff`, 앰버 `#ff9a4d`, 바이올렛 `#a594ff`) | 그라데이션 없이 플랫 컬러 + 타이포 |

### 타이포그래피
- 기본: `Pretendard Variable` (jsDelivr dynamic subset) — 본문 `17px / 1.82 / -0.018em`, **최대 폭 736px**(본문 단 17px 기준 약 42~44자)
- 세리프 악센트: `Gowun Batang` (400/700, Google Fonts) — 마스트헤드의 "체크", `체크노트의 한마디` 인용, 원칙 번호, 편집자 모노그램
- 위계: H1 `clamp(30~46px)/800/-0.045em` · H2 `22~27px/800/-0.03em`(상단 헤어라인) · H3 `19.5px/800` · 카드 제목 `18.5px/700` · 라벨/키커 `11px/800/0.16em uppercase` · 메타 `12.5~13px`
- 숫자: `font-variant-numeric: tabular-nums` (통계 카드, 표, 날짜, 읽는 시간, 진행률)

### 여백·질감
- 컨테이너: `.wrap 1160px` · 글 페이지 `.post-wrap 1024px`(본문 단 736px + TOC 232px) · 정적 페이지 `.page-wrap 760px`
- 라운드 14~22px, 보더 1px 헤어라인, 그림자 없음(호버 시 `translateY(-4px)` + 보더 잉크)
- 모션: 카드 호버 커버 `scale(1.035)` · 화살표 `translateX(3px)` · `prefers-reduced-motion` 존중

---

## 3. 페이지 구조와 클래스

### 공통 (모든 페이지)
- **스티키 블러 헤더** `.site-header` + `.header-inner`: 로고 마크(체크 그린 사각 + ✓) · `체크노트` · `CheckNote` · 데스크톱 `.site-nav`(홈/절세·금융/정부지원/IT·트러블슈팅/소개/문의) · `.header-actions`(검색 `#search-toggle`, 모바일 메뉴 `#menu-toggle`)
- **스크롤 진행률 바** `.scroll-progress > #scroll-progress-bar` (헤더 하단 2px, `scaleX`)
- **검색 패널** `#search-panel` (헤더 아래 펼침, `/?q=` 이동 · 메인에서는 즉시 필터)
- **모바일 메뉴** `#mobile-nav` (≤960px에서만 노출)
- **푸터** `.site-footer`: 잉크 배경, 브랜드 스테이트먼트 + 탐색/체크노트/편집 3열. 이메일은 푸터에 두지 않고 `about/`·`contact/`·`privacy/`에만 표기.
- JS: `/assets/js/main.js?v=3` (defer)

### 메인 (`index.html`)
1. `.masthead` — 이슈 라인(`CheckNote · Issue 01 · 날짜`) · 대형 H1(세리프 "체크") · 리드 · 검색창 `#site-search` · 인기 키워드 `.kw[data-q]` · 우측 다크 카드 `.today-card`("Today's Check" 3건)
2. `.bento-section#featured` — 대표 글 `.feat-card`(커버 + 본문) + 서브 픽 `.bento-side > .mini-card` 2장
3. `.section.notes#posts` — `.notes-tools`(카테고리 칩 `.chip[data-filter]` + `#result-note`) → `#post-grid` 3열 `.note-card.post-item[data-category][data-title][data-keywords]` → `#empty-state`
4. `.section.section-soft#how` — `.how-grid`(좌: 제목/설명, 우: `.principles` 3개) + `.trust-strip`(공식 자료 대조 · 확인 기준일 표기 · 변경 이력)
5. `.editor-sec#editor` — `.editor-card`(모노그램 `황` · 황재민 · 소개 보기)

### 글 상세 (`posts/<slug>/index.html`)
- `.breadcrumb` → `.post-layout`(좌 `.post` 736px + 우 `.post-aside` sticky 232px)
- `.article-header`: `.article-topline`(배지+읽는 시간) → H1 → `.article-dek`(리드) → `.article-meta`(발행·수정·확인 기준일·읽는 시간 + `.copy-link[data-copy-url]`)
- `.article-cover`: 데스크톱 `.cover-wide`(1200×560 wide 포스터) / ≤640px `.cover-tall`(800×600 4:3 포스터) 자동 전환
- `.toc-mobile`(`<details>` 접이식, ≤960px 표시) / `.post-aside > .toc`(데스크톱, 스크롤 스파이 `.is-active`) + `.aside-card`
- `.article-body`: `.summary-box`(헤더: `30-SECOND SUMMARY` + "핵심만 30초 요약") → 도입부 → `.stat-grid > .stat-card`(핵심 숫자 3) → 섹션 `h2#sec-N` → `.table-wrap > table` + `.table-caption` → `.callout.tip|warn|danger` → `ul.checklist` / `ol.steps`(첫 `<strong>`에 `class="step-title"`) → `.editor-note`(체크노트의 한마디, 세리프) → `.faq > details` → `.sources#sec-N` → `.changelog` → `.disclaimer`
- `.post-bottom`: `.post-nav`(이전/다음) → `.related`(2열 `.note-card`) → `.author-card`
- **AdSense 예약 슬롯(주석만, 화면에 아무것도 렌더링 안 함)**:
  - `<!-- AdSense Slot: article-top ... -->` 도입부·핵심 숫자 카드 아래
  - `<!-- AdSense Slot: article-mid ... -->` 본문 중간(지정한 h2 앞)
  - `<!-- AdSense Slot: article-bottom ... -->` FAQ·공식 출처(`.sources`) 앞
  - 승인 후 주석 자리에만 `<ins class="adsbygoogle">` 코드를 넣는다. 빈 회색 박스·가짜 광고·가짜 `ads.txt` 금지.

### 정적 페이지
- `.page-wrap` > `.page-header`(`.kicker` + H1 + 설명) > `.page-body` (about/contact/privacy) · `404.html` `.notfound`

---

## 4. 커버 포스터 SVG 규격 (새 글 작성 시)
- 시리즈 규칙: **플랫 잉크 배경 + 상단 `CHECKNOTE / 카테고리` 라인 + 큰 숫자/타이포 + 한 가지 카테고리 액센트**. 그라데이션·클립아트·외부 이미지 금지.
- 변형 3종을 같은 함수에서 생성(현재 빌드 스크립트 `/workspace/tmp/checknote-build/build.py`의 `cover_tax/cover_gov/cover_it` 참고):
  - `wide`: `viewBox="0 0 1200 560"` → 글 상세 커버 + 메인 대표 글
  - `card`: `viewBox="0 0 800 600"` → 메인 노트 카드·관련 글 카드 + 모바일 커버
  - `square`: `viewBox="0 0 600 600"` → 메인 서브 픽 썸네일
- 패턴 `id`는 변형별로 다르게(`tx-w`, `tx-c`, `tx-s` 등). 그라데이션을 쓰지 않으므로 ID 충돌 없음.
- 카테고리 액센트: `tax #7c93ff / bg #0e131f`, `gov #ff9a4d / bg #15120e`, `it #a594ff / bg #0d0f1a`.
- 글 상세 마크업:
  ```html
  <figure class="article-cover">
    <span class="cover-wide"><!-- 1200x560 SVG --></span>
    <span class="cover-tall"><!-- 800x600 SVG --></span>
  </figure>
  ```
- 메인 대표 글도 같은 구조(`<div class="feat-cover">`), 노트 카드·관련 글은 `card`만 `<div class="note-cover">`, 서브 픽은 `square`만 `<div class="mini-cover">`.

---

## 5. 새 글 추가 체크리스트 (요약 — 상세는 운영 가이드 §2·§6)
1. `posts/<slug>/index.html` 생성: 기존 글 구조 복사 후 `<head>`(title/description/canonical/OG/JSON-LD Article·BreadcrumbList·FAQPage)와 본문 교체. `theme-color #0e7a5f`, `style.css?v=6`, `main.js?v=3`, Gowun Batang 링크 유지.
2. 본문에 `.summary-box`(30-SECOND SUMMARY), `.stat-grid`(검증된 숫자 3개만), AdSense Slot 주석 3곳, `.editor-note`, `.faq`, `.sources`, `.changelog`, `.disclaimer` 포함.
3. `index.html`: `.bento-side`/`.feat-card` 최신 픽 갱신 + `#post-grid` 맨 앞에 `.note-card.post-item` 추가(`data-category`, `data-title`, `data-keywords`) + `#result-note` "전체 노트 N편".
4. `posts.json`, `sitemap.xml` 갱신 → `git add -A && git commit && git push origin main` → 라이브 200 확인.
5. CSS/JS를 고쳤다면 모든 HTML의 `?v=` 버전을 올린다.
