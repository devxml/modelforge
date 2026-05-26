// backend/src/models/Character.model.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface ICharacter extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  frontUrl: string;
  backUrl: string;
  leftUrl: string;
  rightUrl: string;
  frontPublicId: string;
  backPublicId: string;
  leftPublicId: string;
  rightPublicId: string;
  createdAt: Date;
  updatedAt: Date;
}

const CharacterSchema = new Schema<ICharacter>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true, // One character per user
    },
    // Cloudinary secure URLs
    frontUrl: { type: String, required: true },
    backUrl: { type: String, required: true },
    leftUrl: { type: String, required: true },
    rightUrl: { type: String, required: true },
    // Cloudinary public IDs for deletion/update
    frontPublicId: { type: String, required: true },
    backPublicId: { type: String, required: true },
    leftPublicId: { type: String, required: true },
    rightPublicId: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICharacter>('Character', CharacterSchema);
