import Link from "next/link";
import {
  Breadcrumb,
  GuideTable,
  NoteBox,
  formula,
  link,
  paragraph,
  sectionHeading,
  td,
  th,
} from "./shared";

const faqs = [
  {
    question: "How many fence posts do I need for 100 feet?",
    answer:
      "For 100 ft with standard 8 ft spacing: divide 100 by 8 (= 12.5), round up to 13 sections, then add 1 post = 14 posts total. If the fence has gates, take the gate openings off the length first, then add 2 posts per gate.",
  },
  {
    question: "How far apart should fence posts be?",
    answer:
      "Common spacing is up to 8 ft on center for wood and 10 ft for chain link; for vinyl, match the panel width. Going down to 6 ft for fences over 6 ft tall or in windy places is a rule of thumb. These are common practice, not a standard, so check the fence manufacturer's instructions.",
  },
  {
    question: "How deep should fence posts be set?",
    answer:
      "Quikrete says to dig the hole 1/3 of the overall post length deep — half the above-ground height. So a 6 ft fence needs 3 ft buried and a 9 ft post (cut from a 10 ft length). Frost depth varies widely by location. Where frost heave is a risk, set the posts below your local frost line and ask your building department for the depth.",
  },
  {
    question: "Why do I get an uneven last bay?",
    answer:
      "Because fence length rarely divides evenly by your desired spacing. Fix it by using adjusted spacing: divide your total length by the number of bays (posts minus 1). This spreads the difference evenly across all sections.",
  },
  {
    question: "How many rails do I need per section?",
    answer:
      "A common rule of thumb is 2 rails for fences under 5 ft, 3 rails for 5–7 ft and 4 rails above 7 ft. Chain link is counted here as 2 (top and bottom). Rails run horizontally between posts and carry the pickets or boards.",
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
  headline: "How to Calculate Fence Post Spacing",
  description:
    "Step-by-step guide to calculating fence post spacing, post count, burial depth, rail count, and concrete needs for wood, vinyl, and chain-link fences.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/how-to-calculate-fence-post-spacing" },
  datePublished: "2026-06-25",
  dateModified: "2026-12-10",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

export default function FencePostSpacingGuide() {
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
        <Breadcrumb current="How to Calculate Fence Post Spacing" />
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
            Fencing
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
            How to Calculate Fence Post Spacing
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-2)",
              lineHeight: 1.7,
            }}
          >
            Getting post spacing right determines how strong your fence stands
            and how professional it looks. Space posts too far apart and rails
            sag; too close and you waste material. Here&apos;s how to work it
            out precisely.
          </p>
        </header>

        {/* Step 1 */}
        <h2 style={sectionHeading}>Step 1 — Choose your post spacing</h2>
        <p style={paragraph}>
          Post spacing depends on fence type, height, and wind exposure. These are common spacings, not a standard. Follow the fence manufacturer&apos;s instructions where they differ:
        </p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Fence type</th>
              <th style={th}>Common spacing</th>
              <th style={th}>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>Wood privacy</td>
              <td style={td}>8 ft (2.4 m)</td>
              <td style={td}>Rule of thumb: reduce to 6 ft for fences over 6 ft tall or in windy areas</td>
            </tr>
            <tr>
              <td style={td}>Vinyl panel</td>
              <td style={td}>6 or 8 ft</td>
              <td style={td}>
                Match the panel width; follow the manufacturer&apos;s instructions if a panel has to be cut
              </td>
            </tr>
            <tr>
              <td style={td}>Chain link</td>
              <td style={td}>10 ft (3 m)</td>
              <td style={td}>
                Open mesh catches less wind than solid boards
              </td>
            </tr>
            <tr>
              <td style={td}>Split rail</td>
              <td style={td}>8–10 ft</td>
              <td style={td}>Match the rail length</td>
            </tr>
          </tbody>
        </GuideTable>

        {/* Step 2 */}
        <h2 style={sectionHeading}>Step 2 — Calculate number of posts</h2>
        <p style={paragraph}>The formula for a straight fence run is:</p>
        <div style={formula}>Posts = ⌈Fence length ÷ Post spacing⌉ + 1</div>
        <p style={paragraph}>
          The ⌈ ⌉ symbol means round up to the nearest whole number. Always
          round up — never down — or your last section will be too wide.
        </p>
        <p style={paragraph}>
          <strong>Example:</strong> 100 ft fence, 8 ft spacing:
        </p>
        <div style={formula}>
          ⌈100 ÷ 8⌉ + 1 = ⌈12.5⌉ + 1 = 13 + 1 = 14 posts
        </div>
        <p style={paragraph}>
          If your fence includes gates, take the gate openings off the fence length
          before dividing, then add 2 posts per gate opening, one on each side.
          Adding 2 allows for the sections either side of the gate rounding up
          separately; where a gate is part of a straight run you may need one
          fewer, so check it against a sketch.
        </p>
        <div style={formula}>Total posts = Line posts + (Gates × 2)</div>

        {/* Step 3 */}
        <h2 style={sectionHeading}>Step 3 — Adjust to even bay spacing</h2>
        <p style={paragraph}>
          After calculating post count, work backwards to get perfectly even
          spacing. This prevents an awkward short bay at the end of your run.
        </p>
        <div style={formula}>Adjusted spacing = Run length ÷ (Posts in the run − 1)</div>
        <p style={paragraph}>
          <strong>Example:</strong> 100 ft fence, 14 posts:
        </p>
        <div style={formula}>100 ÷ (14 − 1) = 100 ÷ 13 = 7.69 ft per bay</div>
        <NoteBox>
          Set your corner and end posts first, then string a line between them.
          Divide the string into equal sections and mark each post position.
          This gives a clean, professional result.
        </NoteBox>

        {/* Step 4 */}
        <h2 style={sectionHeading}>
          Step 4 — Calculate post length and burial depth
        </h2>
        <p style={paragraph}>
          Every post needs to be buried deep enough to stay rigid. Quikrete&apos;s
          rule is:
        </p>
        <div style={formula}>Burial depth = 1/3 of post length = Fence height ÷ 2</div>
        <p style={paragraph}>
          Quikrete&apos;s post-setting instructions put the hole depth at 1/3 of
          the overall post length. If a third of the post is underground, the
          two-thirds above ground is the fence height — so burial depth is half
          the fence height. A 6 ft fence needs posts buried 3 ft, and a 9 ft
          post (cut from a 10 ft length).
        </p>
        <p style={paragraph}>
          Frost depth varies widely by location. Where frost heave is a risk, set
          the posts below your local frost line even if that is deeper than the
          1/3 rule, and ask your building department for the depth.
        </p>

        {/* Step 5 */}
        <h2 style={sectionHeading}>Step 5 — Count rails</h2>
        <p style={paragraph}>
          Rails are the horizontal boards that run between posts. A common rule of thumb by fence height (for chain link, the calculator
          counts 2):
        </p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Fence height</th>
              <th style={th}>Rails per section</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>Under 5 ft</td>
              <td style={td}>2 rails</td>
            </tr>
            <tr>
              <td style={td}>5 – 7 ft</td>
              <td style={td}>3 rails</td>
            </tr>
            <tr>
              <td style={td}>Over 7 ft</td>
              <td style={td}>4 rails</td>
            </tr>
          </tbody>
        </GuideTable>
        <div style={formula}>
          Total rails = Number of bays × Rails per section
        </div>

        {/* Step 6 */}
        <h2 style={sectionHeading}>Step 6 — Estimate concrete</h2>
        <p style={paragraph}>
          Each post needs a concrete footing. Work out the concrete volume
          around the post, then divide by the yield printed on the bag and
          round up:
        </p>
        <div style={formula}>
          Concrete per post = (π × (hole diameter ÷ 2)² − post area) × concrete
          depth
        </div>
        <div style={formula}>
          Concrete bags = Total posts × ⌈Concrete per post ÷ bag yield⌉
        </div>
        <p style={paragraph}>
          Example: a 4×4 post (3½ × 3½ in actual) in a 12-inch hole with 24
          inches of concrete around it needs (π × 0.5² − 0.292²) × 2 ≈ 1.40 ft³
          per post. Using the yields on Quikrete&apos;s data sheets:
        </p>
        <GuideTable>
          <thead>
            <tr>
              <th style={th}>Product (yield per bag)</th>
              <th style={th}>24 in of concrete (1.40 ft³)</th>
              <th style={th}>36 in of concrete (2.10 ft³)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={td}>Concrete Mix, 80 lb (0.60 ft³)</td>
              <td style={td}>3 bags</td>
              <td style={td}>4 bags</td>
            </tr>
            <tr>
              <td style={td}>Fast-Setting Concrete Mix, 50 lb (0.375 ft³)</td>
              <td style={td}>4 bags</td>
              <td style={td}>6 bags</td>
            </tr>
            <tr>
              <td style={td}>Fast-Setting Concrete Mix, 60 lb (0.45 ft³)</td>
              <td style={td}>4 bags</td>
              <td style={td}>5 bags</td>
            </tr>
          </tbody>
        </GuideTable>
        <p style={paragraph}>
          Concrete depth is not always the same as hole depth. With
          Fast-Setting mix, leave out the gravel layer at the bottom and the
          top 3–4 inches that Quikrete says to fill with soil. With standard
          Concrete Mix, add the 6-inch layer of dry mix that Quikrete puts in
          the bottom of the hole (see below). As a cross-check, Quikrete
          says two 50 lb bags of Fast-Setting mix set a 3-inch square post in a
          9-inch hole 30 inches deep. If you&apos;re using standard (not
          fast-setting) mix, see{" "}
          <Link href="/guides/how-to-mix-concrete-by-hand" style={link}>
            how to mix concrete by hand
          </Link>{" "}
          for water amounts and mixing steps.
        </p>
        <NoteBox>
          Quikrete says to dig the hole about 3 times the post&apos;s width in
          diameter (about 10½–12 inches for a 4×4). For Fast-Setting mix, its Setting Posts guide adds 6
          inches to that depth for a tamped gravel base, then fills the hole
          with mix to 3–4 inches from the top and finishes with soil. For
          standard Concrete Mix, its data sheet puts 6 inches of dry mix in the
          bottom instead, fills the hole with mixed concrete and tapers the top
          away from the post so rain runs off.
        </NoteBox>

        {/* Calculator CTA */}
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
            Skip the manual calculation
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-2)",
              marginBottom: "12px",
            }}
          >
            Enter your fence length, height, and spacing to get posts, rails,
            concrete, and pickets in one step.
          </p>
          <Link
            href="/fence-calculator"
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
            Use the Fence Calculator →
          </Link>
        </div>

        {/* FAQ */}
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
