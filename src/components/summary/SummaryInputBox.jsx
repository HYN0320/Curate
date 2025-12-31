import { useState, useRef } from "react";
import ModeDropdown from "./ModeDropdown";

function SummaryInputBox({ mode, setMode, input, setInput, file, setFile, onSubmit }) {
  const [open, setOpen] = useState(false);
  const fileRef = useRef();

  const container = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.06)",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
  };

  const btnPlus = {
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    cursor: "pointer",
    border: "none",
    fontSize: "22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const inputBox = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: "15px",
    marginLeft: "12px",
  };

  const sendBtn = {
    marginLeft: "10px",
    background: "rgba(59,130,246,0.25)",
    border: "1px solid rgba(59,130,246,0.4)",
    padding: "10px 14px",
    borderRadius: "10px",
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <div style={{ position: "relative" }}>
      {/* 입력창 박스 */}
      <div style={container}>
        {/* + 버튼 */}
        <button style={btnPlus} onClick={() => setOpen(!open)}>+</button>

        {/* 입력창 */}
        {mode !== "pdf" ? (
          <input
            style={inputBox}
            placeholder={
              mode === "text"
                ? "요약할 텍스트 입력"
                : mode === "url"
                ? "URL 입력"
                : mode === "research"
                ? "리서치 주제 입력"
                : ""
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        ) : (
          <div
            style={{ color: "#fff", cursor: "pointer", marginLeft: "12px" }}
            onClick={() => fileRef.current.click()}
          >
            {file ? file.name : "PDF 파일 선택"}
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
        )}

        {/* 실행 버튼 */}
        <button style={sendBtn} onClick={onSubmit}>▶</button>
      </div>

      {/* 모드 드롭다운 */}
      {open && <ModeDropdown onSelect={(m) => { setMode(m); setOpen(false); }} />}
    </div>
  );
}

export default SummaryInputBox;
