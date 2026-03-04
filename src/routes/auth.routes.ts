import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authLimiter } from '../middlewares/rateLimit.middleware';
import { protect } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import * as authValidation from '../validations/auth.validation';

const router = Router();

router.post('/register', validate(authValidation.register), authController.register);
router.post('/verify-email', validate(authValidation.verifyEmail), authController.verifyEmail);
router.post('/login', authLimiter, validate(authValidation.login), authController.login);
router.post(
  '/forgot-password',
  validate(authValidation.forgotPassword),
  authController.forgotPassword,
);
router.post(
  '/reset-password',
  validate(authValidation.resetPassword),
  authController.resetPassword,
);
router.patch(
  '/change-password',
  protect,
  validate(authValidation.changePassword),
  authController.changePassword,
);
router.get('/me', protect, authController.getMe);

export default router;
