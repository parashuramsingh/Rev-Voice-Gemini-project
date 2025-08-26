import React from "react";

export default function ChatBox({ messages }) {
  return (
    <div className="chat" role="log" aria-live="polite">
      {messages.length === 0 && <div>No messages yet. Click Start Talking to simulate.</div>}
      {messages.map((m, i) => (
        <div key={i} className={m.role === "user" ? "msg-user" : "msg-rev"}>
          <strong>{m.role === "user" ? "You: " : "Rev: "}</strong> {m.text}
        </div>
      ))}
    </div>
  );
}
