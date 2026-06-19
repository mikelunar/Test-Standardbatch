/** The gold "— LABEL —" eyebrow used above each section heading. */
export default function SectionLabel({ children }: { children: React.ReactNode }) {
  const rule = (
    <span
      style={{
        display: "inline-block",
        width: 32,
        height: 1,
        background: "rgba(200,152,106,0.4)",
      }}
    />
  );
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 18,
      }}
    >
      {rule}
      <span
        className="font-space"
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "var(--gold)",
        }}
      >
        {children}
      </span>
      {rule}
    </div>
  );
}
