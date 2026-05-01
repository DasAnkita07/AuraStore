import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn('Gemini API Key is missing. Check your .env file.');
}

const genAI = new GoogleGenerativeAI(apiKey || 'placeholder-key');

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const getSmartRecommendations = async (userQuery, products) => {
  try {
    const prompt = `You are an expert shopping assistant. Given the following products: ${JSON.stringify(products)}. 
    User query: "${userQuery}". 
    Recommend the top 3 products that match the query. Return only a JSON array of product IDs.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Basic extraction of JSON if AI wraps it in code blocks
    const jsonMatch = text.match(/\[.*\]/s);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};
