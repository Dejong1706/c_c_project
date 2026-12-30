# 가이드(콘텐츠) 페이지 추가 가이드

> 시작 전에 [`docs/content-rules.md`](content-rules.md)(출처·표현·일관성 규칙)를 먼저 확인할 것.

`/guides/<slug>` 형태의 글(How-to, 레퍼런스) 추가 시 따라야 하는 패턴. 기존 가이드가 이 구조를 쓰고 있음 (`how-to-mix-concrete-by-hand.tsx`, `brick-mortar-mix-ratio.tsx` 등 참고).

## 1. 파일 위치

```
app/guides/content/<slug>.tsx
```

파일 하나 = 가이드 하나. 컴포넌트만 export하고, 라우팅 연결은 별도 파일들에서 한다 (3번 참고).

## 2. 콘텐츠 파일 구조

```tsx
import Link from "next/link";
import {
  Breadcrumb,
  GuideTable,
  NoteBox,
  IntroText,
  RelatedGuides,
  Source,
  Sources,
  formula,
  listItem,
  paragraph,
  sectionHeading,
  link,
  td,
  th,
} from "./shared"; // 필요한 것만 import

const faqs = [{ question: "...", answer: "..." }, /* 4~5개 */];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "...",
  description: "...",
  // 아래 필드는 전부 필수 (Google Article 리치 결과). 내용을 고칠 때마다 dateModified와 registry의 lastModified를 같은 날짜로 갱신
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/<slug>" },
  datePublished: "YYYY-MM-DD",
  dateModified: "YYYY-MM-DD",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

export default function XxxGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article style={{ maxWidth: "680px" }}>
        <Breadcrumb current="..." /> {/* ⚠️ 빠뜨리기 쉬움 — 거의 모든 가이드 첫 줄에 있음 */}
        <header style={{ marginBottom: "24px" }}>
          <span style={{ /* 카테고리 뱃지 — 인라인 그대로 둬도 됨 */ }}>Concrete</span>
          <h1 style={{ /* ... */ }}>제목</h1>
          <p style={{ /* ... */ }}>한 문단 소개</p>
        </header>

        <h2 style={sectionHeading}>섹션 제목</h2>
        <p style={paragraph}>본문...</p>

        {/* 공식/숫자 강조 */}
        <div style={formula}>Posts = ⌈Length ÷ Spacing⌉ + 1</div>

        {/* 표 */}
        <GuideTable>
          <thead><tr><th style={th}>...</th></tr></thead>
          <tbody><tr><td style={td}>...</td></tr></tbody>
        </GuideTable>

        {/* 보조 설명/주의사항 */}
        <NoteBox>참고: ...</NoteBox>

        {/* CTA — 관련 계산기로 링크 */}
        <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "10px", padding: "16px 20px", margin: "24px 0" }}>
          <Link href="/xxx-calculator" style={{ /* 버튼 스타일 */ }}>Use the Xxx Calculator →</Link>
        </div>

        {/* 관련 가이드·계산기 (선택) — h2 포함, 목차에 자동 반영 */}
        <RelatedGuides
          links={[
            { href: "/guides/other-slug", label: "Other Guide Title", description: "한 줄 설명" },
          ]}
        />

        <h2 style={sectionHeading}>FAQ</h2>
        {faqs.map((f) => (
          <div key={f.question} style={{ marginBottom: "16px" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 600 }}>{f.question}</h3>
            <p style={{ fontSize: "14px", color: "var(--text-2)" }}>{f.answer}</p>
          </div>
        ))}

        <Sources checked="21 December 2026">
          <Source>
            기관, <em>문서 제목</em> (판·날짜), 조항: 이 가이드가 쓴 내용.
          </Source>
        </Sources>
      </article>
    </>
  );
}
```

### 지켜야 할 것

- **`<Breadcrumb current="제목" />`을 `<article>` 바로 안, 맨 위에 넣을 것.** 빠뜨리면 다른 가이드와 비주얼이 달라짐.
- **표/노트 박스는 직접 `<table>`, `<div>`로 짜지 말고 `./shared`의 `GuideTable`/`NoteBox`를 쓸 것.** `sectionHeading`, `paragraph`, `formula`, `listItem`, `td`, `th`도 마찬가지로 매번 새로 선언하지 말고 `shared.tsx`에서 import. (직접 베껴서 새로 선언한 가이드가 과거에 두세 개 있었는데, 전부 나중에 `shared.tsx` 쓰는 걸로 통일함.)
- **TOC(우측 "On this page")는 `<h2>` 태그를 자동으로 긁어서 만든다** (`app/guides/[slug]/TableOfContents.tsx`). `<h2 style={sectionHeading}>`로 섹션을 나누면 자동으로 목차에 들어간다 — 별도 설정 불필요.
- **출처는 맨 끝 `<Sources checked="확인한 날">` + `<Source>`로.** 실제로 읽은 문서만 적는다(판·조항·날짜). 유료 표준을 다른 자료의 인용으로만 봤으면 "as quoted by …"처럼 그렇게 적는다. `checked`는 그 출처와 본문을 대조한 날(history.md 기록과 같게).
- JSX 텍스트에 `'`, `"`를 직접 쓰면 `react/no-unescaped-entities` ESLint 에러가 난다. `&apos;` / `&quot;`로 쓸 것 (예: `don&apos;t`, `1/8&quot;`).
- 표에 인치(`"`)·mm 등 단위를 같이 적을 때는 변환값이 실제로 맞는지 검산할 것 (예: `3/16" = 4.76mm`, `1/4" = 6.35mm` — 괄호 안 mm 값과 안 맞으면 그대로 들어가는 경우가 있었음).

## 3. 연결해야 할 2곳

| 파일 | 무엇을 추가 |
|---|---|
| `app/registry/guides.ts` | `guides` 배열에 항목 하나: `slug`, `category`, `cardTitle`·`cardDescription`(`/guides` 카드), `title`(60자 이하)·`description`(160자 이하)·`keywords`(메타), `crumb`(본문 `<Breadcrumb current>`와 같은 문구), `lastModified`. 배열 순서 = `/guides` 카드 순서 |
| `app/guides/[slug]/page.tsx` | 콘텐츠 컴포넌트 import + `contentMap`에 `"<slug>": Component` 추가. **빠뜨리면 타입 에러**가 난다 |

`/guides` 카드, 메타데이터, BreadcrumbList, 정적 경로, sitemap은 registry에서 자동으로 만들어진다.

### `category` 주의사항

`category`는 `app/guides/GuidesClient.tsx`의 `CATEGORY_ORDER`에 있는 값만 쓸 수 있다(다른 값이면 타입 에러). 새 카테고리가 필요하면 그 배열에 추가한다. 배열 순서 = 필터 탭 순서이고, 가이드가 없는 카테고리는 탭에 나오지 않는다.

## 4. 마지막 체크리스트

- [ ] `pnpm exec tsc --noEmit -p .` 통과
- [ ] `pnpm exec eslint app/guides/content/<slug>.tsx` 통과 (unescaped entities, 미사용 변수 확인)
- [ ] `Breadcrumb` 넣었는지, `shared.tsx` 스타일 썼는지 확인
- [ ] `articleSchema`에 `mainEntityOfPage`·`datePublished`·`dateModified`·`author`·`publisher`·`image` 전부 있는지 확인 (`url`만 넣고 빠뜨린 가이드가 4개 있었음, 2026-10-28 보완)
- [ ] `app/registry/guides.ts`와 `[slug]/page.tsx`의 `contentMap` 두 곳에 추가
- [ ] `/guides` 카드와 `/sitemap.xml`에 새 경로가 보이는지 확인
- [ ] `README.md`의 가이드 목록과 개수 갱신
- [ ] `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/guides/<slug>` → 200 확인
