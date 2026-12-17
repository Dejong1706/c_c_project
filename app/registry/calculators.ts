// 계산기 등록 정보는 여기 한 곳에만 둔다.
// 사이드바(Layout) · 홈 "All calculators"(app/page.tsx) · sitemap이 이 배열을 읽는다.
// - 배열 순서 = 사이드바에서 그룹 안의 순서
// - lastModified: 내용을 고친 날(sitemap lastmod)
// 클라이언트 번들(Layout)에 들어가므로 긴 문구나 아이콘은 넣지 말 것.

export const calculatorGroups = [
  "Concrete",
  "Reinforcement",
  "Masonry",
  "Framing",
  "Finishing",
  "Earthworks",
  "Tools",
] as const;

type CalculatorEntry = {
  href: `/${string}`;
  label: string; // 사이드바
  shortLabel: string; // 홈 타일
  group: (typeof calculatorGroups)[number];
  lastModified: string; // YYYY-MM-DD
};

export const calculators = [
  {
    href: "/concrete-calculator",
    label: "Concrete calculator",
    shortLabel: "Concrete",
    group: "Concrete",
    lastModified: "2026-12-10",
  },
  {
    href: "/concrete-bags",
    label: "Concrete bag calculator",
    shortLabel: "Concrete bags",
    group: "Concrete",
    lastModified: "2026-12-08",
  },
  {
    href: "/rebar-calculator",
    label: "Rebar calculator",
    shortLabel: "Rebar",
    group: "Reinforcement",
    lastModified: "2026-12-10",
  },
  {
    href: "/brick-calculator",
    label: "Brick calculator",
    shortLabel: "Brick",
    group: "Masonry",
    lastModified: "2026-12-10",
  },
  {
    href: "/mortar-calculator",
    label: "Mortar calculator",
    shortLabel: "Mortar",
    group: "Masonry",
    lastModified: "2026-12-10",
  },
  {
    href: "/tile-calculator",
    label: "Tile calculator",
    shortLabel: "Tile",
    group: "Finishing",
    lastModified: "2026-12-10",
  },
  {
    href: "/paint-calculator",
    label: "Paint calculator",
    shortLabel: "Paint",
    group: "Finishing",
    lastModified: "2026-12-08",
  },
  {
    href: "/flooring-calculator",
    label: "Flooring calculator",
    shortLabel: "Flooring",
    group: "Finishing",
    lastModified: "2026-11-24",
  },
  {
    href: "/drywall-calculator",
    label: "Drywall calculator",
    shortLabel: "Drywall",
    group: "Finishing",
    lastModified: "2026-12-08",
  },
  {
    href: "/stair-calculator",
    label: "Stair calculator",
    shortLabel: "Stair",
    group: "Framing",
    lastModified: "2026-12-08",
  },
  {
    href: "/excavation-calculator",
    label: "Excavation calculator",
    shortLabel: "Excavation",
    group: "Earthworks",
    lastModified: "2026-12-10",
  },
  {
    href: "/unit-converter",
    label: "Unit converter",
    shortLabel: "Unit converter",
    group: "Tools",
    lastModified: "2026-12-10",
  },
  {
    href: "/fence-calculator",
    label: "Fence calculator",
    shortLabel: "Fence",
    group: "Earthworks",
    lastModified: "2026-12-10",
  },
  {
    href: "/mulch-calculator",
    label: "Mulch calculator",
    shortLabel: "Mulch",
    group: "Earthworks",
    lastModified: "2026-12-02",
  },
  {
    href: "/roof-pitch-calculator",
    label: "Roof pitch calculator",
    shortLabel: "Roof pitch",
    group: "Framing",
    lastModified: "2026-12-10",
  },
] as const satisfies readonly CalculatorEntry[];

export type CalculatorHref = (typeof calculators)[number]["href"];
