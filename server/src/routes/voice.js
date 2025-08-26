import express from "express";
import { startSession } from "../services/geminiService.js";

const router = express.Router();

// Start Gemini voice session (placeholder)
router.post("/start", async (req, res) => {
  try {
    const response = await startSession();
    res.json({ ok: true, data: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to start session" });
  }
});

export default router;
