import type { Request } from 'express';
import type { TypedHandler } from '../../types/http';
import { clearAuthCookies, REFRESH_COOKIE, setAuthCookies } from './auth.cookies';
import type { LoginInput, RegisterInput } from './auth.schemas';
import * as authService from './auth.service';
import type { PublicUser, SessionMeta } from './auth.service';
import { detectImageKind } from '../../lib/image';
import { AppError } from '../../config/AppError';

// interfaces
export interface AuthResponse {
  user: PublicUser;
}
export interface MeResponse {
  user: PublicUser | null;
}

const getMeta = (req: Request): SessionMeta => ({
    userAgent: req.get('user-agent') ?? null,
    ipAddress: req.ip ?? null,
})

// TypedHandler<RegisterInput, AuthResponse> makes req.body a RegisterInput 
// and makes res.json(...) reject anything that isn't an AuthResponse

export const register: TypedHandler<RegisterInput, AuthResponse> = async (req, res) => {
    // req.file is added to Express's Request type by @types/multer
    const file = req.file;

    if(file && detectImageKind(file.buffer) === null) {
        throw AppError.validation([{ path: 'avatar', message: 'Avatar must be a JPEG, PNG or WebP image' }])
    }

    const session = await authService.register(req.body, getMeta(req), file?.buffer);
    setAuthCookies(res, session);
    res.status(201).json({ user: session.user });
};

export const login: TypedHandler<LoginInput, AuthResponse> = async (req, res) => {
    const session = await authService.login(req.body, getMeta(req));
    setAuthCookies(res, session);
    res.json({ user: session.user });
}

export const logout: TypedHandler = async (req, res) => {
    const token: unknown = req.cookies?.[REFRESH_COOKIE];
    await authService.logout(typeof token === 'string' ? token : undefined);
    clearAuthCookies(res);
    res.status(204).end();
}

export const me: TypedHandler<unknown, MeResponse> = async (req, res) => {
    res.set('Cache-Control', 'no-store');

    // configured req.auth in express.d.ts file
    if(!req.auth) {
        res.json({ user: null});
        return;
    }

    const user = await authService.getPublicUser(req.auth.userId);
    if(!user) {
        // Valid token, but the account was deleted. The old `protect` let this through.
        clearAuthCookies(res);
        res.json({ user: null });
        return;
    }
    res.json({ user });
}