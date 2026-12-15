import Link from "next/link";
import { Breadcrumb, IntroText, formula, link, listItem, paragraph, sectionHeading } from "./shared";
const faqs = [
  {
    question: "How much concrete do I need for a 10x10 slab?",
    answer:
      "At a standard 4-inch (10cm) thickness, a 10x10 ft slab needs about 1.23 cubic yards before waste. Adding a 10% waste margin brings that to about 1.36 cubic yards, or 36.7 cubic feet.",
  },
  {
    question: "Do I need to add extra concrete for waste?",
    answer:
      "Yes. NRMCA, the US ready-mix industry association, advises ordering 4–10% more than the volume calculated from the plan dimensions, to cover waste, over-excavation, form movement and uneven subgrade. Jobs that switch between slabs, footings and walls need a bigger allowance.",
  },
  {
    question: "How many 80lb bags of concrete do I need per cubic yard?",
    answer:
      "With QUIKRETE Concrete Mix, which yields about 0.60 cubic feet per 80 lb bag, one cubic yard (27 cubic feet) takes 45 bags. Other products yield different amounts, so check the yield printed on the bag.",
  },
  {
    question: "How do I calculate concrete volume for a round footing or column?",
    answer:
      "Use Volume = π × radius² × height instead of length × width × depth. Measure the diameter and divide by 2 to get the radius. For example, a column with a 0.3m diameter (0.15m radius) and 2m height needs about 0.14 cubic meters: 3.1416 × 0.15² × 2 ≈ 0.14 m³. Add your usual waste margin on top of this figure, just like a rectangular pour.",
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
  headline: "How to Calculate Concrete Volume (and How Much You Actually Need)",
  description:
    "Learn how to calculate concrete volume for slabs, footings and columns. Includes waste percentage tips, unit conversions, and bag vs ready-mix guidance.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/how-to-calculate-concrete-volume" },
  datePublished: "2026-06-12",
  dateModified: "2026-12-08",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

export default function ConcreteVolumeGuide() {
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
        <Breadcrumb current="How to Calculate Concrete Volume (and How Much You Actually Need)" />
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
            Concrete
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
            How to Calculate Concrete Volume (and How Much You Actually Need)
          </h1>
          <IntroText>
            If you&apos;ve ever poured concrete and ended up with three extra
            bags sitting in your driveway — or worse, run short halfway through
            a slab — you know why getting the volume right matters. The math
            itself is simple; what makes the difference is accurate
            measurements and a sensible allowance on top.
          </IntroText>
        </header>

        <h2 style={sectionHeading}>The basic formula</h2>
        <p style={paragraph}>Concrete volume comes down to one calculation:</p>
        <div style={formula}>Volume = Length × Width × Depth</div>
        <p style={paragraph}>
          That gives you volume in cubic units — cubic meters if you&apos;re
          working in meters, cubic feet if you&apos;re working in feet. For a
          slab, &quot;depth&quot; just means thickness. A 4m × 3m patio poured
          at 10cm thick works out to:
        </p>
        <div style={formula}>4 × 3 × 0.10 = 1.2 cubic meters</div>
        <p style={paragraph}>
          That&apos;s the theoretical minimum. In practice, you&apos;ll want to
          order more than that, and here&apos;s why.
        </p>

        <h2 style={sectionHeading}>
          Why you should always add waste percentage
        </h2>
        <p style={paragraph}>
          The concrete that actually fills your forms is usually more than
          the drawing says. NRMCA lists the usual reasons: forms or slabs that
          end up slightly bigger or thicker than planned, forms bulging under
          the weight of the concrete, an irregular or settling subgrade, and
          waste and spillage. Small errors add up quickly — a slab poured
          1/8 inch thicker than its planned 4 inches uses about 3% more
          concrete.
        </p>
        <p style={paragraph}>
          NRMCA advises ordering 4–10% more than the volume calculated from
          the plan dimensions. Repetitive work, such as a run of identical
          footings, lets you estimate closely and stay near the low end; jobs
          that switch between slabs, footings, walls and fill around pipes
          need a bigger allowance.
        </p>
        <p style={paragraph}>
          So that 1.2 cubic meter patio? Add 10% and you&apos;re looking at
          about 1.32 cubic meters. On a ready-mix job, NRMCA also suggests
          re-measuring towards the end of the pour and telling the supplier,
          so the last loads can be adjusted rather than waiting for a small
          extra load.
        </p>

        <h2 style={sectionHeading}>Common shapes and how to handle them</h2>
        <p style={paragraph}>
          <strong>Rectangular slabs and footings</strong> are the easiest — just
          multiply length, width, and depth as shown above.
        </p>
        <p style={paragraph}>
          <strong>Columns and round footings</strong>{" "}
          use a different formula
          since you&apos;re working with a circle:
        </p>
        <div style={formula}>Volume = π × radius² × height</div>
        <p style={paragraph}>
          For a column with a 0.3m diameter (so a 0.15m radius) and 2m height:
        </p>
        <div style={formula}>3.1416 × 0.15² × 2 ≈ 0.14 cubic meters</div>
        <p style={paragraph}>
          <strong>L-shaped or irregular slabs</strong> are best handled by
          breaking the area into smaller rectangles, calculating each one
          separately, then adding them together.
        </p>

        <h2 style={sectionHeading}>Converting between units</h2>
        <p style={paragraph}>
          If you&apos;re working between metric and imperial — say, your
          supplier quotes in cubic yards but you&apos;ve calculated in cubic
          meters — the conversion factor is:
        </p>
        <div style={formula}>1 cubic meter ≈ 1.308 cubic yards</div>
        <p style={paragraph}>
          So 1.32 cubic meters comes out to roughly 1.73 cubic yards. In the
          US, ready-mix is sold by volume in cubic yards of fresh concrete, the
          basis set out in ASTM C94. Truck mixers hold 8–12 cubic yards
          (NRMCA), and minimum loads and charges are set by each supplier, so
          ask yours before finalizing quantities. For a full conversion
          table and more detail on working between units, see our{" "}
          <Link href="/guides/cubic-yards-to-cubic-meters" style={link}>
            cubic yards to cubic meters guide
          </Link>
          .
        </p>

        <h2 style={sectionHeading}>Bagged concrete vs. ready-mix</h2>
        <p style={paragraph}>
          For smaller jobs, bagged concrete mix is often more practical than
          ordering a truck. These yields are from the QUIKRETE Concrete Mix
          (No. 1101) data sheet; other products differ, so check the yield
          printed on your bag:
        </p>
        <ul style={{ paddingLeft: "20px", marginBottom: "14px" }}>
          <li style={listItem}>
            An 80 lb bag yields about 0.60 cubic feet (0.022 cubic yards) of mixed
            concrete — about 45 bags per cubic yard
          </li>
          <li style={listItem}>
            A 60 lb bag yields about 0.45 cubic feet (0.017 cubic yards) — about
            60 bags per cubic yard
          </li>
          <li style={listItem}>
            A 40 lb bag yields about 0.30 cubic feet (0.011 cubic yards) — about
            90 bags per cubic yard
          </li>
        </ul>
        <p style={paragraph}>
          So for that 1.32 cubic meter (≈1.73 cubic yard) patio, you&apos;d need
          roughly 78 × 80 lb bags (1.73 × 45 ≈ 78), already including the
          10% allowance. That is about 6,240 lb (2,830 kg) of dry mix, every bag of which has
          to be lifted, mixed and placed; for smaller pours, the{" "}
          <Link href="/guides/how-to-mix-concrete-by-hand" style={link}>
            guide to mixing concrete by hand
          </Link>{" "}
          covers water per bag, small-job mixtures and mixer sizing.
        </p>

        <h2 style={sectionHeading}>Putting it together</h2>
        <p style={paragraph}>
          Once you know your length, width, and depth, the rest is just plugging
          numbers in — just double-check the units and the allowance. If
          you&apos;d rather skip the manual math,
          our{" "}
          <Link href="/concrete-calculator" style={link}>
            concrete calculator
          </Link>{" "}
          handles the volume calculation with waste percentage built in, and our{" "}
          <Link href="/concrete-bags" style={link}>
            concrete bag calculator
          </Link>{" "}
          converts that volume directly into bag counts for 40 lb, 60 lb and
          80 lb bags.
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
            NRMCA, <em>CIP 8 — Discrepancies in Yield</em> (2016): causes of
            apparent under-yield, the 1/8-inch-in-4-inch example (3%), an
            allowance of 4 to 10 percent over plan dimensions, a bigger
            allowance for sporadic operations, re-evaluating the last loads.
          </li>
          <li style={listItem}>
            NRMCA, <em>CIP 31 — Ordering Ready Mixed Concrete</em> (2023):
            concrete sold by volume in cubic yards (cubic meters) per ASTM
            C94/C94M, truck mixer capacity 8 to 12 cubic yards, order 4% to 10%
            more than the plan estimate.
          </li>
          <li style={listItem}>
            QUIKRETE, <em>Concrete Mix No. 1101</em> product data sheet
            (revised October 2022): yield per 40, 60 and 80 lb bag.
          </li>
        </ul>
      </article>
    </>
  );
}
