function DetailCard({ card }) {
  if (!card) return null;

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "30px auto",
        padding: 24,
        background: "#111827",
        borderRadius: 12,
        boxShadow: "0 0 20px rgba(0,0,0,0.35)",
        color: "#fff",
      }}
    >
      {/* 제목 */}
      <h2 style={{ fontSize: 22, marginBottom: 15 }}>{card.title}</h2>

      {/* 요약 */}
      <p style={{ lineHeight: 1.6, opacity: 0.95 }}>{card.summary}</p>

      {/* 키워드 */}
      <h4 style={{ marginTop: 20, marginBottom: 6, fontSize: 15, opacity: 0.8 }}>
        키워드
      </h4>
      <p style={{ opacity: 0.8 }}>{card.keywords?.join(", ")}</p>

      {/* 추가 정보 */}
      {card.sourceUrl && (
        <>
          <h4 style={{ marginTop: 20 }}>URL</h4>
          <a
            href={card.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#60a5fa" }}
          >
            {card.sourceUrl}
          </a>
        </>
      )}

      {card.createdAt && (
        <div style={{ marginTop: 20, opacity: 0.5, fontSize: 13 }}>
          생성일: {card.createdAt.replace("T", " ")}
        </div>
      )}
    </div>
  );
}

export default DetailCard;
