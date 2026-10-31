import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  register,
  login,
  getCurrentUser,
  logout,
  forgotPassword,
  resetPassword,
  changePassword
} from '../controllers/authController.js';
import {
  validateRegister,
  validateLogin,
  validatePasswordResetRequest,
  validatePasswordResetConfirm
} from '../middlewares/validationMiddleware.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = Router();

// Rate limiter for authentication attempts (15 minutes, max 30 attempts per IP)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: {
    success: false,
    message: 'Слишком много попыток входа с этого IP-адреса. Пожалуйста, повторите позже (через 15 минут).'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Authentication endpoints
router.post('/register', authLimiter, validateRegister, register);
router.post('/login', authLimiter, validateLogin, login);
router.get('/me', authenticateToken, getCurrentUser);
router.post('/logout', logout);

// Password recovery endpoints
router.post('/forgot-password', authLimiter, validatePasswordResetRequest, forgotPassword);
router.post('/reset-password', authLimiter, validatePasswordResetConfirm, resetPassword);
router.post('/change-password', authenticateToken, changePassword);

export default router;
