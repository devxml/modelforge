// backend/src/routes/character.routes.ts
import { Router } from 'express';
import { uploadCharacter, getMyCharacter } from '../controllers/character.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { uploadCharacterViews } from '../middleware/upload.middleware';

const router = Router();

// All character routes require authentication
router.use(authMiddleware);

router.post('/upload', uploadCharacterViews, uploadCharacter);
router.get('/me', getMyCharacter);

export default router;
