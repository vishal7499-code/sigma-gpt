import express from "express";
import Thread from "../models/Thread.js";
import getGeminiAPIResponse from "../utils/Gemini.js";

const router = express.Router();

// Get all threads
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    res.json(threads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch threads" });
  }
});

// Get specific thread messages
router.get("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId });
    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }
    res.json(thread.messages || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch chat" });
  }
});

// Delete thread
router.delete("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const deletedThread = await Thread.findOneAndDelete({ threadId });
    if (!deletedThread) {
      return res.status(404).json({ error: "Thread not found" });
    }
    res.status(200).json({ success: "Thread deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete thread" });
  }
});

// Unified Chat API Endpoint
router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;

  if (!threadId || !message) {
    return res.status(400).json({ error: "Missing required fields: threadId or message" });
  }

  try {
    let thread = await Thread.findOne({ threadId });

    if (!thread) {
      // Create a brand new thread if it's the first message
      thread = new Thread({
        threadId,
        title: message.substring(0, 30), // Short title from first message
        messages: [{ role: "user", content: message }]
      });
    } else {
      // Append user query to existing array
      thread.messages.push({ role: "user", content: message });
    }

    // Call Gemini SDK
    const assistantReply = await getGeminiAPIResponse(message);

    // Push response to message array
    thread.messages.push({ role: "assistant", content: assistantReply });
    thread.updatedAt = new Date();

    await thread.save();
    
    // Return structured payload back to React
    res.json({ reply: assistantReply });
  } catch (err) {
    console.error("Chat routing exception:", err);
    res.status(500).json({ error: "Something went wrong processing your request" });
  }
});

export default router;
