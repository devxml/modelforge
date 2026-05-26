// backend/src/services/cloudinary.service.ts
import { cloudinary } from '../config/cloudinary';
import { UploadApiResponse } from 'cloudinary';

interface UploadResult {
  secureUrl: string;
  publicId: string;
}

// Upload a buffer directly to Cloudinary via stream
export const uploadBufferToCloudinary = (
  buffer: Buffer,
  folder: string,
  publicId?: string
): Promise<UploadResult> => {
  return new Promise((resolve, reject) => {
    const uploadOptions: Record<string, unknown> = {
      folder,
      resource_type: 'image',
      transformation: [
        { quality: 'auto:best' },
        { fetch_format: 'auto' },
      ],
    };

    if (publicId) uploadOptions.public_id = publicId;

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result: UploadApiResponse | undefined) => {
        if (error) {
          reject(new Error(`Cloudinary upload failed: ${error.message}`));
          return;
        }
        if (!result) {
          reject(new Error('Cloudinary upload returned no result'));
          return;
        }
        resolve({
          secureUrl: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    uploadStream.end(buffer);
  });
};

// Delete an asset from Cloudinary
export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  await cloudinary.uploader.destroy(publicId);
};
