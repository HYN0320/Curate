import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

function ChatBox({ messages }) {
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        height: "60vh",
        overflowY: "auto",
        padding: "20px 10px",
        background: "rgba(0,0,0,0.2)",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.05)"
      }}
    >
      {messages.map((msg, i) => (
        <ChatMessage key={i} role={msg.role} text={msg.text} />
      ))}

      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatBox;
