import React, { useState } from "react";
import ChatBox from "./components/ChatBox";
import MicButton from "./components/MicButton";

export default function App() {
  const [messages, setMessages] = useState([]);

  const addMessage = (role, text) => {
    setMessages((prev) => [...prev, { role, text }]);
  };

  return (
    <div className="container">
      <h1>Rev Voice Assistant (Demo)</h1>
      <ChatBox messages={messages} />
      <MicButton addMessage={addMessage} />
    </div>
  );
}
