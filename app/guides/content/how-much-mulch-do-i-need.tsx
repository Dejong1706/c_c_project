import Link from "next/link";
import {
  Breadcrumb,
  sectionHeading,
  paragraph,
  listItem,
  formula,
  note,
  th,
  td,
  RelatedGuides,
  GuideTable,
} from "./shared";

const faqs = [
  {
    question: "How much mulch do I need for 100 square feet?",
    answer:
      "At 2 inches deep: 100 × 2 ÷ 324 = 0.62 cubic yards (9 bags of 2 cu ft). At 3 inches deep: 100 × 3 ÷ 324 = 0.93 cubic yards (13 bags of 2 cu ft). Bag counts are rounded up and include no waste allowance.",
  },
  {
    question: "How many cubic yards of mulch do I need for 1,000 square feet?",
    answer:
      "At 2 inches deep: 1,000 × 2 ÷ 324 = 6.17 cubic yards. At 3 inches deep: 1,000 × 3 ÷ 324 = 9.26 cubic yards. With a 10% allowance for waste and settling (a rule of thumb, not a standard) that becomes 6.79 and 10.19 cubic yards.",
  },
  {
    question: "How many bags of mulch equal a cubic yard?",
    answer:
      "1 cubic yard = 27 cubic feet, so it takes 13.5 bags of 2 cu ft, 9 bags of 3 cu ft, or 18 bags of 1.5 cu ft. Check the volume printed on the bag you are buying.",
  },
  {
    question: "How deep should mulch be?",
    answer:
      "University extension services recommend about 2–3 inches around trees, shrubs and in beds (University of Maryland Extension gives 1–3 inches). UNH Extension warns that problems can begin when much more than 3 inches is spread. Keep mulch about 3 inches away from trunks and stems. Playgrounds are different: CPSC calls for at least 9 inches of compressed wood mulch or wood chips.",
  },
  {
    question: "How much mulch should I add when topping up?",
    answer:
      "Measure what is already there first. Add only enough to bring the layer back to about 2–3 inches, and enter that top-up depth in the calculator. Illinois Extension notes that adding a fresh layer every year without checking the existing depth is how mulch builds up too deep.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Much Mulch Do I Need?",
  description:
    "How to calculate mulch in cubic yards and bags: the area × depth ÷ 324 formula, quick-reference tables by area and depth, extension-recommended depths, and the CPSC playground depth.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/how-much-mulch-do-i-need" },
  datePublished: "2026-06-29",
  dateModified: "2026-12-02",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

const subHeading: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "var(--text-1)",
  marginBottom: "4px",
};

export default function HowMuchMulchDoINeed() {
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
        <Breadcrumb current="How Much Mulch Do I Need?" />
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
            Landscaping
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
            How Much Mulch Do I Need?
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-2)",
              lineHeight: 1.7,
            }}
          >
            Mulch is sold by the cubic yard (bulk) or by the cubic foot (bags).
            This guide gives the formula, quick-reference tables by area and
            depth, and the depths recommended by university extension services
            and, for playgrounds, by the CPSC.
          </p>
        </header>

        <h2 style={sectionHeading}>The formula</h2>
        <div style={formula}>
          Cubic yards = Area (sq ft) &times; Depth (in) &divide; 324
        </div>
        <p style={paragraph}>
          The 324 comes from 27 cubic feet per cubic yard &times; 12 inches per
          foot. The same formula works for any bed shape once you have the area.
        </p>

        <h2 style={sectionHeading}>Step 1 — Measure the area</h2>
        <p style={subHeading}>Rectangular or square beds</p>
        <div style={formula}>Area = Length &times; Width</div>
        <p style={paragraph}>
          Example: a bed 20 ft long and 5 ft wide = 100 sq ft.
        </p>
        <p style={subHeading}>Circular beds</p>
        <div style={formula}>
          Area = &pi; &times; Radius&sup2; (radius = diameter &divide; 2)
        </div>
        <p style={paragraph}>
          Example: a circular bed with a 6 ft radius = &pi; &times; 36 = 113 sq
          ft.
        </p>
        <p style={subHeading}>Irregular or multiple beds</p>
        <p style={paragraph}>
          Break the area into rectangles and circles, work out each one, and
          add them together.
        </p>

        <h2 style={sectionHeading}>Step 2 — Choose the depth</h2>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Where</th>
              <th style={th}>Depth</th>
              <th style={th}>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>Beds, trees and shrubs</td>
              <td style={td}>2–3 inches</td>
              <td style={td}>
                Illinois Extension, UNH Extension (UMD Extension: 1–3 inches)
              </td>
            </tr>
            <tr>
              <td style={td}>Topping up an existing layer</td>
              <td style={td}>Only enough to get back to 2–3 inches</td>
              <td style={td}>Illinois Extension, UNH Extension</td>
            </tr>
            <tr>
              <td style={td}>Playgrounds (wood mulch or wood chips)</td>
              <td style={td}>
                At least 9 inches compressed; about 12 inches when installed
              </td>
              <td style={td}>CPSC Public Playground Safety Handbook</td>
            </tr>
          </tbody>
        </GuideTable>
        <div style={note}>
          UNH Extension: if much more than 3 inches is spread, deep mulch can
          hold excess moisture and invite insects, rodents and disease. Keep
          mulch about 3 inches away from tree trunks and stems (UMD, UNH) —
          piling it against the trunk (a &quot;mulch volcano&quot;) keeps the
          bark wet and encourages roots that circle the trunk (Illinois).
        </div>
        <p style={paragraph}>
          Playground depths come from CPSC Table 2 (minimum compressed
          loose-fill depths). CPSC says loose fill compresses at least 25% over
          time, so 9 inches of wood chips needs an initial fill of 12 inches,
          and the depth should never drop below the minimum. The fall height a
          9-inch layer protects to depends on the material — check Table 2 and
          your equipment height. Do not use mulch from CCA-treated wood, or mulch
          whose CCA content is unknown.
        </p>

        <h2 style={sectionHeading}>Step 3 — Calculate cubic yards</h2>
        <p style={paragraph}>
          How much area one cubic yard covers at each depth (324 &divide;
          depth):
        </p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Depth</th>
              <th style={th}>Area covered by 1 yd&sup3;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>1 inch</td>
              <td style={td}>324 sq ft</td>
            </tr>
            <tr>
              <td style={td}>2 inches</td>
              <td style={td}>162 sq ft</td>
            </tr>
            <tr>
              <td style={td}>3 inches</td>
              <td style={td}>108 sq ft</td>
            </tr>
            <tr>
              <td style={td}>12 inches (playground initial fill)</td>
              <td style={td}>27 sq ft</td>
            </tr>
          </tbody>
        </GuideTable>

        <p style={paragraph}>Mulch needed by area (no waste allowance):</p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Area</th>
              <th style={th}>At 2&quot; depth</th>
              <th style={th}>At 3&quot; depth</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["100 sq ft", "0.62 yd³ (9 bags)", "0.93 yd³ (13 bags)"],
              ["200 sq ft", "1.23 yd³ (17 bags)", "1.85 yd³ (25 bags)"],
              ["300 sq ft", "1.85 yd³ (25 bags)", "2.78 yd³ (38 bags)"],
              ["500 sq ft", "3.09 yd³ (42 bags)", "4.63 yd³ (63 bags)"],
              ["1,000 sq ft", "6.17 yd³ (84 bags)", "9.26 yd³ (125 bags)"],
            ].map(([area, d2, d3]) => (
              <tr key={area}>
                <td style={td}>{area}</td>
                <td style={td}>{d2}</td>
                <td style={td}>{d3}</td>
              </tr>
            ))}
          </tbody>
        </GuideTable>
        <div style={note}>
          Bag counts are for 2 cu ft bags, rounded up to a whole bag.
        </div>

        <h2 style={sectionHeading}>Step 4 — Convert to bags</h2>
        <div style={formula}>
          Bags = Cubic yards &times; 27 &divide; bag size (cu ft)
        </div>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Bag size</th>
              <th style={th}>Bags per cubic yard</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>1.5 cu ft</td>
              <td style={td}>18</td>
            </tr>
            <tr>
              <td style={td}>2 cu ft</td>
              <td style={td}>13.5</td>
            </tr>
            <tr>
              <td style={td}>3 cu ft</td>
              <td style={td}>9</td>
            </tr>
          </tbody>
        </GuideTable>
        <p style={paragraph}>
          Use the volume printed on the bag and round up to a whole bag. To
          compare bags with bulk, multiply the bag price by the bags per cubic
          yard and compare that with the supplier&apos;s bulk price per cubic
          yard plus any delivery fee.
        </p>

        <h2 style={sectionHeading}>Step 5 — Add a waste allowance</h2>
        <p style={paragraph}>
          Freshly spread mulch looks deeper at first and then settles (Illinois
          Extension), and some is lost in spreading. Our calculator adds 10% by
          default; that figure is a rule of thumb, not a published standard, so
          adjust the slider to suit your site.
        </p>
        <p style={paragraph}>
          Example: a 400 sq ft bed at 3 inches deep needs 400 &times; 3
          &divide; 324 = 3.70 cubic yards. With 10% added: 3.70 &times; 1.1 =
          4.07 cubic yards (110 cu ft), or 55 bags of 2 cu ft.
        </p>

        {/* CTA */}
        <div
          style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "16px 20px",
            margin: "24px 0",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--text-1)",
              marginBottom: "6px",
            }}
          >
            Calculate your exact amount
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-2)",
              marginBottom: "12px",
            }}
          >
            Enter your bed dimensions and depth to get cubic yards and bags —
            rectangular and circular beds, 2 or 3 cu ft bags.
          </p>
          <Link
            href="/mulch-calculator"
            style={{
              display: "inline-block",
              background: "var(--accent)",
              color: "#fff",
              padding: "8px 18px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Use the Mulch Calculator &rarr;
          </Link>
        </div>

        <RelatedGuides
          links={[
            { href: "/guides/cubic-yards-to-cubic-meters", label: "Cubic Yards to Cubic Meters", description: "convert bulk mulch quantities between imperial and metric" },
          ]}
        />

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
        <p style={paragraph}>Checked 2 December 2026.</p>
        <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
          <li style={listItem}>
            U.S. Consumer Product Safety Commission, <em>Public Playground
            Safety Handbook</em> (Publication 325, November 2010), section 2.4.2.2
            and Table 2: minimum compressed loose-fill depths, at least 25%
            compression, 12-inch initial fill for 9 inches of wood chips, no
            CCA-treated wood mulch or mulch of unknown CCA content.
          </li>
          <li style={listItem}>
            University of Illinois Extension, <em>Too much of a good thing,
            mulch volcanoes slowly kill trees</em> (26 August 2020): 2 to 3
            inches, settling, annual top-dressing.
          </li>
          <li style={listItem}>
            University of New Hampshire Extension, <em>How to Mulch Trees and
            Shrubs</em> (11 May 2018): 2–3 inches, at least 3 inches from the
            trunk, problems above about 3 inches.
          </li>
          <li style={listItem}>
            University of Maryland Extension, <em>Mulching Trees and
            Shrubs</em>: 1–3 inches, about 3 inches from the trunk.
          </li>
        </ul>
      </article>
    </>
  );
}
