import type { ErrorRequestHandler } from "express";
import { AppError, type FieldError } from '../lib/AppError';

/** The JSON shape of EVERY error response. The frontend can type against this. */
export interface ErrorResponseBody {
    error: {
        code: string;
        message: string;
        details?: FieldError[];
    }
}

export const errorHandler: ErrorRequestHandler = (err: unknown, req, res, next) => {
    if(res.headersSent) {
        next(err);
        return;
    }

    if (err instanceof AppError) {
        const body: ErrorResponseBody = {
            error: { 
                code: err.code,
                message: err.message,
                details: err.details
            },
        };
        res.status(err.statusCode).json(body);
        return;
    }

    if (err instanceof SyntaxError && 'body' in err) {
        const body: ErrorResponseBody = {
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Malformed JSON body'
            },
        };
        res.status(400).json(body);
        return;
    }

    req.log.error({ err }, 'Unhandled request error');
    const body: ErrorResponseBody = {
        error: {
            code: 'INTERNAL_ERROR',
            message: 'Internal server error',
        },
    };
    res.status(500).json(body);
    return;
}