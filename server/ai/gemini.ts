import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "fs";
import * as path from "path";
import { randomUUID } from "crypto";

// This blueprint references javascript_gemini integration
// Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY || "" });

export async function generateChildFriendlyImage(
  prompt: string,
  ageGroup: string
): Promise<string> {
  const ageStyles = {
    "2-4": "cute cartoon style, simple shapes, bright colors, minimal details, friendly faces, very simple composition",
    "4-6": "colorful illustration, moderate detail, expressive characters, educational context, playful style",
    "6-8": "detailed cartoon art, realistic colors, action-oriented, learning scenario, vibrant and engaging",
  };

  const style = ageStyles[ageGroup as keyof typeof ageStyles] || ageStyles["4-6"];
  const safetyPrefix = "child-friendly, educational, safe for kids, no scary elements, G-rated, ";
  const fullPrompt = `${safetyPrefix}${style}, ${prompt}`;

  try {
    // IMPORTANT: only gemini-2.0-flash-preview-image-generation model supports image generation
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No image generated");
    }

    const content = candidates[0].content;
    if (!content || !content.parts) {
      throw new Error("No content in response");
    }

    for (const part of content.parts) {
      if (part.inlineData && part.inlineData.data) {
        // Convert base64 to data URL for frontend use
        const mimeType = part.inlineData.mimeType || "image/png";
        return `data:${mimeType};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data in response");
  } catch (error) {
    console.error("Failed to generate image:", error);
    // Return a placeholder data URL
    return "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZWJjZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZjZiNmIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn46oPC90ZXh0Pjwvc3ZnPg==";
  }
}

export async function generateCueCardImage(title: string, topic: string, ageGroup: string): Promise<string> {
  const prompt = `${title} related to ${topic}, educational illustration`;
  return generateChildFriendlyImage(prompt, ageGroup);
}

export async function generateQuizImage(question: string, topic: string, ageGroup: string): Promise<string> {
  const prompt = `illustration for quiz question about ${topic}: ${question}`;
  return generateChildFriendlyImage(prompt, ageGroup);
}

export async function generateStoryImage(title: string, topic: string, ageGroup: string): Promise<string> {
  const prompt = `storybook illustration for "${title}" about ${topic}`;
  return generateChildFriendlyImage(prompt, ageGroup);
}
