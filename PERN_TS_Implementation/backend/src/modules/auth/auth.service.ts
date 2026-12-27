import argon2 from 'argon2';
import { Prisma } from '@prisma/client'
import { env } from '../../config/env';
import { AppError } from '../../lib/AppError';
import { prisma } from '../../config/prisma';
import { generateOpaqueToken, hashToken, signAccessToken } from '../../lib/token';
import type { RegisterInput, LoginInput } from './auth.schemas';
import { uploadAvaarImage } from '../../lib/storage';
import { logger } from '../../config/logger';

// The ONLY fields that may ever leave the server. passwordHash is not on this list.
// Prisma.UserSelect - Prisma's type describing selectable User fields
// Controls what Prisma fetches from the database.
const publicUserSelect = {
    id: true,
    email: true,
    name: true,
    avatarUrl: true,
} satisfies Prisma.UserSelect;

// Generate TypeScript type - Prisma.UserGetPayload
// Automatically derives the result type from the selected fields.
export type PublicUser = Prisma.UserGetPayload<{ select: typeof publicUserSelect }>;

// satisfies + Prisma.UserGetPayload: satisfies checks the object against Prisma.UserSelect (so typos fail) without widening it. 
// UserGetPayload<{select: typeof publicUserSelect}> then derives the exact return type, which has four fields and no passwordHash. 
// This is the structural fix for your old searchUsers leak. Leaking a field would require a compile error you'd have to ignore.

export interface SessionMeta {
    userAgent: string | null;
    ipAddress: string | null;
}

export interface Session {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
  refreshExpiresAt: Date;
}

// Computed once at startup. Used to burn the same CPU time when the email doesn't exist.
const dummyHash = argon2.hash('not-a-real-password');

async function createSession(user: PublicUser, meta: SessionMeta): Promise<Session> {
    const refreshToken = generateOpaqueToken();
    const refreshExpiresAt = new Date(Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 24 * 60* 1000);

    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            tokenHash: hashToken(refreshToken), // store the hash, send the raw value
            expiresAt: refreshExpiresAt,
            userAgent: meta.userAgent,
            ipAddress: meta.ipAddress,
        },
    });

    return { user, accessToken: signAccessToken(user.id), refreshToken, refreshExpiresAt};
}

export async function register(
        input: RegisterInput, 
        meta: SessionMeta,
        avatar?: Buffer,
    ): Promise<Session> {
    const passwordHash = await argon2.hash(input.password);

    let user: PublicUser;
    try {
        user = await prisma.user.create({
            data: {
                name: input.name,
                email: input.email,
                password: passwordHash,
            },
            select: publicUserSelect,
        });
    } catch (err) {
        // P2002 = unique constraint violation. Letting the DB decide is race-safe;
        // a "findUnique then create" check is not.
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
            throw AppError.conflict('An account with this email already exists');
        }
        throw err;
    }

    // Upload AFTER the user exists, so a duplicate email never leaves an orphaned image.
    // A failed upload must not fail the signup: the user can add an avatar later.
    if(avatar) {
        try {
            const avatarUrl = await uploadAvaarImage(avatar, user.id);
            user = await prisma.user.update({
                where: { id: user.id },
                data: { avatarUrl },
                select: publicUserSelect,
            });
        } catch (err) {
            logger.warn({ err, userId: user.id}, 'Avatar upload failed; continuing without avatar')
        }
    }
    return createSession(user, meta);
}

export async function login(input: LoginInput, meta: SessionMeta): Promise<Session> {
  const found = await prisma.user.findUnique({
    where: { email: input.email },
    select: { ...publicUserSelect, password: true },
  });

    // Always run one verify, even for unknown emails, so response time doesn't reveal
    // which emails are registered. - argon2.verify(storedHash, enteredPassword);
    const valid = await argon2.verify(found?.password ?? (await dummyHash), input.password);

    if(!found || !found.password || !valid) {
        throw AppError.unauthorized('Invalid email or password');
    }

    // Remove the stored password hash before creating the session.
    const { password: _passwordHash, ...user } = found;
    return createSession(user, meta);
}

export async function logout(refreshToken: string | undefined): Promise<void> {
  if (!refreshToken) return;
  await prisma.refreshToken.updateMany({
    where: { tokenHash: hashToken(refreshToken), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export async function getPublicUser(userId: string): Promise<PublicUser | null> {
  return prisma.user.findUnique({ where: { id: userId }, select: publicUserSelect });
}