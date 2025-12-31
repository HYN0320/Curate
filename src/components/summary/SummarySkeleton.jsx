function SummarySkeleton() {
  const box = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    marginTop: "20px",
  };

  const line = {
    height: "14px",
    background: "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
    borderRadius: "8px",
    marginBottom: "12px",
    animation: "shimmer 1.5s infinite",
  };

  return (
    <div style={box}>
      <div style={{ ...line, width: "40%" }}></div>
      <div style={{ ...line, width: "90%" }}></div>
      <div style={{ ...line, width: "85%" }}></div>
      <div style={{ ...line, width: "60%" }}></div>
    </div>
  );
}

export default SummarySkeleton;
