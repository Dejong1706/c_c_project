import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteOpenGraph } from "../../shared-metadata";
import { guides, type GuideSlug } from "../../registry/guides";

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

// registry에 있는 slug를 빠뜨리거나 없는 slug를 넣으면 타입 에러가 난다.
const contentMap: Record<GuideSlug, React.ComponentType> = {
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

function findGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/guides/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const meta = findGuide(slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords],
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
  const meta = findGuide(slug);
  if (!meta) notFound();
  const Content = contentMap[meta.slug];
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
      {
        "@type": "ListItem",
        position: 3,
        name: meta.crumb, // 화면 Breadcrumb와 같은 문구(SEO title 아님)
        item: `https://buildcalczone.com/guides/${slug}`,
      },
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
