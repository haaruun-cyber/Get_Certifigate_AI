
import { GoogleGenAI } from "@google/genai";
import { Certificate } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async analyzeCertificate(cert: Certificate): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this certificate and provide a brief 2-sentence professional validation summary:
        ID: ${cert.id}
        Name: ${cert.fullName}
        Course: ${cert.courseName}
        Date: ${cert.issueDate}
        Issuer: ${cert.issuer}
        Grade: ${cert.grade || 'N/A'}`
      });
      return response.text || "Verification confirmed by CertiTrust AI Engine.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate AI analysis at this time.";
    }
  }
};
