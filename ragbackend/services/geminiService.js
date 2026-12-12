import "dotenv/config"
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

//convert text into embeddings
export const createEmbedding = async(text, taskType)=>{
    const response= await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
        config: {
            taskType: taskType
        }

    });
    return response.embeddings[0].values;
};

//Generaate answer using gemini
export const generateAnswer = async (question, context)=>{
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `
        Answer using only the following documents information.
        
        Document:  ${context}
        Question: ${question}
        If the anser is not available,
        say "Answer not found in the uploaded document."`
    });

    return response.text;
    
}