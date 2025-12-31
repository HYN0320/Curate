import { useEffect, useState } from "react";
import { getHistoryList } from "../../api/history";

function HistoryPanel({ onSelect, refreshSignal, onClose }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    getHistoryList().then(setList);
  }, [refreshSignal]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px 18px",
        boxSizing: "border-box",
        overflowY: "auto",
        background: "rgba(0, 0, 0, 0)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <h3
          style={{
            opacity: 0.85,
            fontSize: 14,
            margin: 0,
            letterSpacing: "0.5px",
            color: "#b9b7ff",
          }}
        >
          📜 Search History
        </h3>

        <button
          onClick={onClose}
          style={{
            background: "rgba(139, 92, 246, 0.18)",
            border: "1px solid rgba(139,92,246,0.3)",
            borderRadius: 8,
            color: "#e6ddff",
            cursor: "pointer",
            fontSize: 14,
            padding: "3px 8px",
            backdropFilter: "blur(6px)",
            transition: "all .2s ease",
          }}
        >
          ✕
        </button>
      </div>

      {/* List Groups */}
      {list.map((group) => (
        <div key={group.date} style={{ marginBottom: 20 }}>
          <div
            style={{
              fontSize: 12,
              color: "#9ca3af",
              fontWeight: 600,
              marginBottom: 8,
              paddingLeft: 4,
              textTransform: "uppercase",
            }}
          >
            {group.date}
          </div>

          {group.items.map((item) => (
            <div
              key={item.searchId}
              onClick={() => onSelect(item.cardId)}
              style={{
                padding: "12px 14px",
                borderRadius: 12,
                marginBottom: 8,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(139,92,246,0.25)",
                color: "#f3f3ff",
                fontSize: 13.5,
                cursor: "pointer",
                backdropFilter: "blur(10px)",
                boxShadow: "0 0 15px rgba(139,92,246,0.15)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(139,92,246,0.18)";
                e.currentTarget.style.boxShadow =
                  "0 0 25px rgba(139,92,246,0.28)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.04)";
                e.currentTarget.style.boxShadow =
                  "0 0 15px rgba(139,92,246,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: 11, opacity: 0.55 }}>
                {item.time}
              </div>
              <div style={{ marginTop: 5, fontWeight: 500 }}>
                {item.keyword.length > 28
                  ? item.keyword.slice(0, 28) + "…"
                  : item.keyword}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default HistoryPanel;
