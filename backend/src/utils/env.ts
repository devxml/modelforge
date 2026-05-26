// backend/src/utils/env.ts
import { SignOptions } from 'jsonwebtoken';

export const JWT_SECRET: string = process.env.JWT_SECRET!;
export const JWT_EXPIRES_IN: SignOptions['expiresIn'] = (process.env.JWT_EXPIRES_IN || '7d') as SignOptions['expiresIn'];