import Link from "next/link";
import { Breadcrumb, NoteBox, link, listItem, paragraph, sectionHeading, RelatedGuides } from "./shared";

const faqs = [
  {
    question: "Do I need to seal tiles before grouting?",
    answer:
      "It depends on the tile. Porous tile, such as many natural stones, can be stained by grout, so some stone and sealer makers call for a sealer or grout release before grouting. Follow the tile and sealer maker's instructions for your tile.",
  },
  {
    question: "How long after laying tiles can I grout?",
    answer:
      "Follow the time on your thinset bag. As examples, Custom Building Products gives 24 hours before grouting as a guideline for its SureBond and PremiumPlus thinsets, and MAPEI's Ceramic Tile Mortar data sheet gives 16 to 24 hours. Cure time is longer in cold or humid conditions.",
  },
  {
    question: "What size notched trowel should I use?",
    answer:
      "Start with the notch size the thinset maker lists for your tile, then lift a freshly set tile and check the back. ANSI A108.5 calls for at least 80% average mortar contact, or 95% on exterior and shower installations. Larger tiles and tiles with deep back patterns may need a larger notch.",
  },
  {
    question: "Should I start tiling from the center or the wall?",
    answer:
      "Plan it with a dry layout first. Starting from center lines splits the cut tiles evenly between opposite walls, but you can shift the lines so you don't end with a narrow sliver of tile along a visible wall or doorway. Snap chalk lines once the layout is set.",
  },
  {
    question: "What is back-buttering and when do I need it?",
    answer:
      "Back-buttering (now often called back-troweling) means spreading a thin coat of thinset on the back of the tile as well as on the floor. It is not required for every tile. It is a way to reach the mortar contact ANSI A108.5 calls for (at least 80%, or 95% on exterior and shower installations). Custom Building Products notes that larger tiles, tiles with deep back patterns and ungauged natural stone may need it.",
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
  headline: "How to Lay Tile Step by Step",
  description:
    "Complete step-by-step guide to laying floor and wall tiles — substrate prep, layout, thinset, setting, grouting, and sealing.",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://buildcalczone.com/guides/how-to-lay-tile-step-by-step" },
  datePublished: "2026-06-25",
  dateModified: "2026-12-01",
  author: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  publisher: { "@type": "Organization", name: "BuildCalc", url: "https://buildcalczone.com" },
  image: { "@type": "ImageObject", url: "https://buildcalczone.com/opengraph-image", width: 1200, height: 630 },
};

const stepNumber: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "28px",
  height: "28px",
  borderRadius: "50%",
  background: "var(--accent)",
  color: "#fff",
  fontSize: "13px",
  fontWeight: 700,
  marginRight: "10px",
  flexShrink: 0,
};
const stepRow: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "24px",
};
const stepContent: React.CSSProperties = { flex: 1 };
const stepTitle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  color: "var(--text-1)",
  marginBottom: "8px",
};

export default function HowToLayTileStepByStep() {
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
        <Breadcrumb current="How to Lay Tile Step by Step" />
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
            Tile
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
            How to Lay Tile Step by Step
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-2)",
              lineHeight: 1.7,
            }}
          >
            Most tiling mistakes happen before a single tile goes down — in the
            substrate prep and layout planning. Get those right and the rest
            follows. This guide covers every stage from bare floor to finished
            grout.
          </p>
        </header>

        {/* Tools list */}
        <h2 style={sectionHeading}>What you&apos;ll need</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6px 24px",
            marginBottom: "20px",
          }}
        >
          {[
            "Notched trowel (size matched to tile)",
            "Rubber mallet",
            "Tile spacers",
            "Grout float",
            "Chalk line + pencil",
            "Spirit level",
            "Tile cutter or wet saw",
            "Sponges + clean buckets",
            "Thinset mortar",
            "Grout (sanded or unsanded)",
            "Tile sealer (for natural stone)",
            "Knee pads",
          ].map((item) => (
            <p
              key={item}
              style={{ fontSize: "14px", color: "var(--text-2)", margin: 0 }}
            >
              · {item}
            </p>
          ))}
        </div>

        {/* Steps */}
        <h2 style={sectionHeading}>Step-by-step process</h2>

        <div style={stepRow}>
          <span style={stepNumber}>1</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Prepare the substrate</h3>
            <p style={paragraph}>
              The tile is only as good as what&apos;s underneath. The surface must be
              clean, dry, flat, and structurally sound. For concrete floors,
              fill any cracks and grind down high spots. A wood subfloor must
              be stiff: Custom Building Products, for example, requires plywood
              floors under its thinset to deflect no more than L/360. Use a
              substrate your thinset maker lists — such as cement backer
              board, or exterior-grade plywood for some thinsets in dry
              interior areas — and fasten it per its maker&apos;s instructions.
            </p>
            <NoteBox>
              Check flatness with a long straightedge, measuring from the high
              points. For tile with any edge 15&quot; (38 cm) or longer, ANSI
              A108.02 allows no more than 1/8&quot; in 10 ft (3 mm in 3 m) and
              1/16&quot; in 24&quot; (1.6 mm in 0.6 m). Smaller tile has a
              looser limit — check your thinset maker&apos;s instructions.
              Level low spots before tiling: thinset is not meant to fill them.
            </NoteBox>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>2</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Plan your layout — dry-lay first</h3>
            <p style={paragraph}>
              Find the center of the room by measuring and snapping two chalk
              lines that intersect at 90°. Check they&apos;re square using the 3-4-5
              method: measure 3 ft along one line, 4 ft along the other — the
              diagonal between those two points should be exactly 5 ft.
            </p>
            <p style={paragraph}>
              Dry-lay a full row of tiles along each chalk line without
              adhesive. This shows you where cuts will fall at the edges. Adjust
              the starting point so you don&apos;t end with a narrow sliver of
              tile along any visible wall (a common rule of thumb is no less
              than half a tile).
            </p>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>3</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Choose the right grout joint size</h3>
            <p style={paragraph}>
              The grout joint takes up size variation between tiles. It does
              not absorb movement — cement grout cures hard, so movement is
              handled by sealant-filled movement joints (see step 7). Size the
              joint from the tile you actually bought: measure tiles from
              several boxes, and per ANSI A108.02 make the joint at least 3×
              the difference between the largest and smallest tile, and never
              less than 1/16&quot; (1.6 mm). For offset layouts of tile longer
              than 15&quot;, the average joint must be at least 1/8&quot;
              (3.2 mm) for rectified tile and 3/16&quot; (4.8 mm) for
              calibrated tile. Use the manufacturer&apos;s recommended joint if
              it is wider. Our{" "}
              <Link href="/guides/tile-grout-gap-guide" style={link}>
                tile grout gap guide
              </Link>{" "}
              explains the rules with examples.
            </p>
            <NoteBox>
              Choose sanded or unsanded grout by the joint width range printed
              on the grout bag. Check the grout maker&apos;s instructions before
              using sanded grout on polished stone or glass tile.
            </NoteBox>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>4</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Mix and apply thinset</h3>
            <p style={paragraph}>
              Mix thinset with the amount of water on the bag to a smooth,
              paste-like consistency — combed ridges should stand without
              slumping. Let it slake (stand) for the time on the bag, then stir
              again before use; Custom Building Products&apos; SureBond and
              PremiumPlus instructions say 5–10 minutes. Don&apos;t add more
              water later.
            </p>
            <p style={paragraph}>
              Skim a coat of thinset onto the floor with the flat side of the
              notched trowel, then add more and comb it in one direction with
              the notched side held at 45°. Spread only as much as you can tile
              before it skins over. Open time varies with the product and
              conditions; if the thinset is no longer sticky to the touch,
              recomb it, or scrape it off and replace it if it has dried.
            </p>
            <NoteBox>
              ANSI A108.5 calls for an average mortar contact of at least 80%
              under each tile, or 95% on exterior and shower installations,
              with the corners fully supported. Lift a freshly set tile now and
              then to check. Larger tiles, tiles with deep back patterns and
              natural stone may need a larger notch or back-buttering (a thin
              coat of thinset on the tile back) to get there.
            </NoteBox>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>5</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Set the tiles</h3>
            <p style={paragraph}>
              Place each tile along your chalk lines and press it firmly into
              the thinset, moving it back and forth across the trowel ridges to
              collapse them. Insert spacers at the corners. Check level often
              with a spirit level and tap tiles into place with a rubber mallet
              and a beating block.
            </p>
            <p style={paragraph}>
              Work outward from the center in quadrants. Save cut tiles for the
              edges — cut these last once the full tiles are set and you can
              measure precisely.
            </p>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>6</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Allow thinset to cure — then grout</h3>
            <p style={paragraph}>
              While the thinset is still soft, clear it out of the joints so at
              least 2/3 of the tile depth is left for grout (MAPEI cites ANSI
              A108.10 for this). Then wait the time on the thinset bag before
              grouting — for example, 24 hours as a guideline for Custom
              Building Products&apos; SureBond and PremiumPlus. Allow longer in
              cold or humid conditions.
            </p>
            <p style={paragraph}>
              Remove the spacers, mix the grout as its bag directs, and press
              it firmly into the joints with a rubber float held at an angle,
              working diagonally across the joints. Remove excess grout from
              the tile face with the edge of the float before it hardens.
            </p>
          </div>
        </div>

        <div style={stepRow}>
          <span style={stepNumber}>7</span>
          <div style={stepContent}>
            <h3 style={stepTitle}>Clean and finish</h3>
            <p style={paragraph}>
              When the grout has firmed up (the grout bag gives the time),
              clean the tile surface with a damp sponge using diagonal strokes.
              Rinse the sponge often — dirty water smears grout haze back onto
              the tiles.
            </p>
            <p style={paragraph}>
              If you seal the grout, wait the curing time on the grout and
              sealer labels first. Leave movement
              joints (filled with flexible sealant, not grout) at all perimeter
              edges and inside corners, and across large floors about every
              20–25 ft (6.1–7.6 m) indoors or 8–12 ft (2.4–3.7 m) outdoors, per
              TCNA Handbook EJ171.
            </p>
          </div>
        </div>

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
            How many tiles do you need?
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-2)",
              marginBottom: "12px",
            }}
          >
            Enter your room dimensions, tile size and grout joint to get the
            tile count with waste.
          </p>
          <Link
            href="/tile-calculator"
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
            Use the Tile Calculator →
          </Link>
        </div>

        <RelatedGuides
          links={[
            { href: "/guides/how-many-tiles-do-i-need", label: "How Many Tiles Do I Need?", description: "tile count, waste by layout pattern and rounding to full boxes" },
            { href: "/guides/tile-grout-gap-guide", label: "Tile Grout Gap Guide", description: "minimum joint width under ANSI A108.02, lippage and movement joints" },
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
        <p style={paragraph}>Checked 1 December 2026.</p>
        <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
          <li style={listItem}>
            ANSI A108.02 (substrate flatness for tile with an edge 15&quot; or
            longer, section 4.1.4.3.1) and ANSI A108.5 (mortar contact, 2017
            edition), as quoted by the Ceramic Tile Education Foundation:{" "}
            <em>Is Your Floor or Wall Flat Enough for Large Format Tile?</em>{" "}
            (updated 2020) and <em>Never Assume You Have Sufficient Mortar
            Coverage</em> (updated 2024).
          </li>
          <li style={listItem}>
            Custom Building Products, technical data sheets TDS-195 SureBond
            Unsanded Thin-Set Mortar and TDS-193 PremiumPlus Thin-Set Mortar
            (published 14 May 2024): mixing, slake time, coverage,
            back-troweling, L/360 deflection, time before grouting.
          </li>
          <li style={listItem}>
            MAPEI, Ceramic Tile Mortar data sheet (edition 17 July 2018):
            joint clean-out to 2/3 of tile depth (ANSI A108.10), 16–24 hours
            before grouting.
          </li>
          <li style={listItem}>
            TCNA Handbook, EJ171 (movement joints).
          </li>
        </ul>
      </article>
    </>
  );
}
