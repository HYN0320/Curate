import React from "react";

const menuStyle = {
  position: "absolute",
  top: "48px",
  left: "0",
  background: "rgba(35,35,35,0.95)",
  backdropFilter: "blur(6px)",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "8px 0",
  width: "180px",
  zIndex: 100,
};

const itemStyle = {
  padding: "10px 14px",
  cursor: "pointer",
  color: "#fff",
  fontSize: "14px",
  transition: "0.2s",
};

function ModeDropdown({ onSelect }) {
  return (
    <div style={menuStyle}>
      <div style={itemStyle} onClick={() => onSelect("text")}>📄 텍스트 요약</div>
      <div style={itemStyle} onClick={() => onSelect("url")}>🔗 URL 요약</div>
      <div style={itemStyle} onClick={() => onSelect("pdf")}>📎 PDF 업로드</div>
      <div style={itemStyle} onClick={() => onSelect("research")}>🔍 자동 리서치</div>
    </div>
  );
}

export default ModeDropdown;
