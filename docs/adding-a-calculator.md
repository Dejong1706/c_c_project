# 계산기 페이지 추가 가이드

> 시작 전에 [`docs/content-rules.md`](content-rules.md)(출처·표현·일관성 규칙)를 먼저 확인할 것.

새 계산기를 추가할 때 따라야 하는 패턴. 기존 계산기들(`mortar-calculator`, `excavation-calculator`, `brick-calculator` 등)이 전부 이 구조를 따르고 있으니, 헷갈리면 그 파일들을 참고할 것.

## 1. 파일 구조

```
app/<slug>-calculator/
  page.tsx       # 메타데이터, FAQ, CalcSchema, <XxxCalc /> 렌더만
  XxxCalc.tsx    # "use client" 컴포넌트 — 실제 입력/계산 로직
```

## 2. `XxxCalc.tsx` — 계산 컴포넌트

```tsx
"use client";
import { useState, useMemo } from "react";
import CalcShell from "../components/CalcShell";
import Field from "../components/Field";
import WasteSlider from "../components/WasteSlider"; // waste %가 있는 계산기만

type UnitLen = "ft" | "m"; // 또는 "m" | "ft" — 단위 변환용
const toFt: Record<UnitLen, number> = { ft: 1, m: 3.28084 };
```

- 여러 종류(타입)가 있는 계산기는 `Record<Key, {...}>` + `ORDER` 배열 + `.map()`으로 라벨 추출하는 패턴을 쓴다 (`mortar-calculator`의 `MORTAR_TYPES`/`TYPES_ORDER` 참고).
- `useState`로 입력값은 전부 **문자열**로 관리 (`useState("")`), 숫자는 `useMemo` 안에서 `parseFloat(value) || 0`으로 변환.

### `results` — 가장 흔한 실수

```tsx
const results = useMemo(() => {
  const L = (parseFloat(length) || 0) * toFt[lengthUnit];
  const valid = L > 0; // 또는 필요한 조건 전부

  return [
    {
      label: "...",
      value: valid ? someValue : "—",   // ⚠️ 절대 빈 배열을 return하지 말 것
      unit: "...",
      tier: 1 as const, // 1=메인 강조, 2=중간 2열, 3=작은 박스
    },
    // ...
  ];
}, [length, lengthUnit /* 사용한 모든 state */]);
```

**`if (조건) return [];` 패턴은 금지.** `CalcShell`은 `results.find(r => r.tier === 1) ?? results[0]`로 1순위 결과를 꺼내는데, `results`가 빈 배열이면 `undefined.label`을 읽다가 런타임 500 에러가 난다. 입력이 비어 있거나 잘못됐을 때는 각 행의 `value`를 `"—"`로 채워서 **항상 길이가 있는 배열**을 반환해야 한다. (`fence-calculator`, `flooring-calculator`에서 실제로 이 버그가 나서 수정한 적 있음.)

- `tier: 3`을 나중에 `rows.push(...)`로 조건부 추가하는 경우, 처음 배열 리터럴에 `tier`가 `1 | 2`만 있으면 TS가 그 타입으로 추론해버려서 `tier: 3` push 시 컴파일 에러가 난다. 이럴 땐 `rows`에 명시적으로 타입을 적어줄 것:
  ```tsx
  const rows: { label: string; value: string | number; unit: string; tier: 1 | 2 | 3 }[] = [...]
  ```

### `inputs` / `CalcShell`

```tsx
return (
  <CalcShell
    title="Xxx calculator"
    description="..."
    types={TYPES}              // 여러 타입 탭이 있을 때만
    onTypeChange={setTypeIdx}
    inputs={inputs}
    results={results}
    notice="계산 근거(공식, 가정값)를 한 문단으로"
    related={[
      { href: "/other-calculator", label: "...", desc: "..." },
    ]}
  />
);
```

`Field`/`WasteSlider` props는 `app/components/Field.tsx`, `app/components/WasteSlider.tsx` 참고.

## 3. `page.tsx` — 메타데이터 + FAQ

```tsx
import type { Metadata } from "next";
import { siteOpenGraph } from "../shared-metadata";
import CalcSchema from "../components/CalcSchema";
import CalcFaq from "../components/CalcFaq";
import RelatedGuides from "../components/RelatedGuides";
import XxxCalc from "./XxxCalc";

export const metadata: Metadata = {
  title: "Xxx Calculator — ... | BuildCalc",
  description: "...",
  keywords: ["...", "..."],
  alternates: { canonical: "/xxx-calculator" },
  openGraph: {
    ...siteOpenGraph, // 빠뜨리면 og:site_name·og:image가 사라짐
    type: "website",
    title: "...",       // title과 동일
    description: "...", // description과 동일
    url: "https://buildcalczone.com/xxx-calculator",
  },
};

const faqs = [{ question: "...", answer: "..." }, /* 4~5개 */];

export default function XxxCalculatorPage() {
  return (
    <>
      <CalcSchema
        name="Xxx Calculator"
        description="..."
        url="https://buildcalczone.com/xxx-calculator"
        faqs={faqs}
      />
      <XxxCalc />
      <RelatedGuides
        guides={[
          { href: "/guides/xxx-guide-slug", label: "Guide Title" },
        ]}
      />
      <CalcFaq faqs={faqs} />
    </>
  );
}
```

"Related guides" 목록은 `RelatedGuides` 컴포넌트로만 만든다 (마크업 직접 복사 금지).

## 4. 연결해야 할 2곳

| 파일 | 무엇을 추가 | 비고 |
|---|---|---|
| `app/registry/calculators.ts` | `calculators` 배열에 `{ href, label, shortLabel, group, lastModified }` 추가 | 사이드바·홈 타일·sitemap이 모두 이 배열을 읽는다. `group`은 `calculatorGroups` 중 하나 — 없으면 그 배열에도 추가. 그룹 안의 순서 = 배열 순서 |
| `app/page.tsx` | `calcIcons`에 `"/xxx-calculator": IconXxx` 추가 | `@tabler/icons-react` 아이콘(lucide 아님). 키 순서 = 홈 타일 순서. **빠뜨리면 타입 에러**가 난다 |

홈의 작업별 묶음("What are you building?")에도 보이게 하려면 `app/page.tsx`의 `projects`에 추가한다(선택, 자동 아님).

## 5. 마지막 체크리스트

- [ ] `pnpm exec tsc --noEmit -p .` 통과
- [ ] `pnpm exec eslint <건드린 파일들>` 통과
- [ ] 빈 입력 상태에서 페이지 로드 시 500 안 나는지 확인 (`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/xxx-calculator`)
- [ ] 사이드바, 홈 타일, `/sitemap.xml`에 새 경로가 보이는지 확인 (registry에서 자동으로 나옴)
- [ ] `README.md`의 계산기 표와 개수 갱신
