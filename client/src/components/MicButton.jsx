import React, { useState } from "react";
import axios from "axios";

export default function MicButton({ addMessage }) {
  const [recording, setRecording] = useState(false);

  const handleClick = async () => {
    if (!recording) {
      addMessage("user", "🎤 [Simulated voice input]");
      try {
        const res = await axios.post("http://localhost:5000/api/voice/start");
        if (res.data?.ok) {
          addMessage("rev", "Hello! I'm Rev, your Revolt Motors assistant (placeholder).");
        } else {
          addMessage("rev", "⚠️ Placeholder response from server. See console for details.");
        }
        console.log("Server response:", res.data);
      } catch (err) {
        console.error(err);
        addMessage("rev", "⚠️ Failed to connect to backend.");
      }
    }
    setRecording(!recording);
  };

  return (
    <div>
      <button
        onClick={handleClick}
        style={{ padding: "10px 14px", background: "#0b5fff", color: "#fff", border: "none", borderRadius: 6 }}
      >
        {recording ? "Stop" : "Start Talking"}
      </button>
    </div>
  );
}
