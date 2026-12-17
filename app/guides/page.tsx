import type { Metadata } from "next";
import { siteOpenGraph } from "../shared-metadata";
import { guides } from "../registry/guides";
import GuidesClient from "./GuidesClient";

export const metadata: Metadata = {
  title: "Construction Guides — How-To & Reference | BuildCalc",
  description:
    "Free construction guides covering concrete, tiles, rebar, paint and more. Learn how to calculate material quantities and understand industry standards.",
  alternates: { canonical: "/guides" },
  openGraph: {
    ...siteOpenGraph,
    type: "website",
    title: "Construction Guides — How-To & Reference | BuildCalc",
    description:
      "Free construction guides covering concrete, tiles, rebar, paint and more. Learn how to calculate material quantities and understand industry standards.",
    url: "https://buildcalczone.com/guides",
  },
};

// 긴 메타 문구가 클라이언트로 넘어가지 않도록 카드에 쓰는 값만 추린다.
const cards = guides.map(({ slug, cardTitle, cardDescription, category }) => ({
  title: cardTitle,
  href: `/guides/${slug}`,
  desc: cardDescription,
  category,
}));

export default function GuidesPage() {
  return <GuidesClient guides={cards} />;
}
