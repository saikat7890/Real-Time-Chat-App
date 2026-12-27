import type { RequestHandler } from 'express';
import { AppError } from '../lib/AppError';

export const notFound: RequestHandler = (req, _res, next) => {
  next(AppError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};