import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

// 1. Find out exactly where this specific file lives right now
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Safely jump up to the outer parent directory to look for the .env
// '../../.env' steps out of 'utils/', out of 'backend/', and into the project root
dotenv.config({ path: path.resolve(__dirname, "../.env") });
// Ensure the API key is actually loaded
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ ERROR: GEMINI_API_KEY is not defined in your environment variables.");
}

// Explicitly pass the API key to the SDK constructor
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const getGeminiAPIResponse = async (message) => {
  if (!message) {
    throw new Error("Prompt cannot be empty");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash", 
      contents: message,
    });

    return response.text; 
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
};


export default getGeminiAPIResponse;

// --- CLEAN TEST BLOCK ---
(async () => {
  if (process.argv[1] === fileURLToPath(import.meta.url)) {
    console.log("🔄 Testing Gemini API response directly...");
    try {
      const reply = await getGeminiAPIResponse("Hello! Give me a one-sentence motivational quote.");
      console.log("\n✨ Gemini Reply:\n", reply);
    } catch (error) {
      console.error("\n❌ Test Failed:", error.message);
    }
  }
})();