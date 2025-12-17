
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEducationalInsight(stats: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `En tant que consultant en gestion éducative, analyse ces données de complexe scolaire : ${JSON.stringify(stats)}. Donne 3 conseils stratégiques courts pour améliorer les performances du complexe (Maternelle à BTS). Réponds en français.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "L'IA est temporairement indisponible pour l'analyse.";
  }
}

export async function suggestStudentImprovement(studentName: string, grades: number[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `L'élève ${studentName} a les notes suivantes : ${grades.join(', ')}. Suggère un plan d'action pédagogique rapide pour l'aider. Réponds en français de manière encourageante.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Student Analysis Error:", error);
    return "Impossible de générer des suggestions pour le moment.";
  }
}
