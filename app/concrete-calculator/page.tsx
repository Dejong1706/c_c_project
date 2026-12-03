import type { Metadata } from "next";
import { siteOpenGraph } from "../shared-metadata";
import ConcreteCalc from "./ConcreteCalc";
import CalcSchema from "../components/CalcSchema";
import CalcFaq from "../components/CalcFaq";
import RelatedGuides from "../components/RelatedGuides";

export const metadata: Metadata = {
  title:
    "Concrete Calculator — Volume, Cubic Yards & Ready-Mix Trucks | BuildCalc",
  description:
    "Free concrete calculator. Enter length, width and depth to get exact volume in m³ and cubic yards, plus ready-mix truck count. Works for slabs, footings, and columns.",
  keywords: [
    "concrete calculator",
    "concrete volume calculator",
    "cubic yards concrete",
    "ready mix concrete calculator",
  ],
  alternates: { canonical: "/concrete-calculator" },
  openGraph: {
    ...siteOpenGraph,
    type: "website",
    title:
      "Concrete Calculator — Volume, Cubic Yards & Ready-Mix Trucks | BuildCalc",
    description:
      "Free concrete calculator. Enter length, width and depth to get exact volume in m³ and cubic yards, plus ready-mix truck count. Works for slabs, footings, and columns.",
    url: "https://buildcalczone.com/concrete-calculator",
  },
};

const faqs = [
  {
    question: "How do I calculate concrete volume?",
    answer:
      "Multiply length × width × depth to get the volume in cubic metres. For round columns, use π × radius² × height. Then add an allowance for waste and uneven subgrade (see below).",
  },
  {
    question: "How many cubic yards of concrete do I need?",
    answer:
      "Convert cubic metres to cubic yards by multiplying by 1.308. For example, 3 cubic metres equals approximately 3.92 cubic yards.",
  },
  {
    question: "How many trucks of concrete do I need?",
    answer:
      "Truck mixer capacity varies between 8 and 12 cubic yards (about 6–9 m³), according to NRMCA. Divide your total volume, including the allowance, by your supplier's load size and round up. This calculator shows the range: 20 cubic yards is 2 loads on 12-yard trucks or 3 on 8-yard trucks.",
  },
  {
    question: "How much waste allowance should I add for concrete?",
    answer:
      "NRMCA advises ordering 4–10% more than the volume calculated from the plan dimensions, to cover waste, over-excavation, form movement and other contingencies. Jobs that switch between slabs, footings, walls and fill need a bigger allowance; repetitive work can use a smaller one. A 1/8-inch error in a 4-inch slab alone is about 3%.",
  },
];

export default function Page() {
  return (
    <>
      <CalcSchema
        name="Concrete Calculator"
        description="Calculate concrete volume, cubic yards, and ready-mix truck count for slabs, walls, columns and footings."
        url="https://buildcalczone.com/concrete-calculator"
        faqs={faqs}
      />
      <ConcreteCalc />
      <RelatedGuides
        guides={[
          { href: "/guides/how-to-calculate-concrete-volume", label: "How to Calculate Concrete Volume" },
          { href: "/guides/how-to-mix-concrete-by-hand", label: "How to Mix Concrete by Hand" },
          { href: "/guides/concrete-strength-grades", label: "Concrete Strength Grades Explained" },
          { href: "/guides/concrete-curing-time-guide", label: "Concrete Curing Time Guide" },
        ]}
      />
      <CalcFaq faqs={faqs} />
    </>
  );
}
