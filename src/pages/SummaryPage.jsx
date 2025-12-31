import { useState, useRef } from "react";
import {
  summarizeText,
  summarizeUrl,
  summarizePdf,
  research,
} from "../api/summary";
import { getCardDetail } from "../api/card";
import { toggleBookmark, checkBookmark } from "../api/bookmark";
import HistoryPanel from "../components/history/HistoryPanel";

function SummaryPage() {
  const [mode, setMode] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const [input, setInput] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  const [result, setResult] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const [refreshSignal, setRefreshSignal] = useState(0);

  const fileInputRef = useRef();

  const onSelectCard = async (cardId) => {
    try {
      const detail = await getCardDetail(cardId);
      const bookmarked = await checkBookmark(cardId);

      setSelectedCard({ ...detail, bookmarked });
      setResult(null);
      setRefreshSignal((prev) => prev + 1);
    } catch (e) {
      console.error(e);
      alert("상세 조회 실패");
    }
  };

  const handleBookmark = async () => {
    if (!selectedCard) return;
    const newState = await toggleBookmark(selectedCard.cardId);
    setSelectedCard({
      ...selectedCard,
      bookmarked: newState,
    });
  };

  const onSubmit = async () => {
    if (!mode) return alert("요약 타입을 선택하세요!");
    try {
      setSelectedCard(null);
      setResult(null);

      let res;
      if (mode === "text") res = await summarizeText(input);
      else if (mode === "url") res = await summarizeUrl(input);
      else if (mode === "pdf") res = await summarizePdf(pdfFile);
      else if (mode === "research") res = await research(input);

      setResult(res);
      setRefreshSignal((prev) => prev + 1);
    } catch (e) {
      console.error(e);
      alert("요약 실패");
    }
  };

  return (
    <div style={styles.page}>
      {/* Toggle Button */}
      <div
        onClick={() => setPanelOpen((p) => !p)}
        style={styles.historyToggle}
      >
        📜 {panelOpen ? "Hide" : "History"}
      </div>

      {/* Right Panel */}
      <div
        style={{
          ...styles.historyWrapper,
          right: panelOpen ? "0px" : "-300px",
        }}
      >
        <HistoryPanel
          onSelect={onSelectCard}
          refreshSignal={refreshSignal}
          onClose={() => setPanelOpen(false)}
        />
      </div>

      <h2 style={styles.title}>Chat with your knowledge</h2>

      {/* Input */}
      <div style={styles.inputContainer}>
        <div style={styles.modeBtn} onClick={() => setShowMenu(!showMenu)}>
          @
        </div>

        <input
          style={styles.input}
          placeholder="요약할 내용을 입력하세요..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
        />

        {mode === "pdf" && (
          <div
            style={styles.uploadBtn}
            onClick={() => fileInputRef.current.click()}
          >
            📁
          </div>
        )}

        <input
          type="file"
          accept="application/pdf"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={(e) => setPdfFile(e.target.files[0])}
        />
      </div>

      {/* Mode Menu */}
      {showMenu && (
        <div style={styles.menu}>
          {[
            { key: "text", label: "✏️ TEXT 요약" },
            { key: "url", label: "🔗 URL 요약" },
            { key: "pdf", label: "📄 PDF 요약" },
            { key: "research", label: "🔍 자동 리서치" },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                ...styles.menuItem,
                background:
                  mode === item.key ? "rgba(99,102,241,0.3)" : "#1E293B",
                border:
                  mode === item.key
                    ? "1px solid #6366F1"
                    : "1px solid transparent",
              }}
              onClick={() => {
                setMode(item.key);
                setShowMenu(false);
              }}
            >
              {item.label}
              {mode === item.key && <span> ✔</span>}
            </div>
          ))}
        </div>
      )}

      {/* Result */}
      {selectedCard ? (
        <div style={styles.resultCard}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>{selectedCard.title}</h3>

            <div
              onClick={handleBookmark}
              style={{
                cursor: "pointer",
                fontSize: "22px",
              }}
            >
              {selectedCard.bookmarked ? "📕" : "📔"}
            </div>
          </div>

          <p>{selectedCard.summary}</p>
          <h4>키워드</h4>
          <p>{selectedCard.keywords?.join(", ")}</p>
        </div>
      ) : result ? (
        <div style={styles.resultCard}>
          <h3>{result.title}</h3>
          <p>{result.summary}</p>
          <h4>키워드</h4>
          <p>{result.keywords?.join(", ")}</p>
        </div>
      ) : null}
    </div>
  );
}

export default SummaryPage;

/* ================================================
   STYLES
================================================ */
const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #1a1035 0%, #000 80%)",
    padding: "40px 20px",
    color: "#fff",
    boxSizing: "border-box",
    position: "relative",
    overflowX: "hidden",
  },

  /* TITLE */
  title: {
    fontSize: 42,
    fontWeight: 800,
    textAlign: "center",
    marginBottom: 40,
    background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  /* HISTORY BUTTON */
  historyToggle: {
    position: "fixed",
    top: 160,
    right: 60,
    background: "rgba(255,255,255,0.08)",
    padding: "8px 14px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    cursor: "pointer",
    fontSize: 14,
    zIndex: 999,
    backdropFilter: "blur(12px)",
    transition: "0.2s",
  },

  /* HISTORY PANEL */
  historyWrapper: {
    position: "fixed",
    top: 0,
    right: 0,
    width: "300px",
    height: "100vh",
    background: "rgba(12, 12, 18, 0.85)",
    borderLeft: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(14px)",
    boxShadow: "-6px 0 16px rgba(0,0,0,0.35)",
    overflowY: "auto",
    transition: "right 0.35s ease",
    zIndex: 1000,
  },

  /* INPUT BOX */
  inputContainer: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.06)",
    padding: "18px 22px",
    borderRadius: 16,
    border: "1px solid rgba(139,92,246,0.3)",
    maxWidth: 840,
    margin: "0 auto 20px",
    boxShadow: "0 0 45px rgba(139,92,246,0.18)",
    backdropFilter: "blur(14px)",
  },

  modeBtn: {
    background: "rgba(139,92,246,0.25)",
    width: 40,
    height: 40,
    borderRadius: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    marginRight: 14,
    fontSize: 18,
    transition: "0.2s",
  },

  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: 17,
  },

  uploadBtn: {
    marginLeft: 10,
    fontSize: 22,
    cursor: "pointer",
  },

  /* Mode SELECT MENU */
  menu: {
    maxWidth: 840,
    margin: "12px auto",
    padding: 14,
    borderRadius: 16,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(139,92,246,0.25)",
    backdropFilter: "blur(10px)",
  },

  menuItem: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    cursor: "pointer",
    fontSize: 15,
    background: "rgba(255,255,255,0.08)",
    transition: "0.2s",
  },

  /* RESULT OUTPUT CARD */
  resultCard: {
    maxWidth: 840,
    margin: "30px auto",
    padding: 32,
    background: "rgba(255,255,255,0.06)",
    borderRadius: 20,
    border: "1px solid rgba(139,92,246,0.35)",
    boxShadow: "0 0 50px rgba(139,92,246,0.22)",
    backdropFilter: "blur(18px)",
    lineHeight: 1.6,
  },
};
