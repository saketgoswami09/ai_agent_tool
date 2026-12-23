import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const llmClient = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export const MODEL = "openai/gpt-oss-20b";
