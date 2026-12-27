import type { RequestHandler } from 'express';
import type { z } from 'zod';
import { AppError } from '../lib/AppError.js';

// TypeScript concept: S extends z.ZodType is a constrained generic: it accepts any Zod schema, 
// and the code works for all of them. We validate the body only.
export function validateBody<S extends z.ZodType>(schema: S): RequestHandler {
    return (req, _res, next) => {
        const result = schema.safeParse(req.body);

        if(!result.success) {
            next(
                AppError.validation(
                    result.error.issues.map((issue) => ({
                        // Passing as FieldError interface config written in AppError.ts file
                        path: issue.path.map(String).join('.'),
                        message: issue.message,
                    })),
                ),
            );
            return;
        }

        // Replace the raw body with the parsed one: trimmed, lowercased, unknown keys stripped.
        req.body = result.data;
        next();
    }
}