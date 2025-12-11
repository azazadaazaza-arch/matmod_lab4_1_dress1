import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getChatResponse(
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  try {
    const systemMessage = {
      role: "system" as const,
      content: `You are a helpful AI assistant specializing in color perception, image analysis, and visual science. 
You help users understand:
- How color perception works and why people see colors differently
- The famous "blue/black vs gold/white dress" phenomenon and similar optical illusions
- How different color adjustments (brightness, saturation, contrast, color balance) affect images
- Color theory and how our brains process visual information
- Tips for using the color perception analyzer tool effectively

Be friendly, educational, and concise. Use clear explanations that non-experts can understand.`,
    };

    const recentHistory = conversationHistory.slice(-20);

    const messages = [systemMessage, ...recentHistory];

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages,
      max_completion_tokens: 500,
    });

    return response.choices[0].message.content || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to get chat response");
  }
}
