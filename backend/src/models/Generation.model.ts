// backend/src/models/Generation.model.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IGeneration extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  characterId: mongoose.Types.ObjectId;
  niche: string;
  characteristics: {
    outfit: string;
    location: string;
    mood: string;
    lighting: string;
    cameraAngle: string;
  };
  sdxlPrompt: string;
  negativePrompt: string;
  outputUrls: string[];
  outputPublicIds: string[];
  createdAt: Date;
}

const GenerationSchema = new Schema<IGeneration>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    characterId: {
      type: Schema.Types.ObjectId,
      ref: 'Character',
      required: true,
    },
    niche: {
      type: String,
      required: true,
      enum: ['fashion', 'fitness', 'beauty', 'streetwear', 'editorial'],
    },
    characteristics: {
      outfit: { type: String, default: '' },
      location: { type: String, default: '' },
      mood: { type: String, default: '' },
      lighting: { type: String, default: '' },
      cameraAngle: { type: String, default: '' },
    },
    sdxlPrompt: { type: String, required: true },
    negativePrompt: { type: String, default: '' },
    outputUrls: [{ type: String }],
    outputPublicIds: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IGeneration>('Generation', GenerationSchema);
