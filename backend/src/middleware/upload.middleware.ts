// backend/src/middleware/upload.middleware.ts
import multer from 'multer';
import { Request } from 'express';

// Store in memory — we stream directly to Cloudinary
const storage = multer.memoryStorage();

const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
): void => {
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'));
  }
};

export const uploadCharacterViews = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB per file
    files: 4,
  },
}).fields([
  { name: 'frontView', maxCount: 1 },
  { name: 'backView', maxCount: 1 },
  { name: 'leftView', maxCount: 1 },
  { name: 'rightView', maxCount: 1 },
]);
