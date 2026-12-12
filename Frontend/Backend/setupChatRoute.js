import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

// Initialize dotenv at the start of your application
dotenv.config();

// Initialize Gemini SDK once
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const setupChatRoute = (app) => {
  app.post('/api/chat', async (req, res) => {
    try {
      // Get the prompt from the request body
      console.log(req.body);
      const { prompt } = req.body; 

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // Call the Gemini model
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash", // Correct model name
        contents: prompt,
      });

      // Send back the response text
      res.json({ reply: response.text });

    } catch (error) {
         // Send a user-friendly error response back to the client
      if (error.status === 503) {
        return res.status(503).json({ 
          error: "AI servers are currently overloaded. Please try your request again in a few moments." 
        });
      }
      
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to generate AI response" });
    }
  });
};

export default setupChatRoute;
