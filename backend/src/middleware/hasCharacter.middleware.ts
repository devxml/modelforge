// backend/src/middleware/hasCharacter.middleware.ts
import { Request, Response, NextFunction } from 'express';

export const hasCharacterMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user?.hasCharacter) {
    res.status(403).json({
      success: false,
      message: 'Please complete Step 1: Upload your model sheet first',
      redirect: '/model-sheet',
    });
    return;
  }
  next();
};
