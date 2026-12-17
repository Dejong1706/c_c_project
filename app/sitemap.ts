import { MetadataRoute } from "next";
import { calculators } from "./registry/calculators";
import { guides } from "./registry/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://buildcalczone.com";

  // 계산기·가이드 날짜는 app/registry에서 고친다. 여기에는 나머지 페이지만 직접 적는다.
  const pages: { route: string; date: string; priority: number }[] = [
    { route: "", date: "2026-11-24", priority: 1 },
    ...calculators.map(({ href, lastModified }) => ({
      route: href,
      date: lastModified,
      priority: href === "/unit-converter" ? 0.8 : 0.9,
    })),
    { route: "/guides", date: "2026-12-02", priority: 0.8 },
    ...guides.map(({ slug, lastModified }) => ({
      route: `/guides/${slug}`,
      date: lastModified,
      priority: 0.7,
    })),
    { route: "/privacy-policy", date: "2026-12-04", priority: 0.3 },
  ];

  return pages.map(({ route, date, priority }) => ({
    url: `${base}${route}`,
    lastModified: new Date(date),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
