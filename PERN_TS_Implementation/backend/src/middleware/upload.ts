import multer from 'multer';
import { AppError } from '../config/AppError';

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;  // 2 MB

/**
 * Parses multipart/form-data. Text fields land in req.body (as strings),
 * the file lands in req.file as a Buffer. Optional: no file is fine.
 */
export const avatarUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_AVATAR_BYTES, files: 1},
    fileFilter: (_req, file, cb) => {
        // Reject Image. The real check is the magic-byte test in the controller.
        if(!file.mimetype.startsWith('image/')) {
            cb(AppError.validation([{ path: 'avatar', message: 'Avatar must be an image'}]))
            return;
        }

        // Accept Image
        cb(null, true);
    }
}).single('avatar'); // the form field name; must match what your frontend appends