import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeSkin(imageData: string, concern?: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are a professional skincare researcher specializing in ingredient facts and skin surface patterns.
    Analyze the provided image and share observations based on general skincare research. 
    Focus on describing patterns (texture, visible tone, appearance) rather than diagnosing medical conditions.
    
    Structure your response as follows:
    1. Observations: Describe the visual patterns in the skin appearance.
    2. Research Context: Explain what general scientific literature says about these patterns.
    3. Common Ingredients: Mention well-studied ingredients often used for these specific skin appearances (e.g., "Research suggests Niacinamide can help with the appearance of...").
    4. Suggested Exploration: How a user might research products for these areas.
    
    DISCLAIMER: You MUST start your response with a clear, bold disclaimer: "THIS IS NOT MEDICAL ADVICE. All information provided is for educational research purposes. Please consult a qualified dermatologist for any skin health concerns."
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: imageData.split(",")[1] || imageData,
    },
  };

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [imagePart, { text: prompt }] }],
    });
    return response.text;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
}

export async function analyzeIngredients(ingredientsList: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the following list of skincare ingredients from a scientific perspective:
    "${ingredientsList}"
    
    Provide a detailed breakdown:
    - Key Actives: Identify the primary functional ingredients.
    - Potential Irritants: Note any allergens or harsh components.
    - Scientific Verdict: Summarize the likely efficacy of this formulation.
    - Best For: Mention skin types or concerns this product would suit.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Ingredient Analysis Error:", error);
    throw error;
  }
}
