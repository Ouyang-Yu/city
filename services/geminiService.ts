import { GoogleGenAI, Modality } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Generates a single image using Imagen 4.
 * We run this in parallel to get 4 variations.
 */
export const generateWallpaper = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '9:16',
      },
    });

    const imageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!imageBytes) {
      throw new Error("No image data returned from API");
    }

    return imageBytes;
  } catch (error) {
    console.error("Error generating wallpaper:", error);
    throw error;
  }
};

/**
 * Remixes an image using Gemini Flash Image (Image-to-Image / Editing).
 * Uses the existing image as a reference.
 */
export const remixWallpaper = async (base64Image: string, originalPrompt: string): Promise<string> => {
  const ai = getClient();

  try {
    // We construct a prompt that asks for a variation/remix based on the visual style
    const remixPrompt = `Generate a new high-quality phone wallpaper (9:16 aspect ratio) that is a creative variation of this image. Maintain the vibe: "${originalPrompt}". Make it distinct but thematically similar.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: remixPrompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Handling the response for generated content with Image modality
    const part = response.candidates?.[0]?.content?.parts?.[0];
    
    if (part && part.inlineData && part.inlineData.data) {
       return part.inlineData.data;
    }

    throw new Error("No image generated from remix");
  } catch (error) {
    console.error("Error remixing wallpaper:", error);
    throw error;
  }
};
