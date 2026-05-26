// backend/src/services/sdxl.service.ts
import axios from 'axios';

interface GenerationParams {
  positivePrompt: string;
  negativePrompt: string;
  referenceUrls: {
    frontUrl: string;
    backUrl: string;
    leftUrl: string;
    rightUrl: string;
  };
}

const generateSingleImage = async (
  positivePrompt: string,
  negativePrompt: string,
  seed: number
): Promise<Buffer> => {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    throw new Error('CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN not configured');
  }

  const response = await axios.post(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0`,
    {
      prompt: positivePrompt,
      negative_prompt: negativePrompt,
      num_steps: 20,
      seed,
      width: 768,
      height: 1024,
    },
    {
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      responseType: 'arraybuffer',
      timeout: 120000,
    }
  );

  return Buffer.from(response.data as ArrayBuffer);
};

export const generateImages = async (params: GenerationParams): Promise<Buffer[]> => {
  const { positivePrompt, negativePrompt } = params;

  const enhancedPrompt = `${positivePrompt}, maintaining exact facial features, same hairstyle, same body proportions as reference`;

  const seeds = [
    Math.floor(Math.random() * 1000000),
    Math.floor(Math.random() * 1000000),
    Math.floor(Math.random() * 1000000),
    Math.floor(Math.random() * 1000000),
  ];

  console.log('🎨 Generating 4 images in parallel via Cloudflare Workers AI...');
  console.log(`✨ Prompt: ${enhancedPrompt.substring(0, 100)}...`);

  const imageBuffers = await Promise.all(
    seeds.map((seed) => generateSingleImage(enhancedPrompt, negativePrompt, seed))
  );

  console.log('✅ All 4 images generated successfully');
  return imageBuffers;
};