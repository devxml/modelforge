// backend/src/controllers/generate.controller.ts
import { Request, Response } from 'express';
import Character from '../models/Character.model';
import Generation from '../models/Generation.model';
import { buildSDXLPrompt } from '../services/gemini.service';
import { generateImages } from '../services/sdxl.service';
import { uploadBufferToCloudinary } from '../services/cloudinary.service';

export const getGenerationConfig = async (_req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    success: true,
    fields: [
      {
        key: 'outfit',
        label: 'Outfit',
        placeholder: 'Black silk slip dress with gold accessories',
      },
      {
        key: 'location',
        label: 'Location',
        placeholder: 'Rooftop in Tokyo at sunset',
      },
      {
        key: 'mood',
        label: 'Mood',
        placeholder: 'Confident, cinematic, calm',
      },
      {
        key: 'lighting',
        label: 'Lighting',
        placeholder: 'Golden hour, softbox, neon rim light',
      },
      {
        key: 'cameraAngle',
        label: 'Camera Angle',
        placeholder: 'Full body portrait, low angle, 85mm lens',
      },
    ],
    styles: ['fashion', 'fitness', 'beauty', 'streetwear', 'editorial'],
    settings: {
      outputs: 4,
      identityLock: true,
      estimatedSeconds: '30-60',
    },
  });
};

// POST /api/generate
export const generateScene = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { niche, outfit, location, mood, lighting, cameraAngle } = req.body;

    if (!niche) {
      res.status(400).json({ success: false, message: 'Niche is required' });
      return;
    }

    // Step 1: Fetch saved character reference views
    const character = await Character.findOne({ userId });
    if (!character) {
      res.status(404).json({
        success: false,
        message: 'No model sheet found. Please complete Step 1 first.',
      });
      return;
    }

    console.log(`\n🚀 Starting generation for user ${userId}`);
    console.log(`🎯 Niche: ${niche}`);

    // Step 2: Pass user inputs to Gemini Flash → get optimised SDXL prompt
    console.log('🤖 Calling Gemini Flash for prompt engineering...');
    const { positivePrompt, negativePrompt } = await buildSDXLPrompt({
      niche,
      outfit: outfit || '',
      location: location || '',
      mood: mood || '',
      lighting: lighting || '',
      cameraAngle: cameraAngle || '',
    });

    console.log(`✨ Positive Prompt: ${positivePrompt.substring(0, 120)}...`);

    // Step 3: Generate 4 images using SDXL with reference views injected
    console.log('🎨 Calling SDXL with 4 reference views...');
    const imageBuffers = await generateImages({
      positivePrompt,
      negativePrompt,
      referenceUrls: {
        frontUrl: character.frontUrl,
        backUrl: character.backUrl,
        leftUrl: character.leftUrl,
        rightUrl: character.rightUrl,
      },
    });

    // Step 4: Upload generated images to Cloudinary in parallel
    console.log('☁️  Uploading generated images to Cloudinary...');
    const uploadFolder = `modelforge/generations/${userId}`;
    const timestamp = Date.now();

    const uploadResults = await Promise.all(
      imageBuffers.map((buffer, index) =>
        uploadBufferToCloudinary(buffer, uploadFolder, `${userId}_gen_${timestamp}_${index}`)
      )
    );

    const outputUrls = uploadResults.map((r) => r.secureUrl);
    const outputPublicIds = uploadResults.map((r) => r.publicId);

    // Step 5: Save generation record to MongoDB
    const generation = await Generation.create({
      userId,
      characterId: character._id,
      niche,
      characteristics: { outfit, location, mood, lighting, cameraAngle },
      sdxlPrompt: positivePrompt,
      negativePrompt,
      outputUrls,
      outputPublicIds,
    });

    console.log(`✅ Generation complete! ${outputUrls.length} images created.\n`);

    res.status(200).json({
      success: true,
      message: 'Scene generated successfully',
      generation: {
        id: generation._id,
        niche: generation.niche,
        sdxlPrompt: generation.sdxlPrompt,
        outputUrls: generation.outputUrls,
        createdAt: generation.createdAt,
      },
    });
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({
      success: false,
      message: 'Image generation failed. Please try again.',
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

// GET /api/generate/history
export const getGenerationHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const generations = await Generation.find({ userId: req.user?.userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-outputPublicIds -negativePrompt');

    res.status(200).json({ success: true, generations });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch history' });
  }
};
