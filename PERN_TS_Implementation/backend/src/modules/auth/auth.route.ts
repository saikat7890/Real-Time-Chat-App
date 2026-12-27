import { Router } from 'express';
import { optionalAuth } from '../../middleware/authenticate';
import { validateBody } from '../../middleware/validate';
import * as authController from './auth.controller';
import { loginSchema, registerSchema } from './auth.schemas';
import { avatarUpload } from '../../middleware/upload';

const router = Router();

router.post('/register', avatarUpload, validateBody(registerSchema), authController.register);
router.post('/login', validateBody(loginSchema), authController.login);
router.post('/logout', authController.logout); // works even if the access token already expired
router.get('/me', optionalAuth, authController.me);

export { router as authRouter};