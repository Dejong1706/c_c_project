import type { Metadata } from "next";
import { siteOpenGraph } from "../shared-metadata";
import CalcSchema from "../components/CalcSchema";
import CalcFaq from "../components/CalcFaq";
import RelatedGuides from "../components/RelatedGuides";
import MulchCalc from "./MulchCalc";

export const metadata: Metadata = {
  title: "Mulch Calculator — Cubic Yards & Bags Estimator | BuildCalc",
  description:
    "Calculate how much mulch you need in cubic yards or bags for any garden bed. Enter your area and depth to get an instant estimate with waste allowance.",
  keywords: [
    "mulch calculator",
    "how much mulch do i need",
    "cubic yards of mulch calculator",
    "mulch bags calculator",
    "how many bags of mulch do i need",
  ],
  alternates: { canonical: "/mulch-calculator" },
  openGraph: {
    ...siteOpenGraph,
    type: "website",
    title: "Mulch Calculator — Cubic Yards & Bags Estimator | BuildCalc",
    description:
      "Calculate how much mulch you need in cubic yards or bags for any garden bed. Enter your area and depth to get an instant estimate with waste allowance.",
    url: "https://buildcalczone.com/mulch-calculator",
  },
};

const faqs = [
  {
    question: "How do I calculate how much mulch I need?",
    answer:
      "Multiply your area in square feet by the depth in inches, then divide by 324. This gives you cubic yards. For example, a 200 sq ft bed at 3 inches deep needs 200 × 3 ÷ 324 = 1.85 cubic yards.",
  },
  {
    question: "How many bags of mulch do I need per cubic yard?",
    answer:
      "One cubic yard equals 27 cubic feet. A standard 2 cu ft bag gives you 13.5 bags per cubic yard. A 3 cu ft bag gives you 9 bags per cubic yard. Always round up to the nearest whole bag.",
  },
  {
    question: "How deep should I apply mulch?",
    answer:
      "University extension services recommend about 2–3 inches around trees, shrubs and in beds; problems can begin when much more than 3 inches is spread. Keep mulch about 3 inches away from trunks and stems. For playgrounds, CPSC calls for at least 9 inches of compressed wood mulch or wood chips — loose fill compresses at least 25%, so install about 12 inches.",
  },
  {
    question: "How many cubic yards of mulch do I need for 1,000 square feet?",
    answer:
      "At 2 inches deep: 1,000 × 2 ÷ 324 = 6.17 cubic yards. At 3 inches deep: 1,000 × 3 ÷ 324 = 9.26 cubic yards. With a 10% allowance for waste and settling (a rule of thumb, not a standard) that becomes 6.79 and 10.19 cubic yards.",
  },
  {
    question: "Should I buy mulch by the bag or in bulk?",
    answer:
      "Compare the price per cubic yard: multiply the bag price by 13.5 for 2 cu ft bags (or 9 for 3 cu ft bags) and compare it with the supplier's bulk price per cubic yard plus any delivery fee. Prices and delivery minimums vary by supplier and region.",
  },
];

export default function MulchCalculatorPage() {
  return (
    <>
      <CalcSchema
        name="Mulch Calculator"
        description="Calculate cubic yards and bags of mulch needed for rectangular or circular garden beds."
        url="https://buildcalczone.com/mulch-calculator"
        faqs={faqs}
      />
      <MulchCalc />
      <RelatedGuides
        guides={[
          { href: "/guides/how-much-mulch-do-i-need", label: "How Much Mulch Do I Need?" },
        ]}
      />
      <CalcFaq faqs={faqs} />
    </>
  );
}
