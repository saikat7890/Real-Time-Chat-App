import type { RequestHandler } from 'express';

/**
 * A request handler with a typed body and a typed JSON response.
 * Usage: TypedHandler<RegisterInput, AuthResponse>
 */
export type TypedHandler<Body = unknown, Res = unknown> = RequestHandler<
  Record<string, string>, // route params
  Res,                    // res.json() payload
  Body                    // req.body
>;