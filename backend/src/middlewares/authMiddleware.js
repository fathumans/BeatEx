import jwt from 'jsonwebtoken';
import { UserModel } from '../models/userModel.js';

export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let token = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Требуется авторизация (отсутствует токен).'
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('[AuthMiddleware] JWT_SECRET is not configured.');
      return res.status(500).json({
        success: false,
        message: 'Сервис авторизации временно недоступен.'
      });
    }
    let decoded;

    try {
      decoded = jwt.verify(token, secret);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          code: 'TOKEN_EXPIRED',
          message: 'Срок действия сессии истек. Пожалуйста, выполните вход повторно.'
        });
      }
      return res.status(401).json({
        success: false,
        code: 'TOKEN_INVALID',
        message: 'Недействительный токен авторизации.'
      });
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Пользователь не найден или был удален.'
      });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    console.error('[AuthMiddleware] Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Внутренняя ошибка сервера при проверке авторизации.'
    });
  }
};

/**
 * Role-based authorization guard
 * @param {string[]} roles Allowed roles, e.g. ['admin', 'artist']
 */
export const requireRole = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Пользователь не авторизован.'
      });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Недостаточно прав для выполнения этого действия.'
      });
    }

    next();
  };
};
