function ChatInput({ value, onChange, onSend }) {
  return (
    <div style={{
      marginTop: "20px",
      display: "flex",
      justifyContent: "center",
    }}>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSend()}
        placeholder="Chat with your knowledge base"
        style={{
          width: "60%",
          padding: "18px 20px",
          borderRadius: "14px",
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "#fff",
          fontSize: "16px",
          outline: "none",
          transition: "0.25s",
        }}
      />
    </div>
  );
}

export default ChatInput;
