import type { GuideCategory } from "../guides/GuidesClient";

// 가이드 등록 정보는 여기 한 곳에만 둔다(본문은 app/guides/content/<slug>.tsx).
// /guides 카드 · 가이드 메타데이터와 BreadcrumbList · generateStaticParams · sitemap이 이 배열을 읽는다.
// - 배열 순서 = /guides 카드 순서
// - lastModified: 내용을 고친 날(sitemap lastmod). 본문 articleSchema의 dateModified와 같게 유지
// 긴 문구가 많으므로 클라이언트 컴포넌트에서 import하지 말 것.

type GuideEntry = {
  slug: string;
  category: GuideCategory;
  cardTitle: string; // /guides 카드 제목
  cardDescription: string; // /guides 카드 설명
  title: string; // <title>, og:title — 60자 이하
  description: string; // meta description, og:description — 160자 이하
  crumb: string; // 본문 <Breadcrumb current>와 같은 문구(SEO title 아님)
  keywords: readonly string[];
  lastModified: string; // YYYY-MM-DD
};

export const guides = [
  {
    slug: "how-to-calculate-concrete-volume",
    category: "Concrete",
    cardTitle: "How to Calculate Concrete Volume",
    cardDescription:
      "Step-by-step formula with examples for slabs, footings and columns, plus waste percentage and unit conversion tips.",
    title: "How to Calculate Concrete Volume: Formula | BuildCalc",
    description:
      "Learn how to calculate concrete volume for slabs, footings and columns. Includes waste percentage tips, unit conversions, and bag vs ready-mix guidance.",
    crumb: "How to Calculate Concrete Volume (and How Much You Actually Need)",
    keywords: [
      "concrete volume calculation",
      "how to calculate concrete",
      "concrete formula",
      "cubic yards concrete",
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "concrete-strength-grades",
    category: "Concrete",
    cardTitle: "Concrete Strength Grades Explained",
    cardDescription:
      "PSI and MPa strength grades for concrete, what they're used for, and how US and international (EN 206) classifications compare.",
    title: "Concrete Strength Grades Explained (PSI & MPa) | BuildCalc",
    description:
      "Understand concrete strength grades in PSI and MPa, what they're used for, and how US and international (EN 206) classifications compare.",
    crumb: "Concrete Strength Grades Explained: PSI, MPa, and What They Mean",
    keywords: [
      "concrete strength grades",
      "concrete psi chart",
      "concrete mpa",
      "concrete grade c25 c30",
    ],
    lastModified: "2026-11-26",
  },
  {
    slug: "how-to-mix-concrete-by-hand",
    category: "Concrete",
    cardTitle: "How to Mix Concrete by Hand",
    cardDescription:
      "Cement vs concrete, mix ratios, bagged premix yields, how much water to add, safety and curing.",
    title: "How to Mix Concrete by Hand: Ratio, Water & Bags | BuildCalc",
    description:
      "How to mix concrete by hand: the common 1:2:3 ratio and ACI small-job mixes, water per 80 lb bag, bag yields, safety and curing.",
    crumb: "How to Mix Concrete by Hand: Ratios, Water, and Technique",
    keywords: [
      "how to mix concrete by hand",
      "mixing cement by hand",
      "hand mix concrete",
      "concrete mix ratio",
      "how much water for 80 lb bag of concrete",
      "cement vs concrete",
    ],
    lastModified: "2026-12-10",
  },
  {
    slug: "concrete-curing-time-guide",
    category: "Concrete",
    cardTitle: "Concrete Curing Time Guide",
    cardDescription:
      "How long concrete takes to cure: days to 50–95% strength at 70°F and 50°F (ACI), moist curing time, freezing risk, and when to walk or drive on it.",
    title: "Concrete Curing Time Guide | BuildCalc",
    description:
      "How long concrete takes to cure: days to 50–95% strength at 70°F and 50°F (ACI), moist curing time, freezing risk, and when to walk or drive on it.",
    crumb: "Concrete Curing Time Guide",
    keywords: [
      "concrete curing time",
      "how long does concrete take to cure",
      "concrete cure time chart",
      "concrete strength gain",
    ],
    lastModified: "2026-12-10",
  },
  {
    slug: "what-size-rebar-do-i-need",
    category: "Structural",
    cardTitle: "What Size Rebar Do I Need?",
    cardDescription:
      "US bar sizes #3–#11 with weights, 2024 IRC slab and footing rules, and ACI 318 spacing limits.",
    title: "What Size Rebar Do I Need? Bar Sizes & IRC Rules | BuildCalc",
    description:
      "US rebar sizes #3–#11 with diameters and weights, 2024 IRC rules for slabs and footings, ACI 318 spacing (5h or 18 in), and when you need an engineer.",
    crumb: "What Size Rebar Do I Need? Bar Sizes and Code Rules",
    keywords: [
      "what size rebar do i need",
      "rebar size guide",
      "rebar spacing",
      "steel reinforcement bar size",
    ],
    lastModified: "2026-12-21",
  },
  {
    slug: "how-to-calculate-stair-rise-and-run",
    category: "Structural",
    cardTitle: "How to Calculate Stair Rise and Run",
    cardDescription:
      "Step-by-step formula for riser count, tread depth, total run, and stringer length — with IRC code check.",
    title: "How to Calculate Stair Rise and Run | BuildCalc",
    description:
      "Step-by-step guide to calculating stair rise, run, riser count, tread count, and stringer length within the IRC riser and tread limits.",
    crumb: "How to Calculate Stair Rise and Run",
    keywords: [
      "stair rise and run",
      "how to calculate stairs",
      "stair riser height",
      "stringer length calculator",
      "stair calculation formula",
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "stair-building-code-requirements",
    category: "Structural",
    cardTitle: "Stair Building Code Requirements (IRC R318.7)",
    cardDescription:
      "2024 IRC residential stair code — risers, treads, width, headroom, handrails, guards and landings, plus winder, spiral and deck stairs.",
    title: "IRC Stair Code: Risers, Treads & Handrails | BuildCalc",
    description:
      "2024 IRC stair code (R318.7) explained: 7¾\" max riser, 10\" min tread, 36\" width, 6'8\" headroom, plus handrail, guard, landing, spiral and deck stair rules.",
    crumb: "Stair Building Code Requirements (IRC R318.7)",
    keywords: [
      "irc stair code",
      "stair building code",
      "stair riser code",
      "stair riser height code",
      "minimum tread depth",
      "stair handrail requirements",
      "deck stair code",
      "spiral stair code",
    ],
    lastModified: "2026-11-24",
  },
  {
    slug: "how-to-calculate-bricks-for-a-wall",
    category: "Masonry",
    cardTitle: "How to Calculate Bricks for a Wall",
    cardDescription:
      "Step-by-step: wall area, openings, waste factor, and mortar — with worked examples.",
    title: "How to Calculate Bricks for a Wall | BuildCalc",
    description:
      "Step-by-step guide to calculating how many bricks you need — half-brick and full-brick walls, openings, waste factors, and mortar estimates included.",
    crumb: "How to Calculate Bricks for a Wall",
    keywords: [
      "how to calculate bricks",
      "how many bricks do i need",
      "brick wall calculation",
      "bricks per m2",
      "brick calculator",
    ],
    lastModified: "2026-11-27",
  },
  {
    slug: "how-many-bricks-per-square-metre",
    category: "Masonry",
    cardTitle: "How Many Bricks Per Square Metre?",
    cardDescription:
      "Brick counts per m² for standard, maxi and jumbo bricks, plus waste allowance and pallet guidance.",
    title: "Bricks Per Square Metre: Standard, Maxi & Jumbo | BuildCalc",
    description:
      "Brick quantities per square metre for standard, maxi and jumbo bricks with 10mm mortar joints. Includes waste allowance guidance and pallet quantity notes.",
    crumb: "How Many Bricks Per Square Metre? Standard, Maxi & Jumbo",
    keywords: [
      "how many bricks per square metre",
      "bricks per m2",
      "maxi brick calculator",
      "brick wall calculator",
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "standard-brick-sizes-by-country",
    category: "Masonry",
    cardTitle: "Standard Brick Sizes by Country",
    cardDescription:
      "Work sizes, coordinating sizes, and bricks per m² for the UK, US, Australia, Germany and the Netherlands.",
    title: "Standard Brick Sizes by Country | BuildCalc",
    description:
      "Standard brick sizes in the UK, US, Australia, Germany and the Netherlands — work and nominal sizes, joint sizes and bricks per m², with sources.",
    crumb: "Standard Brick Sizes by Country",
    keywords: [
      "standard brick size",
      "brick dimensions",
      "brick size uk",
      "brick size us",
      "brick size australia",
      "bricks per m2",
    ],
    lastModified: "2026-11-27",
  },
  {
    slug: "brick-mortar-mix-ratio",
    category: "Masonry",
    cardTitle: "Mortar Mix Ratio for Bricks: Type N, S, M",
    cardDescription:
      "Type N, S, M and O mortar ratios and when to use each, plus UK designations (i)–(iv), the role of lime and how much mortar per m².",
    title: "Mortar Mix Ratio for Bricks: Type N, S & M | BuildCalc",
    description:
      "Mortar mix ratios for bricks: ASTM C270 Type N, S, M and O, UK designations (i)–(iv), cement:lime:sand by volume, which mix to use, and mortar per m².",
    crumb: "Mortar Mix Ratio for Bricks: Type N, S, M and Which Mix to Use",
    keywords: [
      "mortar mix ratio",
      "brick mortar ratio",
      "type n vs type s mortar",
      "mortar types",
      "strong mortar mix",
      "cement sand ratio brickwork",
      "mortar mix for bricklaying",
    ],
    lastModified: "2026-11-30",
  },
  {
    slug: "single-vs-double-leaf-brick-wall",
    category: "Masonry",
    cardTitle: "Single vs Double Leaf Brick Wall",
    cardDescription:
      "Thickness, bricks per m², bonds, and safe garden wall heights by wind zone — with cavity wall comparison.",
    title: "Single vs Double Leaf Brick Wall: Height Limits | BuildCalc",
    description:
      "Single vs double leaf brick walls: thickness, bricks per m² (59.3 vs 118.5), bonds, safe garden wall heights by wind zone, and how cavity walls differ.",
    crumb: "Single vs Double Leaf Brick Wall: Key Differences Explained",
    keywords: [
      "single leaf brick wall",
      "double leaf brick wall",
      "half brick wall",
      "full brick wall",
      "cavity wall",
      "brick wall thickness",
    ],
    lastModified: "2026-12-21",
  },
  {
    slug: "how-many-tiles-do-i-need",
    category: "Tile",
    cardTitle: "How Many Tiles Do I Need?",
    cardDescription:
      "Step-by-step calculation including waste percentage by layout pattern, buying by the box, and grout joints.",
    title: "How Many Tiles Do I Need? Waste & Boxes | BuildCalc",
    description:
      "Learn how to calculate how many tiles you need for a room: waste percentage by layout pattern, buying by the box, and how grout joints affect the count.",
    crumb: "How Many Tiles Do I Need? A Practical Calculation Guide",
    keywords: [
      "how many tiles do i need",
      "tile calculator guide",
      "tile quantity calculation",
      "tile waste percentage",
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "tile-grout-gap-guide",
    category: "Tile",
    cardTitle: "Tile Grout Gap Guide",
    cardDescription:
      "Minimum grout joint width per ANSI A108.02, what lippage is, why grout is not a movement joint, and how joint width changes tile count.",
    title: "Tile Grout Joint Width (ANSI A108.02) | BuildCalc",
    description:
      "Minimum grout joint width per ANSI A108.02: 3× the tile size variation, never under 1/16″. Plus lippage, movement joints and joint width vs tile count.",
    crumb: "Tile Grout Gap Guide: How Wide Should Your Grout Lines Be?",
    keywords: [
      "grout gap size",
      "tile grout width",
      "grout line spacing",
      "how wide should grout lines be",
    ],
    lastModified: "2026-12-21",
  },
  {
    slug: "how-to-lay-tile-step-by-step",
    category: "Tile",
    cardTitle: "How to Lay Tile Step by Step",
    cardDescription:
      "Substrate prep, layout, thinset, setting, grouting, and sealing — the full process from bare floor to finished tile.",
    title: "How to Lay Tile Step by Step | BuildCalc",
    description:
      "Complete step-by-step guide to laying floor and wall tiles — substrate prep, layout, thinset, setting, grouting, and sealing.",
    crumb: "How to Lay Tile Step by Step",
    keywords: [
      "how to lay tile",
      "tile installation guide",
      "how to install tile",
      "tile laying steps",
    ],
    lastModified: "2026-12-01",
  },
  {
    slug: "how-to-calculate-paint-coverage",
    category: "Paint",
    cardTitle: "How to Calculate Paint Coverage",
    cardDescription:
      "Wall area formula, published coverage examples, and how many coats to allow.",
    title: "How to Calculate Paint Coverage (Litres) | BuildCalc",
    description:
      "Learn how to calculate how much paint you need for a room. Includes coverage rates, coat counts, wall area formulas and tips for buying the right amount.",
    crumb: "How to Calculate Paint Coverage: Litres Per Room Guide",
    keywords: [
      "how to calculate paint coverage",
      "how much paint do i need",
      "paint calculator guide",
      "litres of paint per room",
    ],
    lastModified: "2026-12-10",
  },
  {
    slug: "how-to-calculate-wall-area-for-painting",
    category: "Paint",
    cardTitle: "How to Calculate Wall Area for Painting",
    cardDescription:
      "Measure walls, subtract openings, pick the right number of coats — with worked examples.",
    title: "How to Calculate Wall Area for Painting | BuildCalc",
    description:
      "Step-by-step guide to calculating wall area for painting — rooms with doors and windows, number of coats, coverage rates, and how much paint to order.",
    crumb: "How to Calculate Wall Area for Painting",
    keywords: [
      "how to calculate wall area for painting",
      "paint coverage calculator",
      "how much paint do i need",
      "wall area painting",
      "paint coverage per litre",
    ],
    lastModified: "2026-11-24",
  },
  {
    slug: "cubic-yards-to-cubic-meters",
    category: "Conversion",
    cardTitle: "Cubic Yards to Cubic Meters",
    cardDescription:
      "Exact conversion formula, quick reference tables, and tips for ordering ready-mix concrete in the right unit.",
    title: "Cubic Yards to Cubic Meters: Formula & Table | BuildCalc",
    description:
      "Convert cubic yards to cubic meters and back. Includes the exact formula, a quick reference table, and tips for ordering ready-mix concrete.",
    crumb: "Cubic Yards to Cubic Meters: Conversion Guide & Quick Reference",
    keywords: [
      "cubic yards to cubic meters",
      "cubic meters to cubic yards",
      "yd3 to m3",
      "concrete volume conversion",
    ],
    lastModified: "2026-12-03",
  },
  {
    slug: "how-to-calculate-fence-post-spacing",
    category: "Fencing",
    cardTitle: "How to Calculate Fence Post Spacing",
    cardDescription:
      "Post count formula, even spacing layout, burial depth, rails, and concrete per post.",
    title: "How to Calculate Fence Post Spacing | BuildCalc",
    description:
      "Step-by-step guide to calculating fence post spacing, post count, burial depth, rails, and concrete for wood, vinyl, and chain-link fences.",
    crumb: "How to Calculate Fence Post Spacing",
    keywords: [
      "fence post spacing",
      "how many fence posts",
      "fence post calculator",
      "fence post depth",
    ],
    lastModified: "2026-12-10",
  },
  {
    slug: "how-much-mulch-do-i-need",
    category: "Landscaping",
    cardTitle: "How Much Mulch Do I Need?",
    cardDescription:
      "Formula for cubic yards and bags, rectangular and circular beds, quick-reference tables by area, and recommended depths.",
    title: "How Much Mulch Do I Need? Cubic Yards & Bags | BuildCalc",
    description:
      "Mulch formula (area × depth ÷ 324), cubic yards and bags by area and depth, extension-recommended depths, and the CPSC playground depth.",
    crumb: "How Much Mulch Do I Need?",
    keywords: [
      "how much mulch do i need",
      "how to calculate mulch",
      "cubic yards of mulch",
      "how many bags of mulch",
      "mulch bags per cubic yard",
    ],
    lastModified: "2026-12-02",
  },
  {
    slug: "how-to-calculate-drywall-sheets",
    category: "Finishing",
    cardTitle: "How to Calculate Drywall Sheets",
    cardDescription:
      "Formula, worked examples, and waste factor guide for walls and ceiling.",
    title: "How to Calculate Drywall Sheets | BuildCalc",
    description:
      "Step-by-step guide to calculating drywall sheet count for walls and ceiling — formula, worked examples, and sheet size comparison.",
    crumb: "How to Calculate Drywall Sheets",
    keywords: [
      "how to calculate drywall sheets",
      "drywall sheet calculation",
      "how many sheets of drywall",
      "drywall formula",
    ],
    lastModified: "2026-11-24",
  },
  {
    slug: "drywall-screw-spacing-guide",
    category: "Finishing",
    cardTitle: "Drywall Screw Spacing Guide",
    cardDescription:
      "Code-maximum screw spacing for walls and ceilings (2024 IRC), screw types and lengths, and code-minimum screws per sheet.",
    title: "Drywall Screw Spacing Guide (2024 IRC) | BuildCalc",
    description:
      "Drywall screw spacing per 2024 IRC Table R702.3.5: 16″ on walls, 12″ on ceilings and 24″ OC walls, screw types and lengths, and screws per sheet.",
    crumb: "Drywall Screw Spacing Guide",
    keywords: [
      "drywall screw spacing",
      "drywall screw pattern",
      "how far apart drywall screws",
      "screws per sheet of drywall",
    ],
    lastModified: "2026-12-21",
  },
  {
    slug: "how-to-calculate-roof-pitch",
    category: "Roofing",
    cardTitle: "How to Calculate Roof Pitch",
    cardDescription:
      "Measure and calculate roof pitch from rise/run, convert to degrees, estimate rafter length, and check OSHA steep-roof limits.",
    title: "How to Calculate Roof Pitch | BuildCalc",
    description:
      "Measure and calculate roof pitch from rise and run, convert to degrees, find rafter length and pitch factor, and see OSHA low-slope vs steep roof limits.",
    crumb: "How to Calculate Roof Pitch",
    keywords: [
      "how to calculate roof pitch",
      "roof pitch formula",
      "roof pitch measurement",
      "rafter length calculation",
    ],
    lastModified: "2026-12-21",
  },
  {
    slug: "roof-pitch-to-degrees-conversion",
    category: "Conversion",
    cardTitle: "Roof Pitch to Degrees Conversion Chart",
    cardDescription:
      "Complete x:12 to degrees conversion table with pitch factor and 2024 IRC minimum pitch by roofing material.",
    title: "Roof Pitch to Degrees Conversion Chart | BuildCalc",
    description:
      "Roof pitch to degrees chart for x:12, percent slope and pitch factor, with OSHA low-slope/steep categories and 2024 IRC minimum pitch by roofing material.",
    crumb: "Roof Pitch to Degrees Conversion Chart",
    keywords: [
      "roof pitch to degrees",
      "roof pitch conversion chart",
      "4 12 pitch in degrees",
      "6 12 pitch in degrees",
    ],
    lastModified: "2026-12-21",
  },
] as const satisfies readonly GuideEntry[];

export type GuideSlug = (typeof guides)[number]["slug"];
export type GuideHref = `/guides/${GuideSlug}`;
