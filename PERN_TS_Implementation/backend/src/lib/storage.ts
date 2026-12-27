import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env';

cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
});

/**
 * Uploads an avatar and returns its public HTTPS URL.
 * Cloudinary's SDK is callback-based, so we wrap it in a Promise.
 */
export function uploadAvaarImage(buffer: Buffer, userId: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: 'avatars',
                public_id: userId,   // one avatar per user; re-uploading overwrites it
                overwrite: true,
                transformation: [{ width: 256, height: 256, crop: 'fill', gravity: 'face' }],
            },
            (error, result) => {
                if (error || !result) {
                    reject(error ?? new Error('Empty response from Cloudinary'));
                    return;
                }
                resolve(result.secure_url);
            },
        );
        stream.end(buffer);
    })
}