// backend/src/controllers/character.controller.ts
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import Character from '../models/Character.model';
import User from '../models/User.model';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../services/cloudinary.service';
import { SignOptions } from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../utils/env';

// POST /api/character/upload
export const uploadCharacter = async (req: Request, res: Response): Promise<void> => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const userId = req.user?.userId;

    // Validate all 4 views are present
    const requiredViews = ['frontView', 'backView', 'leftView', 'rightView'];
    for (const view of requiredViews) {
      if (!files[view] || files[view].length === 0) {
        res.status(400).json({
          success: false,
          message: `Missing ${view}. All 4 reference views are required.`,
        });
        return;
      }
    }

    const folder = `modelforge/characters/${userId}`;

    // If user already has a character, delete old images from Cloudinary
    const existingCharacter = await Character.findOne({ userId });
    if (existingCharacter) {
      console.log('🗑️  Deleting old character images...');
      await Promise.all([
        deleteFromCloudinary(existingCharacter.frontPublicId),
        deleteFromCloudinary(existingCharacter.backPublicId),
        deleteFromCloudinary(existingCharacter.leftPublicId),
        deleteFromCloudinary(existingCharacter.rightPublicId),
      ]);
      await Character.deleteOne({ userId });
    }

    console.log('📤 Uploading 4 reference views to Cloudinary in parallel...');

    // Upload all 4 views in parallel — Promise.all for speed
    const [frontResult, backResult, leftResult, rightResult] = await Promise.all([
      uploadBufferToCloudinary(files.frontView[0].buffer, folder, `${userId}_front`),
      uploadBufferToCloudinary(files.backView[0].buffer, folder, `${userId}_back`),
      uploadBufferToCloudinary(files.leftView[0].buffer, folder, `${userId}_left`),
      uploadBufferToCloudinary(files.rightView[0].buffer, folder, `${userId}_right`),
    ]);

    console.log('✅ All 4 images uploaded to Cloudinary');

    // Save character to MongoDB
    const character = await Character.create({
      userId,
      frontUrl: frontResult.secureUrl,
      backUrl: backResult.secureUrl,
      leftUrl: leftResult.secureUrl,
      rightUrl: rightResult.secureUrl,
      frontPublicId: frontResult.publicId,
      backPublicId: backResult.publicId,
      leftPublicId: leftResult.publicId,
      rightPublicId: rightResult.publicId,
    });

    // Update user's hasCharacter flag and characterId
    await User.findByIdAndUpdate(userId, {
      hasCharacter: true,
      characterId: character._id,
    });

    // Re-sign JWT with updated hasCharacter = true
    
   const options: SignOptions = { expiresIn: JWT_EXPIRES_IN };
   const newToken = jwt.sign({ userId, hasCharacter: true }, JWT_SECRET, options);

    const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('token', newToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: 'Model sheet saved successfully! You can now generate scenes.',
      character: {
        id: character._id,
        frontUrl: character.frontUrl,
        backUrl: character.backUrl,
        leftUrl: character.leftUrl,
        rightUrl: character.rightUrl,
      },
    });
  } catch (error) {
    console.error('Character upload error:', error);
    res.status(500).json({ success: false, message: 'Failed to save model sheet' });
  }
};

// GET /api/character/me
export const getMyCharacter = async (req: Request, res: Response): Promise<void> => {
  try {
    const character = await Character.findOne({ userId: req.user?.userId });

    if (!character) {
      res.status(404).json({
        success: false,
        message: 'No model sheet found. Please complete Step 1.',
        hasCharacter: false,
      });
      return;
    }

    res.status(200).json({
      success: true,
      hasCharacter: true,
      character: {
        id: character._id,
        frontUrl: character.frontUrl,
        backUrl: character.backUrl,
        leftUrl: character.leftUrl,
        rightUrl: character.rightUrl,
        createdAt: character.createdAt,
      },
    });
  } catch (error) {
    console.error('Get character error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
