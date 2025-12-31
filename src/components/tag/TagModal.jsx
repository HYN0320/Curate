import React from "react";
import TagEditor from "./TagEditor";

export default function TagModal({ open, card, onClose, onUpdate }) {

  // 🔥 open이 false이거나 card가 없으면 아예 렌더링하지 않음
  if (!open || !card || !card.cardId) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 420,
          padding: "22px 26px",
          borderRadius: 14,
          background: "#1c1f26",
          boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
          color: "white",
        }}
      >
        <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
          태그 관리
        </h3>

        <div style={{ opacity: 0.8, fontSize: 14, marginBottom: 10 }}>
          카드 :{" "}
          <span style={{ color: "#9ab4ff" }}>
            {card?.title ?? "(제목 없음)"}
          </span>
        </div>

        <TagEditor cardId={card.cardId} onUpdate={onUpdate} />

        <button
          onClick={onClose}
          style={{
            width: "100%",
            marginTop: 16,
            padding: "10px",
            borderRadius: 10,
            border: "none",
            background: "#4f46e5",
            color: "white",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          닫기
        </button>
      </div>
    </div>
  );
}
