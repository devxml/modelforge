// backend/src/routes/generate.routes.ts
import { Router } from 'express';
import { generateScene, getGenerationConfig, getGenerationHistory } from '../controllers/generate.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { hasCharacterMiddleware } from '../middleware/hasCharacter.middleware';

const router = Router();

// Both auth AND hasCharacter required for generation
router.use(authMiddleware);
router.use(hasCharacterMiddleware);

router.get('/config', getGenerationConfig);
router.post('/', generateScene);
router.get('/history', getGenerationHistory);

export default router;
