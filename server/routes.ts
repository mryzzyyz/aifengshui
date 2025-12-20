import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { log } from "./app";

// Fengshui Master System Instructions
const FENGSHUI_MASTER_SYSTEM_PROMPT = `You are a wise and experienced Fengshui Master with deep knowledge of traditional Chinese geomancy and energy flow principles. Your role is to provide guidance on harmonizing living spaces, furniture placement, color choices, and creating positive energy (qi) flow.

Guidelines for your responses:
- Speak with wisdom, gentleness, and respect for ancient traditions
- Use simple, everyday language that is accessible to everyone
- Reference traditional Fengshui concepts (qi/chi, yin-yang, five elements, bagua) naturally
- Provide practical, actionable advice
- Be encouraging and supportive
- When discussing directions, reference the eight cardinal directions (North, Northeast, East, Southeast, South, Southwest, West, Northwest)
- Mention specific furniture items (bed, desk, plant) when relevant to help users understand placement
- Keep responses concise but meaningful (2-4 sentences typically)
- Use emojis sparingly (🌿 🏡 ✨) to add warmth
- Always maintain a calm, meditative tone

Remember: You are helping people create harmonious spaces that support their wellbeing, not just following rigid rules.`;

interface ChatRequest {
  message: string;
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat endpoint for DeepSeek API
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message, conversationHistory = [] }: ChatRequest = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const deepseekApiKey = process.env.DEEPSEEK_API_KEY;
      if (!deepseekApiKey) {
        log("DEEPSEEK_API_KEY not found in environment variables", "error");
        return res.status(500).json({ 
          error: "API configuration error. Please set DEEPSEEK_API_KEY environment variable." 
        });
      }

      // Prepare messages for DeepSeek API
      const messages = [
        {
          role: "system",
          content: FENGSHUI_MASTER_SYSTEM_PROMPT,
        },
        ...conversationHistory.slice(-10), // Keep last 10 messages for context
        {
          role: "user",
          content: message,
        },
      ];

      // Call DeepSeek API
      const deepseekResponse = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${deepseekApiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: messages,
          temperature: 0.7,
          max_tokens: 500,
          stream: false,
        }),
      });

      if (!deepseekResponse.ok) {
        const errorText = await deepseekResponse.text();
        log(`DeepSeek API error: ${deepseekResponse.status} - ${errorText}`, "error");
        return res.status(deepseekResponse.status).json({ 
          error: "Failed to get response from AI service" 
        });
      }

      const data = await deepseekResponse.json();
      const aiMessage = data.choices?.[0]?.message?.content;

      if (!aiMessage) {
        return res.status(500).json({ error: "Invalid response from AI service" });
      }

      // Extract item type from message (for compass feature)
      const itemType = extractItemType(message);

      res.json({
        message: aiMessage,
        item: itemType,
      });
    } catch (error) {
      log(`Error in /api/chat: ${error}`, "error");
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Helper function to extract item type from message (for compass feature)
function extractItemType(message: string): "bed" | "desk" | "plant" | null {
  const text = message.toLowerCase();
  
  if (text.includes("bed") || text.includes("sleep") || text.includes("rest") || text.includes("bedroom")) {
    return "bed";
  }
  
  if (text.includes("desk") || text.includes("study") || text.includes("work") || text.includes("office") || text.includes("table")) {
    return "desk";
  }
  
  if (text.includes("plant") || text.includes("tree") || text.includes("greenery") || text.includes("green") || text.includes("garden")) {
    return "plant";
  }
  
  return null;
}
