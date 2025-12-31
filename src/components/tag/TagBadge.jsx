export default function TagBadge({ tags }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
      {tags.map((t, i) => (
        <div
          key={i}
          style={{
            background: "#4f46e5",
            padding: "2px 8px",
            borderRadius: 10,
            fontSize: 11,
            color: "white",
          }}
        >
          {t}
        </div>
      ))}
    </div>
  );
}
