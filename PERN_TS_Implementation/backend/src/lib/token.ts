import { createHash, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

/** Short-lived access JWT. `sub` (subject) carries the user id. */
export function signAccessToken(userId: string) {
    return jwt.sign({}, env.JWT_ACCESS_SECRET, {
        subject: userId,
        expiresIn: env.ACCESS_TOKEN_TTL_SECONDS,
        algorithm: 'HS256',
    });
}

/** Returns the user id, or null if the token is invalid or expired. */
export function verifyAccessToken(token: string): string | null {
    try {
        const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {algorithms: ['HS256']});
        if(typeof payload == 'string' || !payload.sub) return null;
        return payload.sub;
    } catch {
        return null;
    }
}

/** Random, unguessable token for refresh/reset flows. Goes to the client. */
export function generateOpaqueToken(): string {
    return randomBytes(32).toString('base64url');
}

/** What we store in the DB. SHA-256 is enough because the input is already high-entropy. */
export function hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
}