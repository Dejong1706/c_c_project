import Link from "next/link";
import { Breadcrumb, GuideTable, IntroText, formula, link, listItem, paragraph, sectionHeading, td, th } from "./shared";
const faqs = [
  {
    question: "How much paint do I need for a room?",
    answer:
      "Calculate the total wall area (perimeter × ceiling height), subtract large openings like doors and windows, then divide by the coverage rate on the tin (10–12 square metres per litre is a common planning range indoors). Multiply by the number of coats and add 10% for waste.",
  },
  {
    question: "How many square metres does 1 litre of paint cover?",
    answer:
      "It varies by product and surface, so use the tin. 10–12 square metres per litre per coat is a common planning range indoors; published figures run from 9.8–11.0 m²/L (Benjamin Moore Regal Select flat) to up to 17 m²/L (Dulux Trade Vinyl Matt).",
  },
  {
    question: "How many coats of paint do I need?",
    answer:
      "Two coats is standard for most interior repaints. A strong color change can need a primer or a third coat. New plaster needs a thinned first coat (mist coat) followed by two finish coats.",
  },
  {
    question: "How do I calculate wall area for painting?",
    answer:
      "Multiply the room perimeter (the total of all wall lengths) by the ceiling height. For a 5m × 4m room with 2.5m ceilings, that's 2 × (5+4) × 2.5 = 45 square metres before subtracting doors and windows.",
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
  headline: "How to Calculate Paint Coverage: Litres Per Room Guide",
  description:
    "Learn how to calculate how much paint you need for a room. Includes coverage rates, coat counts, wall area formulas and tips for buying the right amount.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/how-to-calculate-paint-coverage" },
  datePublished: "2026-06-15",
  dateModified: "2026-12-10",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

export default function PaintCoverageGuide() {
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
        <Breadcrumb current="How to Calculate Paint Coverage: Litres Per Room Guide" />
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
            Paint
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
            How to Calculate Paint Coverage: Litres Per Room Guide
          </h1>
          <IntroText>
            Buying too little paint means a second trip to the store mid-job.
            Buying too much means leftover tins sitting in the garage for years.
            Getting the calculation right isn&apos;t complicated — it mostly
            comes down to measuring your walls accurately and knowing the
            coverage rate of the paint you&apos;re using.
          </IntroText>
        </header>

        <h2 style={sectionHeading}>Step 1 — Calculate your wall area</h2>
        <p style={paragraph}>
          Start by measuring the total surface area you&apos;re painting. For a
          standard rectangular room, the formula is:
        </p>
        <div style={formula}>
          Wall area = 2 × (Length + Width) × Ceiling height
        </div>
        <p style={paragraph}>For a 5m × 4m room with 2.5m ceilings:</p>
        <div style={formula}>2 × (5 + 4) × 2.5 = 45 m²</div>
        <p style={paragraph}>
          If you&apos;re also painting the ceiling, add that separately:
        </p>
        <div style={formula}>Ceiling area = Length × Width = 5 × 4 = 20 m²</div>

        <h2 style={sectionHeading}>Step 2 — Subtract doors and windows</h2>
        <p style={paragraph}>
          Large openings reduce the paintable area, so it&apos;s worth
          subtracting them — especially if the room has several windows or a
          wide doorway. As a rough guide:
        </p>
        <ul style={{ paddingLeft: "20px", marginBottom: "14px" }}>
          <li style={listItem}>Standard door: approximately 1.8 m²</li>
          <li style={listItem}>Standard window: approximately 1.2–1.5 m²</li>
        </ul>
        <p style={paragraph}>
          For a room with one door and two windows, that&apos;s roughly 1.8 + (2
          × 1.35) = 4.5 m² to subtract, bringing the 45 m² wall area down to
          about 40.5 m². For a quick estimate, many painters simply skip this
          step and let the waste percentage absorb the difference — which works
          fine for rooms with only one or two openings.
        </p>

        <h2 style={sectionHeading}>
          Step 3 — Find your paint&apos;s coverage rate
        </h2>
        <p style={paragraph}>
          Coverage rate tells you how many square metres one litre of paint will
          cover per coat. Use the figure printed on the tin. Published figures differ a lot between
          products, as these examples show:
        </p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Paint (manufacturer&apos;s stated coverage)</th>
              <th style={th}>Coverage per coat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>Dulux Trade Vinyl Matt (UK, interior)</td>
              <td style={td}>Up to 17 m²/L</td>
            </tr>
            <tr>
              <td style={td}>Benjamin Moore Regal Select, flat (US, interior)</td>
              <td style={td}>400–450 ft²/gal (9.8–11.0 m²/L)</td>
            </tr>
            <tr>
              <td style={td}>Benjamin Moore Element Guard, flat (US, exterior)</td>
              <td style={td}>300–400 ft²/gal (7.4–9.8 m²/L)</td>
            </tr>
          </tbody>
        </GuideTable>
        <p style={paragraph}>
          Our calculator starts at 10 m²/L indoors and 7 m²/L for exterior walls,
          but these are only starting values: some products cover less, and
          rough or porous surfaces take more paint.
        </p>

        <h2 style={sectionHeading}>Step 4 — Calculate total litres needed</h2>
        <p style={paragraph}>
          Divide your paintable area by the coverage rate, then multiply by the
          number of coats:
        </p>
        <div style={formula}>
          Litres = (Area ÷ Coverage rate) × Number of coats
        </div>
        <p style={paragraph}>
          Using our 40.5 m² room with a standard paint at 11 m²/L and two coats:
        </p>
        <div style={formula}>(40.5 ÷ 11) × 2 = 7.36 litres</div>
        <p style={paragraph}>
          Add 10% for waste (roller absorption, brush losses, touching up):
        </p>
        <div style={formula}>7.36 × 1.10 ≈ 8.1 litres</div>
        <p style={paragraph}>
          Round up to the nearest tin size — in this case, a 10L tin would be
          the practical choice.
        </p>

        <h2 style={sectionHeading}>How many coats do you need?</h2>
        <p style={paragraph}>
          Two coats is standard for most interior repaints onto a previously
          painted surface. You may need more in these situations:
        </p>
        <ul style={{ paddingLeft: "20px", marginBottom: "14px" }}>
          <li style={listItem}>
            Painting over a dark color with a lighter shade — consider a primer
            coat first
          </li>
          <li style={listItem}>
            New bare plaster — needs a thinned first coat (mist coat) before two
            normal coats. Dulux Trade, for example, thins Vinyl Matt with up to 1
            part water to 5 parts paint to seal new or bare surfaces
          </li>
          <li style={listItem}>
            Bright or saturated colors on white walls — may need three coats for
            full coverage
          </li>
        </ul>

        <h2 style={sectionHeading}>Putting it together</h2>
        <p style={paragraph}>
          The steps are straightforward once you have your measurements — remember to multiply by the number of coats, or a two-coat job will end up with half the paint it needs. If
          you&apos;d rather skip the manual calculation, our{" "}
          <Link href="/paint-calculator" style={link}>
            paint calculator
          </Link>{" "}
          takes your room dimensions, coverage rate and coat count and works out
          the litres and tins. It does not deduct doors and windows.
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
      </article>
    </>
  );
}
