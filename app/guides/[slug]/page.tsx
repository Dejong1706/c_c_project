import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteOpenGraph } from "../../shared-metadata";

import GuideLayout from "./GuideLayout";
import ConcreteVolumeGuide from "../content/how-to-calculate-concrete-volume";
import CubicYardsToMetersGuide from "../content/cubic-yards-to-cubic-meters";
import TileGroutGapGuide from "../content/tile-grout-gap-guide";
import ConcreteStrengthGradesGuide from "../content/concrete-strength-grades";
import HowManyTilesGuide from "../content/how-many-tiles-do-i-need";
import PaintCoverageGuide from "../content/how-to-calculate-paint-coverage";
import HowToMixConcreteByHandGuide from "../content/how-to-mix-concrete-by-hand";
import WhatSizeRebarDoINeedGuide from "../content/what-size-rebar-do-i-need";
import HowManyBricksPerSquareMetreGuide from "../content/how-many-bricks-per-square-metre";
import BrickMortarMixRatioGuide from "../content/brick-mortar-mix-ratio";
import StandardBrickSizesByCountry from "../content/standard-brick-sizes-by-country";
import HowToCalculateBricksForAWall from "../content/how-to-calculate-bricks-for-a-wall";
import SingleVsDoubleLeafBrickWall from "../content/single-vs-double-leaf-brick-wall";
import HowToCalculateWallAreaForPainting from "../content/how-to-calculate-wall-area-for-painting";
import FencePostSpacingGuide from "../content/how-to-calculate-fence-post-spacing";
import ConcreteCuringTimeGuide from "../content/concrete-curing-time-guide";
import HowToLayTileStepByStep from "../content/how-to-lay-tile-step-by-step";
import HowMuchMulchDoINeed from "../content/how-much-mulch-do-i-need";
import HowToCalculateStairRiseAndRun from "../content/how-to-calculate-stair-rise-and-run";
import StairBuildingCodeRequirements from "../content/stair-building-code-requirements";
import HowToCalculateDrywallSheets from "../content/how-to-calculate-drywall-sheets";
import DrywallScrewSpacingGuide from "../content/drywall-screw-spacing-guide";
import HowToCalculateRoofPitch from "../content/how-to-calculate-roof-pitch";
import RoofPitchToDegreesConversion from "../content/roof-pitch-to-degrees-conversion";

const contentMap: Record<string, React.ComponentType> = {
  "how-to-calculate-concrete-volume": ConcreteVolumeGuide,
  "cubic-yards-to-cubic-meters": CubicYardsToMetersGuide,
  "tile-grout-gap-guide": TileGroutGapGuide,
  "concrete-strength-grades": ConcreteStrengthGradesGuide,
  "how-many-tiles-do-i-need": HowManyTilesGuide,
  "how-to-calculate-paint-coverage": PaintCoverageGuide,
  "how-to-mix-concrete-by-hand": HowToMixConcreteByHandGuide,
  "what-size-rebar-do-i-need": WhatSizeRebarDoINeedGuide,
  "how-many-bricks-per-square-metre": HowManyBricksPerSquareMetreGuide,
  "brick-mortar-mix-ratio": BrickMortarMixRatioGuide,
  "standard-brick-sizes-by-country": StandardBrickSizesByCountry,
  "how-to-calculate-bricks-for-a-wall": HowToCalculateBricksForAWall,
  "single-vs-double-leaf-brick-wall": SingleVsDoubleLeafBrickWall,
  "how-to-calculate-wall-area-for-painting": HowToCalculateWallAreaForPainting,
  "how-to-calculate-fence-post-spacing": FencePostSpacingGuide,
  "concrete-curing-time-guide": ConcreteCuringTimeGuide,
  "how-to-lay-tile-step-by-step": HowToLayTileStepByStep,
  "how-much-mulch-do-i-need": HowMuchMulchDoINeed,
  "how-to-calculate-stair-rise-and-run": HowToCalculateStairRiseAndRun,
  "stair-building-code-requirements": StairBuildingCodeRequirements,
  "how-to-calculate-drywall-sheets": HowToCalculateDrywallSheets,
  "drywall-screw-spacing-guide": DrywallScrewSpacingGuide,
  "how-to-calculate-roof-pitch": HowToCalculateRoofPitch,
  "roof-pitch-to-degrees-conversion": RoofPitchToDegreesConversion,
};

const metaMap: Record<
  string,
  { title: string; crumb: string; description: string; keywords: string[] }
> = {
  "how-to-calculate-concrete-volume": {
    title: "How to Calculate Concrete Volume: Formula | BuildCalc",
    crumb: "How to Calculate Concrete Volume (and How Much You Actually Need)",
    description:
      "Learn how to calculate concrete volume for slabs, footings and columns. Includes waste percentage tips, unit conversions, and bag vs ready-mix guidance.",
    keywords: [
      "concrete volume calculation",
      "how to calculate concrete",
      "concrete formula",
      "cubic yards concrete",
    ],
  },
  "cubic-yards-to-cubic-meters": {
    title:
      "Cubic Yards to Cubic Meters: Formula & Table | BuildCalc",
    crumb: "Cubic Yards to Cubic Meters: Conversion Guide & Quick Reference",
    description:
      "Convert cubic yards to cubic meters and back. Includes the exact formula, a quick reference table, and tips for ordering ready-mix concrete.",
    keywords: [
      "cubic yards to cubic meters",
      "cubic meters to cubic yards",
      "yd3 to m3",
      "concrete volume conversion",
    ],
  },
  "tile-grout-gap-guide": {
    title: "Tile Grout Joint Width (ANSI A108.02) | BuildCalc",
    crumb: "Tile Grout Gap Guide: How Wide Should Your Grout Lines Be?",
    description:
      "Minimum grout joint width per ANSI A108.02: 3× the tile size variation, never under 1/16″. Plus lippage, movement joints and joint width vs tile count.",
    keywords: [
      "grout gap size",
      "tile grout width",
      "grout line spacing",
      "how wide should grout lines be",
    ],
  },
  "concrete-strength-grades": {
    title: "Concrete Strength Grades Explained (PSI & MPa) | BuildCalc",
    crumb: "Concrete Strength Grades Explained: PSI, MPa, and What They Mean",
    description:
      "Understand concrete strength grades in PSI and MPa, what they're used for, and how US and international (EN 206) classifications compare.",
    keywords: [
      "concrete strength grades",
      "concrete psi chart",
      "concrete mpa",
      "concrete grade c25 c30",
    ],
  },
  "how-many-tiles-do-i-need": {
    title: "How Many Tiles Do I Need? Waste & Boxes | BuildCalc",
    crumb: "How Many Tiles Do I Need? A Practical Calculation Guide",
    description:
      "Learn how to calculate how many tiles you need for a room: waste percentage by layout pattern, buying by the box, and how grout joints affect the count.",
    keywords: [
      "how many tiles do i need",
      "tile calculator guide",
      "tile quantity calculation",
      "tile waste percentage",
    ],
  },
  "how-to-calculate-paint-coverage": {
    title: "How to Calculate Paint Coverage (Litres) | BuildCalc",
    crumb: "How to Calculate Paint Coverage: Litres Per Room Guide",
    description:
      "Learn how to calculate how much paint you need for a room. Includes coverage rates, coat counts, wall area formulas and tips for buying the right amount.",
    keywords: [
      "how to calculate paint coverage",
      "how much paint do i need",
      "paint calculator guide",
      "litres of paint per room",
    ],
  },
  "how-to-mix-concrete-by-hand": {
    title: "How to Mix Concrete by Hand: Ratio, Water & Bags | BuildCalc",
    crumb: "How to Mix Concrete by Hand: Ratios, Water, and Technique",
    description:
      "How to mix concrete by hand: the common 1:2:3 ratio and ACI small-job mixes, water per 80 lb bag, bag yields, safety and curing.",
    keywords: [
      "how to mix concrete by hand",
      "mixing cement by hand",
      "hand mix concrete",
      "concrete mix ratio",
      "how much water for 80 lb bag of concrete",
      "cement vs concrete",
    ],
  },
  "what-size-rebar-do-i-need": {
    title: "What Size Rebar Do I Need? Bar Sizes & IRC Rules | BuildCalc",
    crumb: "What Size Rebar Do I Need? Bar Sizes and Code Rules",
    description:
      "US rebar sizes #3–#11 with diameters and weights, 2024 IRC rules for slabs and footings, ACI 318 spacing (5h or 18 in), and when you need an engineer.",
    keywords: [
      "what size rebar do i need",
      "rebar size guide",
      "rebar spacing",
      "steel reinforcement bar size",
    ],
  },
  "how-many-bricks-per-square-metre": {
    title:
      "Bricks Per Square Metre: Standard, Maxi & Jumbo | BuildCalc",
    crumb: "How Many Bricks Per Square Metre? Standard, Maxi & Jumbo",
    description:
      "Brick quantities per square metre for standard, maxi and jumbo bricks with 10mm mortar joints. Includes waste allowance guidance and pallet quantity notes.",
    keywords: [
      "how many bricks per square metre",
      "bricks per m2",
      "maxi brick calculator",
      "brick wall calculator",
    ],
  },
  "brick-mortar-mix-ratio": {
    title: "Mortar Mix Ratio for Bricks: Type N, S & M | BuildCalc",
    crumb: "Mortar Mix Ratio for Bricks: Type N, S, M and Which Mix to Use",
    description:
      "Mortar mix ratios for bricks: ASTM C270 Type N, S, M and O, UK designations (i)–(iv), cement:lime:sand by volume, which mix to use, and mortar per m².",
    keywords: [
      "mortar mix ratio",
      "brick mortar ratio",
      "type n vs type s mortar",
      "mortar types",
      "strong mortar mix",
      "cement sand ratio brickwork",
      "mortar mix for bricklaying",
    ],
  },
  "standard-brick-sizes-by-country": {
    title: "Standard Brick Sizes by Country | BuildCalc",
    crumb: "Standard Brick Sizes by Country",
    description:
      "Standard brick sizes in the UK, US, Australia, Germany and the Netherlands — work and nominal sizes, joint sizes and bricks per m², with sources.",
    keywords: [
      "standard brick size",
      "brick dimensions",
      "brick size uk",
      "brick size us",
      "brick size australia",
      "bricks per m2",
    ],
  },
  "how-to-calculate-bricks-for-a-wall": {
    title: "How to Calculate Bricks for a Wall | BuildCalc",
    crumb: "How to Calculate Bricks for a Wall",
    description:
      "Step-by-step guide to calculating how many bricks you need — half-brick and full-brick walls, openings, waste factors, and mortar estimates included.",
    keywords: [
      "how to calculate bricks",
      "how many bricks do i need",
      "brick wall calculation",
      "bricks per m2",
      "brick calculator",
    ],
  },
  "single-vs-double-leaf-brick-wall": {
    title: "Single vs Double Leaf Brick Wall: Height Limits | BuildCalc",
    crumb: "Single vs Double Leaf Brick Wall: Key Differences Explained",
    description:
      "Single vs double leaf brick walls: thickness, bricks per m² (59.3 vs 118.5), bonds, safe garden wall heights by wind zone, and how cavity walls differ.",
    keywords: [
      "single leaf brick wall",
      "double leaf brick wall",
      "half brick wall",
      "full brick wall",
      "cavity wall",
      "brick wall thickness",
    ],
  },
  "how-to-calculate-wall-area-for-painting": {
    title: "How to Calculate Wall Area for Painting | BuildCalc",
    crumb: "How to Calculate Wall Area for Painting",
    description:
      "Step-by-step guide to calculating wall area for painting — rooms with doors and windows, number of coats, coverage rates, and how much paint to order.",
    keywords: [
      "how to calculate wall area for painting",
      "paint coverage calculator",
      "how much paint do i need",
      "wall area painting",
      "paint coverage per litre",
    ],
  },
  "how-to-calculate-fence-post-spacing": {
    title: "How to Calculate Fence Post Spacing | BuildCalc",
    crumb: "How to Calculate Fence Post Spacing",
    description:
      "Step-by-step guide to calculating fence post spacing, post count, burial depth, rails, and concrete for wood, vinyl, and chain-link fences.",
    keywords: [
      "fence post spacing",
      "how many fence posts",
      "fence post calculator",
      "fence post depth",
    ],
  },
  "concrete-curing-time-guide": {
    title: "Concrete Curing Time Guide | BuildCalc",
    crumb: "Concrete Curing Time Guide",
    description:
      "How long concrete takes to cure: days to 50–95% strength at 70°F and 50°F (ACI), moist curing time, freezing risk, and when to walk or drive on it.",
    keywords: [
      "concrete curing time",
      "how long does concrete take to cure",
      "concrete cure time chart",
      "concrete strength gain",
    ],
  },
  "how-to-lay-tile-step-by-step": {
    title: "How to Lay Tile Step by Step | BuildCalc",
    crumb: "How to Lay Tile Step by Step",
    description:
      "Complete step-by-step guide to laying floor and wall tiles — substrate prep, layout, thinset, setting, grouting, and sealing.",
    keywords: [
      "how to lay tile",
      "tile installation guide",
      "how to install tile",
      "tile laying steps",
    ],
  },
  "how-much-mulch-do-i-need": {
    title: "How Much Mulch Do I Need? Cubic Yards & Bags | BuildCalc",
    crumb: "How Much Mulch Do I Need?",
    description:
      "Mulch formula (area × depth ÷ 324), cubic yards and bags by area and depth, extension-recommended depths, and the CPSC playground depth.",
    keywords: [
      "how much mulch do i need",
      "how to calculate mulch",
      "cubic yards of mulch",
      "how many bags of mulch",
      "mulch bags per cubic yard",
    ],
  },
  "stair-building-code-requirements": {
    title: "IRC Stair Code: Risers, Treads & Handrails | BuildCalc",
    crumb: "Stair Building Code Requirements (IRC R318.7)",
    description:
      "2024 IRC stair code (R318.7) explained: 7¾\" max riser, 10\" min tread, 36\" width, 6'8\" headroom, plus handrail, guard, landing, spiral and deck stair rules.",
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
  },
  "how-to-calculate-stair-rise-and-run": {
    title:
      "How to Calculate Stair Rise and Run | BuildCalc",
    crumb: "How to Calculate Stair Rise and Run",
    description:
      "Step-by-step guide to calculating stair rise, run, riser count, tread count, and stringer length within the IRC riser and tread limits.",
    keywords: [
      "stair rise and run",
      "how to calculate stairs",
      "stair riser height",
      "stringer length calculator",
      "stair calculation formula",
    ],
  },
  "how-to-calculate-drywall-sheets": {
    title: "How to Calculate Drywall Sheets | BuildCalc",
    crumb: "How to Calculate Drywall Sheets",
    description:
      "Step-by-step guide to calculating drywall sheet count for walls and ceiling — formula, worked examples, and sheet size comparison.",
    keywords: [
      "how to calculate drywall sheets",
      "drywall sheet calculation",
      "how many sheets of drywall",
      "drywall formula",
    ],
  },
  "drywall-screw-spacing-guide": {
    title: "Drywall Screw Spacing Guide (2024 IRC) | BuildCalc",
    crumb: "Drywall Screw Spacing Guide",
    description:
      "Drywall screw spacing per 2024 IRC Table R702.3.5: 16″ on walls, 12″ on ceilings and 24″ OC walls, screw types and lengths, and screws per sheet.",
    keywords: [
      "drywall screw spacing",
      "drywall screw pattern",
      "how far apart drywall screws",
      "screws per sheet of drywall",
    ],
  },
  "how-to-calculate-roof-pitch": {
    title: "How to Calculate Roof Pitch | BuildCalc",
    crumb: "How to Calculate Roof Pitch",
    description:
      "Measure and calculate roof pitch from rise and run, convert to degrees, find rafter length and pitch factor, and see OSHA low-slope vs steep roof limits.",
    keywords: [
      "how to calculate roof pitch",
      "roof pitch formula",
      "roof pitch measurement",
      "rafter length calculation",
    ],
  },
  "roof-pitch-to-degrees-conversion": {
    title: "Roof Pitch to Degrees Conversion Chart | BuildCalc",
    crumb: "Roof Pitch to Degrees Conversion Chart",
    description:
      "Roof pitch to degrees chart for x:12, percent slope and pitch factor, with OSHA low-slope/steep categories and 2024 IRC minimum pitch by roofing material.",
    keywords: [
      "roof pitch to degrees",
      "roof pitch conversion chart",
      "4 12 pitch in degrees",
      "6 12 pitch in degrees",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(contentMap).map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/guides/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const meta = metaMap[slug];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: {
      ...siteOpenGraph,
      type: "article",
      title: meta.title,
      description: meta.description,
      url: `https://buildcalczone.com/guides/${slug}`,
    },
  };
}

export default async function GuidePage(props: PageProps<"/guides/[slug]">) {
  const { slug } = await props.params;
  const Content = contentMap[slug];
  if (!Content) notFound();
  const meta = metaMap[slug];
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://buildcalczone.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: "https://buildcalczone.com/guides",
      },
      ...(meta
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: meta.crumb, // 화면 Breadcrumb와 같은 문구(SEO title 아님)
              item: `https://buildcalczone.com/guides/${slug}`,
            },
          ]
        : []),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GuideLayout>
        <Content />
      </GuideLayout>
    </>
  );
}
