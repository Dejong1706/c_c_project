import Link from "next/link";
import { Breadcrumb, GuideTable, IntroText, formula, link, listItem, paragraph, sectionHeading, td, th } from "./shared";
const faqs = [
  {
    question: "How do I convert cubic yards to cubic meters?",
    answer:
      "Multiply the number of cubic yards by 0.7646 to get cubic meters. For example, 5 cubic yards equals about 3.82 cubic meters.",
  },
  {
    question: "How do I convert cubic meters to cubic yards?",
    answer:
      "Multiply the number of cubic meters by 1.308 to get cubic yards. For example, 5 cubic meters equals about 6.54 cubic yards.",
  },
  {
    question: "Why do US concrete suppliers use cubic yards?",
    answer:
      "Ready-mix concrete is sold by volume of fresh concrete as discharged from the truck, the basis set out in ASTM C94/C94M, which allows cubic yards or cubic meters. US producers quote in cubic yards; NRMCA, the US industry association, gives truck mixer capacity as 8 to 12 cubic yards.",
  },
  {
    question: "Is 1 cubic yard the same as 1 cubic meter?",
    answer:
      "No. A cubic yard is smaller than a cubic meter. One cubic yard is about 0.7646 cubic meters, so a cubic meter holds roughly 31% more volume than a cubic yard.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cubic Yards to Cubic Meters: Conversion Guide & Quick Reference",
  description:
    "Convert cubic yards to cubic meters and back. Includes the exact formula, a quick reference table, and tips for ordering ready-mix concrete.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/cubic-yards-to-cubic-meters" },
  datePublished: "2026-06-12",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

export default function CubicYardsToMetersGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article style={{ maxWidth: "680px" }}>
        <Breadcrumb current="Cubic Yards to Cubic Meters: Conversion Guide & Quick Reference" />
        <header style={{ marginBottom: "24px" }}>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "var(--accent)",
              background: "var(--accent-light)",
              padding: "2px 8px",
              borderRadius: "20px",
            }}
          >
            Conversion
          </span>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: 1.3,
              margin: "10px 0",
              color: "var(--text-1)",
            }}
          >
            Cubic Yards to Cubic Meters: Conversion Guide & Quick Reference
          </h1>
          <IntroText>
            If you&apos;ve calculated a volume in one unit and your supplier
            quotes in the other — common with concrete, which US suppliers
            sell by the cubic yard while metric plans use cubic meters —
            here&apos;s the exact conversion, plus a quick reference table so
            you don&apos;t have to do the math every time.
          </IntroText>
        </header>

        <h2 style={sectionHeading}>The conversion formula</h2>
        <p style={paragraph}>
          A yard is defined as exactly 0.9144 meters, so a cubic yard is 0.9144
          cubed — also an exact number, but a long one:
        </p>
        <div style={formula}>
          1 cubic yard = 0.9144³ m³ = 0.764554857984 m³ ≈ 0.7646 cubic meters
        </div>
        <p style={paragraph}>Flip it around, and:</p>
        <div style={formula}>1 cubic meter ≈ 1.308 cubic yards</div>
        <p style={paragraph}>
          To convert cubic yards to cubic meters, multiply by 0.7646. To go the
          other way, multiply by 1.308 (1 ÷ 0.764554857984 = 1.30795…). Both
          are rounded versions of the same exact relationship. The tables
          below use the exact factor, rounded to two decimals.
        </p>

        <h2 style={sectionHeading}>Quick reference table</h2>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Cubic yards (yd³)</th>
              <th style={th}>Cubic meters (m³)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>1</td>
              <td style={td}>0.76</td>
            </tr>
            <tr>
              <td style={td}>2</td>
              <td style={td}>1.53</td>
            </tr>
            <tr>
              <td style={td}>3</td>
              <td style={td}>2.29</td>
            </tr>
            <tr>
              <td style={td}>5</td>
              <td style={td}>3.82</td>
            </tr>
            <tr>
              <td style={td}>10</td>
              <td style={td}>7.65</td>
            </tr>
            <tr>
              <td style={td}>20</td>
              <td style={td}>15.29</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Cubic meters (m³)</th>
              <th style={th}>Cubic yards (yd³)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>1</td>
              <td style={td}>1.31</td>
            </tr>
            <tr>
              <td style={td}>2</td>
              <td style={td}>2.62</td>
            </tr>
            <tr>
              <td style={td}>3</td>
              <td style={td}>3.92</td>
            </tr>
            <tr>
              <td style={td}>5</td>
              <td style={td}>6.54</td>
            </tr>
            <tr>
              <td style={td}>10</td>
              <td style={td}>13.08</td>
            </tr>
            <tr>
              <td style={td}>20</td>
              <td style={td}>26.16</td>
            </tr>
          </tbody>
        </GuideTable>

        <h2 style={sectionHeading}>Why this matters for concrete orders</h2>
        <p style={paragraph}>
          In the US, ready-mix concrete is sold by the cubic yard of fresh
          concrete, and each supplier sets its own minimum load and charges.
          If you&apos;ve calculated your slab or footing volume in cubic
          meters (from metric drawings, for example), convert before calling
          your supplier. NRMCA advises ordering 4–10% more than the volume
          from the plan dimensions to cover waste and uneven ground — add that
          before converting or after, the result is the same.
        </p>
        <p style={paragraph}>
          A useful gut-check: a cubic meter holds noticeably more than a cubic
          yard — about 31% more. So 1 cubic yard is roughly 0.76 cubic meters,
          not 1. Mixing the two up on a small pour means ordering about a third
          too much or nearly a quarter too little.
        </p>

        <h2 style={sectionHeading}>Other volume units worth knowing</h2>
        <p style={paragraph}>
          A few related conversions come up often when working between metric
          and imperial systems on construction sites:
        </p>
        <div style={formula}>1 cubic yard = 27 cubic feet</div>
        <div style={formula}>1 cubic meter ≈ 35.31 cubic feet</div>
        <div style={formula}>1 cubic foot ≈ 0.0283 cubic meters</div>
        <p style={paragraph}>
          These come in handy when bagged concrete mix is labeled in cubic feet
          per bag, but your overall project volume is in cubic yards or cubic
          meters.
        </p>

        <h2 style={sectionHeading}>Putting it together</h2>
        <p style={paragraph}>
          For jobsite purposes, rounding to two decimal places is plenty. The
          relationship between the units is exact; only the short factors
          (0.7646 and 1.308) are rounded, and on a 10 cubic yard order that
          rounding changes the answer by less than 0.001 m³.
          If you&apos;d rather skip manual conversion entirely, our{" "}
          <Link href="/unit-converter" style={link}>
            unit converter
          </Link>{" "}
          handles cubic yards, cubic meters, cubic feet and more, and our{" "}
          <Link href="/concrete-calculator" style={link}>
            concrete calculator
          </Link>{" "}
          gives results in both units automatically.
        </p>

        <h2 style={sectionHeading}>FAQ</h2>
        {faqs.map((f) => (
          <div key={f.question} style={{ marginBottom: "16px" }}>
            <h3
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "var(--text-1)",
                marginBottom: "4px",
              }}
            >
              {f.question}
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                lineHeight: 1.7,
              }}
            >
              {f.answer}
            </p>
          </div>
        ))}

        <h2 style={sectionHeading}>Sources</h2>
        <p style={paragraph}>Checked 3 December 2026.</p>
        <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
          <li style={listItem}>
            NIST, <em>Guide for the Use of the International System of Units
            (SI)</em>, SP 811, Appendix B: yard = 0.9144 m (marked exact); cubic
            yard = 0.7645549 m³ and cubic foot = 0.02831685 m³ (rounded).
          </li>
          <li style={listItem}>
            NRMCA, <em>CIP 31 — Ordering Ready Mixed Concrete</em> (2023):
            concrete sold by volume in cubic yards (cubic meters) per ASTM
            C94/C94M, truck mixer capacity 8 to 12 cubic yards, order 4% to 10%
            more than the plan estimate.
          </li>
          <li style={listItem}>
            NRMCA, <em>CIP 8 — Discrepancies in Yield</em> (2016): ready-mix
            sold by volume of fresh concrete as discharged from the truck.
          </li>
        </ul>
      </article>
    </>
  );
}
