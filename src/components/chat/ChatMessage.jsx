function ChatMessage({ role, text }) {
  const isUser = role === "user";

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        margin: "14px 0"
      }}
    >
      <div
        style={{
          background: isUser
            ? "rgba(59,130,246,0.25)"
            : "rgba(255,255,255,0.06)",
          padding: "14px 18px",
          borderRadius: "16px",
          maxWidth: "60%",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 0 14px rgba(0,0,0,0.25)",
          color: "#fff"
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default ChatMessage;
