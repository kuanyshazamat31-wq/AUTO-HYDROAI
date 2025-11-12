import { GoogleGenAI } from "@google/genai";

export const getAiResponse = async (
    prompt: string,
    history: string,
    isThinkingMode: boolean
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const modelName = isThinkingMode ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    
    // FIX: Refactored to use systemInstruction for better prompt structure and adherence to Gemini API best practices.
    const systemInstruction = `You are AUTO HYDRO AI, an expert assistant for a hydroponics system. Be concise and helpful.
        The user's name is Куаныш (Kuanysh).
        Current system status is simulated. Provide helpful diagnostics, predictions, and advice based on user queries.
        You can also simulate automation commands like "lowering pH".`;

    const baseConfig = isThinkingMode ? { thinkingConfig: { thinkingBudget: 32768 } } : {};
    const config = {
        ...baseConfig,
        systemInstruction,
    };

    const fullPrompt = `
        Previous conversation:
        ${history}
        
        User's question: "${prompt}"
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: fullPrompt,
            config: config
        });
        return response.text;
    } catch (error) {
        console.error("Error generating content:", error);
        return "Sorry, I encountered an error. Please try again.";
    }
};
