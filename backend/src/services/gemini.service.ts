// backend/src/services/gemini.service.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

interface PromptInput {
  niche: string;
  outfit: string;
  location: string;
  mood: string;
  lighting: string;
  cameraAngle: string;
}

interface GeneratedPrompts {
  positivePrompt: string;
  negativePrompt: string;
}

const nicheStyles: Record<string, string> = {
  fashion: 'high fashion editorial, luxury clothing, vogue magazine style, couture, designer wear',
  fitness: 'athletic wear, gym setting, sporty dynamic pose, activewear, health and wellness aesthetic',
  beauty: 'beauty campaign, skincare glow, soft makeup, dewy skin, beauty brand advertisement',
  streetwear: 'urban street style, hypebeast fashion, graffiti walls, concrete jungle, city aesthetic',
  editorial: 'editorial photography, avant-garde, conceptual art, artistic composition, magazine editorial',
};

export const buildSDXLPrompt = async (input: PromptInput): Promise<GeneratedPrompts> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const nicheContext = nicheStyles[input.niche] || input.niche;

  const systemPrompt = `You are an expert Stable Diffusion XL prompt engineer specializing in AI model photography.
Your task: Convert user's natural language scene description into an optimised SDXL prompt.

Rules:
1. Return ONLY a JSON object with exactly two keys: "positivePrompt" and "negativePrompt"
2. positivePrompt: comma-separated descriptors, ultra detailed, photography focused
3. negativePrompt: things to avoid (bad anatomy, deformities, etc.)
4. Always include: photorealistic, 8k, professional photography, consistent face, identity preserved
5. Never include any explanation text, only the JSON object

User Input:
- Niche: ${input.niche} (${nicheContext})
- Outfit: ${input.outfit || 'stylish outfit appropriate for the niche'}
- Location: ${input.location || 'studio setting'}
- Mood: ${input.mood || 'confident and empowered'}
- Lighting: ${input.lighting || 'professional studio lighting'}
- Camera Angle: ${input.cameraAngle || 'full body shot'}

Return JSON only:`;

  const result = await model.generateContent(systemPrompt);
  const responseText = result.response.text().trim();

  try {
    // Strip markdown code blocks if present
    const cleaned = responseText.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned) as GeneratedPrompts;

    if (!parsed.positivePrompt || !parsed.negativePrompt) {
      throw new Error('Invalid prompt structure from Gemini');
    }

    return parsed;
  } catch {
    // Fallback: build a basic prompt if Gemini returns unexpected format
    console.warn('Gemini response parsing failed, using fallback prompt');
    return {
      positivePrompt: `photorealistic, professional photography, 8k uhd, ${nicheContext}, ${input.outfit}, ${input.location}, ${input.mood} mood, ${input.lighting}, ${input.cameraAngle}, consistent face, identity preserved, high detail`,
      negativePrompt: 'bad anatomy, deformed face, extra limbs, blurry, low quality, watermark, text, logo, distorted features, inconsistent identity',
    };
  }
};
