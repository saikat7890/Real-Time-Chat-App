import type { CookieOptions, Response } from "express";
import { env } from '../../config/env';

export const ACCESS_COOKIE = 'access_token';  //short lived
export const REFRESH_COOKIE = 'refresh_token';  // refresh lived
export const REFRESH_COOKIE_PATH = '/api/auth';

const baseOptions: CookieOptions = {
  httpOnly: true,                          // JavaScript can't read it, so XSS can't steal it
  secure: env.NODE_ENV === 'production',   // HTTPS only in production
  sameSite: 'lax',                         // not sent on cross-site POSTs (CSRF defence)
};

// This interface defines the data that setAuthCookies() expects.
interface CookieTokens {
    accessToken: string;
    refreshToken: string;
    refreshExpiresAt: Date;
}

export function setAuthCookies(res: Response, tokens: CookieTokens): void {
    res.cookie(ACCESS_COOKIE, tokens.accessToken, {
        ...baseOptions,
        path: '/',
        maxAge: env.ACCESS_TOKEN_TTL_SECONDS * 1000,
    })
    // The refresh cookie is only ever sent to /api/auth/*, which shrinks its exposure.
    res.cookie(REFRESH_COOKIE, tokens.refreshToken, {
        ...baseOptions,
        path: REFRESH_COOKIE_PATH,
        expires: tokens.refreshExpiresAt,
    });
}

export function clearAuthCookies(res: Response): void {
    res.clearCookie(ACCESS_COOKIE, {...baseOptions, path: '/'});
    res.clearCookie(REFRESH_COOKIE, {...baseOptions, path: REFRESH_COOKIE_PATH});
}