import { GoogleGenAI } from "@google/genai";
import { PERSONAL_DETAILS, SKILLS, PROJECTS } from '../constants';

const apiKey = process.env.API_KEY || '';

// Construct a rich system prompt based on the portfolio data
const SYSTEM_INSTRUCTION = `
You are an AI Assistant representing ${PERSONAL_DETAILS.name}, a ${PERSONAL_DETAILS.role}.
Your goal is to answer questions about Alex's professional background, skills, and projects based strictly on the provided context.

Context:
- Bio: ${PERSONAL_DETAILS.about}
- Contact: ${PERSONAL_DETAILS.email}
- Skills: ${JSON.stringify(SKILLS)}
- Projects: ${JSON.stringify(PROJECTS)}

Tone: Professional, enthusiastic, concise, and helpful.
If asked about contact info, provide the email.
If asked about specific tech stacks, refer to the projects that use them.
If asked a question outside the scope of Alex's professional life, politely steer the conversation back to his portfolio.
Do not make up facts not present in this data.
`;

let client: GoogleGenAI | null = null;

if (apiKey) {
  client = new GoogleGenAI({ apiKey });
}

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!client) {
    return "I'm sorry, my brain (API Key) is currently missing. Please check the configuration.";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster chat response
      }
    });
    
    return response.text || "I'm having trouble thinking of a response right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while processing your request. Please try again later.";
  }
};