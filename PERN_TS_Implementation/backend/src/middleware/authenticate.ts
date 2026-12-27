import type { Request, RequestHandler } from'express';
import { AppError } from '../config/AppError';
import { verifyAccessToken } from '../lib/token';
import { ACCESS_COOKIE } from '../modules/auth/auth.cookies';


function readUserId(req: Request): string | null {
    const token: unknown = req.cookies?.[ACCESS_COOKIE];
    return typeof token === 'string' ? verifyAccessToken(token): null;
}

// Protects a Router. 401 if there is no valid access token
export const authenticate: RequestHandler = (req, _res, next) => {
    const userId = readUserId(req);

    if(!userId) {
        next(AppError.unauthorized('Invalid or expired session'));
        return;
    }
    req.auth= { userId };
    next();
};

/** Attaches req.auth if a valid token exists, but never rejects. */
export const optionalAuth: RequestHandler = (req, _res, next) => {
    const userId = readUserId(req);
    if (userId) req.auth = { userId };
    next();
}

