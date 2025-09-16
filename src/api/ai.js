import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = AIzaSyCANLekIZ8C8nQmWOUIPEhC1oq46srXs;

const genAI = new GoogleGenerativeAI(API_KEY);
export const suggestBook = async (preference, language) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `Suggest a ${preference} book in ${language}. Return title and author.`;
  const result = await model.generateContent(prompt);
  return result.response.text();
};
