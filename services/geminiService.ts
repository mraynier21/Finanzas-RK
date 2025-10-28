
import { GoogleGenAI, Modality } from "@google/genai";

export async function editImageWithGemini(
    base64ImageData: string,
    mimeType: string,
    prompt: string
): Promise<string> {
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const imagePart = {
        inlineData: {
            data: base64ImageData,
            mimeType: mimeType,
        },
    };

    const textPart = {
        text: prompt,
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [imagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }
        
        throw new Error("No image data found in the Gemini API response.");

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to edit image with Gemini.");
    }
}