import type { ReactNode } from "react";
import Link from "next/link";
import { IconInfoCircle } from "@tabler/icons-react";

export const sectionHeading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 600,
  color: "var(--text-1)",
  margin: "32px 0 12px",
  paddingBottom: "8px",
  borderBottom: "0.5px solid #dddbd2",
};
export const paragraph: React.CSSProperties = {
  fontSize: "15px",
  color: "var(--text-2)",
  lineHeight: 1.8,
  marginBottom: "14px",
};
export const listItem: React.CSSProperties = {
  fontSize: "15px",
  color: "var(--text-2)",
  lineHeight: 1.8,
  marginBottom: "6px",
};
export const note: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-3)",
  lineHeight: 1.7,
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  padding: "12px 16px",
  margin: "12px 0 20px",
};
export const formula: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  padding: "14px 18px",
  fontSize: "15px",
  color: "var(--text-1)",
  margin: "12px 0",
};
export const link: React.CSSProperties = {
  color: "var(--accent)",
  textDecoration: "underline",
};
export const table: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};
export const th: React.CSSProperties = {
  textAlign: "left",
  padding: "10px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-1)",
  fontWeight: 600,
  background: "var(--accent-light)",
};
export const td: React.CSSProperties = {
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-2)",
};

const tableWrap: React.CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: "10px",
  // Wide tables scroll sideways on narrow screens instead of being cut off
  overflowX: "auto",
  margin: "12px 0 20px",
};

export function GuideTable({ children }: { children: ReactNode }) {
  return (
    <div style={tableWrap}>
      <table style={table}>{children}</table>
    </div>
  );
}

export function IntroText({ children }: { children: ReactNode }) {
  return (
    <p
      style={{
        fontSize: "15px",
        color: "var(--text-2)",
        lineHeight: 1.7,
        background: "var(--accent-light)",
        borderLeft: "3px solid var(--accent)",
        borderRadius: "0 8px 8px 0",
        padding: "12px 16px",
      }}
    >
      {children}
    </p>
  );
}

export function NoteBox({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "flex-start",
        fontSize: "13px",
        color: "var(--text-2)",
        lineHeight: 1.7,
        background: "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "12px 16px",
        margin: "12px 0 20px",
      }}
    >
      <IconInfoCircle
        size={16}
        color="var(--accent)"
        aria-hidden="true"
        style={{ flexShrink: 0, marginTop: "3px" }}
      />
      <span>{children}</span>
    </div>
  );
}

export type RelatedLink = { href: string; label: string; description: string };

/** "Related Guides" section near the end of a guide: h2 (picked up by the TOC) + link list. */
export function RelatedGuides({
  title = "Related Guides",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <>
      <h2 style={sectionHeading}>{title}</h2>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        {links.map((l) => (
          <li key={l.href} style={listItem}>
            <Link href={l.href} style={link}>
              {l.label}
            </Link>{" "}
            — {l.description}
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * "Sources" section at the very end of a guide: h2 (picked up by the TOC), the date the
 * guide was checked against these sources, and one <Source> per document. List only
 * documents actually read (see docs/content-rules.md); say so when a standard was only
 * read as quoted elsewhere.
 */
export function Sources({ checked, children }: { checked: string; children: ReactNode }) {
  return (
    <>
      <h2 style={sectionHeading}>Sources</h2>
      <p style={paragraph}>Checked {checked}.</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>{children}</ul>
    </>
  );
}

export function Source({ children }: { children: ReactNode }) {
  return <li style={listItem}>{children}</li>;
}

const crumbPill: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-2)",
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "20px",
  padding: "4px 12px",
  textDecoration: "none",
  display: "inline-block",
};

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: "16px" }}>
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          flexWrap: "wrap",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link href="/" style={crumbPill}>
            Home
          </Link>
        </li>
        <li aria-hidden="true" style={{ color: "var(--text-3)", fontSize: "12px" }}>/</li>
        <li>
          <Link href="/guides" style={crumbPill}>
            Guides
          </Link>
        </li>
        <li aria-hidden="true" style={{ color: "var(--text-3)", fontSize: "12px" }}>/</li>
        <li>
          <span
            aria-current="page"
            style={{
              ...crumbPill,
              color: "var(--accent-text)",
              background: "var(--accent-light)",
              border: "1px solid var(--accent-light)",
            }}
          >
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
