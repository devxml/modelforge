// frontend/types/index.d.ts

export interface User {
  id: string;
  email: string;
  hasCharacter: boolean;
  characterId?: string;
}

export interface Character {
  id: string;
  frontUrl: string;
  backUrl: string;
  leftUrl: string;
  rightUrl: string;
  createdAt: string;
}

export interface Generation {
  id: string;
  _id?: string;
  niche: string;
  sdxlPrompt: string;
  outputUrls: string[];
  createdAt: string;
  characteristics?: Partial<GeneratePayload>;
}

export interface GeneratePayload {
  niche: string;
  outfit: string;
  location: string;
  mood: string;
  lighting: string;
  cameraAngle: string;
}

export type Niche = 'fashion' | 'fitness' | 'beauty' | 'streetwear' | 'editorial';

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}
