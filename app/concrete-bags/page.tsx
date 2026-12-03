import type { Metadata } from "next";
import { siteOpenGraph } from "../shared-metadata";
import BagCalc from "./BagCalc";
import CalcSchema from "../components/CalcSchema";
import CalcFaq from "../components/CalcFaq";
import RelatedGuides from "../components/RelatedGuides";

export const metadata: Metadata = {
  title: "Concrete Bag Calculator — How Many Bags of Concrete? | BuildCalc",
  description:
    "Free concrete bag calculator. Enter slab dimensions to get the number of 40 lb, 60 lb and 80 lb bags of concrete mix, with an adjustable extra buffer.",
  keywords: [
    "concrete bag calculator",
    "how many bags of concrete",
    "concrete bags calculator",
    "80lb bag calculator",
  ],
  alternates: { canonical: "/concrete-bags" },
  openGraph: {
    ...siteOpenGraph,
    type: "website",
    title: "Concrete Bag Calculator — How Many Bags of Concrete? | BuildCalc",
    description:
      "Free concrete bag calculator. Enter slab dimensions to get the number of 40 lb, 60 lb and 80 lb bags of concrete mix, with an adjustable extra buffer.",
    url: "https://buildcalczone.com/concrete-bags",
  },
};

const faqs = [
  {
    question: "How many 80lb bags of concrete do I need?",
    answer:
      "QUIKRETE's data sheet for its Concrete Mix gives about 0.60 cubic feet per 80 lb bag (roughly 0.022 cubic yards), so a cubic yard (27 cubic feet) takes 45 bags. Multiply your volume in cubic yards by 45 and round up. Other products differ, so check the yield on your bag.",
  },
  {
    question: "How much volume does a 60lb bag of concrete make?",
    answer:
      "QUIKRETE Concrete Mix in a 60 lb bag yields about 0.45 cubic feet (about 0.017 cubic yards) — multiply your volume in cubic yards by 60 to get the number of 60 lb bags.",
  },
  {
    question: "When should I use bags vs ready-mix concrete?",
    answer:
      "There is no standard cut-off. Weigh the work: one cubic yard is 45 × 80 lb bags, or 3,600 lb of dry mix to lift and mix. Ready-mix trucks hold 8–12 cubic yards (NRMCA), and suppliers set their own minimum loads and charges, so get a price for your volume from a local supplier before deciding.",
  },
  {
    question: "How many 40lb bags of concrete do I need?",
    answer:
      "QUIKRETE Concrete Mix in a 40 lb bag yields about 0.30 cubic feet (roughly 0.011 cubic yards), so a cubic yard takes 90 bags.",
  },
  {
    question: "How do I calculate concrete volume in cubic yards?",
    answer:
      "Multiply length × width × depth (all in feet), then divide by 27 to convert cubic feet to cubic yards.",
  },
];

export default function Page() {
  return (
    <>
      <CalcSchema
        name="Concrete Bag Calculator"
        description="Calculate how many bags of pre-mix concrete you need for your project."
        url="https://buildcalczone.com/concrete-bags"
        faqs={faqs}
      />
      <BagCalc />
      <RelatedGuides
        guides={[
          { href: "/guides/how-to-calculate-concrete-volume", label: "How to Calculate Concrete Volume" },
          { href: "/guides/how-to-mix-concrete-by-hand", label: "How to Mix Concrete by Hand" },
          { href: "/guides/cubic-yards-to-cubic-meters", label: "Cubic Yards to Cubic Meters" },
          { href: "/guides/concrete-curing-time-guide", label: "Concrete Curing Time Guide" },
        ]}
      />
      <CalcFaq faqs={faqs} />
    </>
  );
}
