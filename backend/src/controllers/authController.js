import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/userModel.js';

const generateToken = (user) => {
  const payload = {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role
  };
  const secret = process.env.JWT_SECRET || 'super_secret_beatex_jwt_key_change_in_production_123456';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  return jwt.sign(payload, secret, { expiresIn });
};

export const register = async (req, res, next) => {
  try {
    const { username, email, password, displayName, role } = req.body;

    // Check if user already exists
    const existingEmail = await UserModel.findByEmail(email);
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'Пользователь с таким email уже зарегистрирован.'
      });
    }

    const existingUsername = await UserModel.findByUsername(username);
    if (existingUsername) {
      return res.status(409).json({
        success: false,
        message: 'Пользователь с таким именем уже существует. Выберите другое.'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user
    const assignedRole = role === 'artist' ? 'artist' : 'user';
    const userId = await UserModel.create({
      username,
      email,
      passwordHash,
      displayName: displayName || username,
      role: assignedRole
    });

    const newUser = await UserModel.findById(userId);
    const token = generateToken(newUser);

    return res.status(201).json({
      success: true,
      message: 'Регистрация прошла успешно!',
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        displayName: newUser.display_name,
        role: newUser.role,
        balance: newUser.balance,
        avatarUrl: newUser.avatar_url
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;

    // Find user by either email or username
    const user = await UserModel.findByEmailOrUsername(identifier);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Неверный логин (email) или пароль.'
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Неверный логин (email) или пароль.'
      });
    }

    // Generate JWT
    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: 'Успешная авторизация!',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        displayName: user.display_name,
        role: user.role,
        balance: user.balance,
        avatarUrl: user.avatar_url,
        bio: user.bio
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (req, res, next) => {
  try {
    // req.user was attached by authMiddleware
    return res.status(200).json({
      success: true,
      user: {
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        displayName: req.user.display_name,
        role: req.user.role,
        balance: req.user.balance,
        avatarUrl: req.user.avatar_url,
        bannerUrl: req.user.banner_url,
        bio: req.user.bio,
        createdAt: req.user.created_at
      }
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Вы успешно вышли из системы.'
  });
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await UserModel.findByEmail(email);

    // Security practice: don't reveal if user doesn't exist
    if (!user) {
      return res.status(200).json({
        success: true,
        message: 'Если указанный адрес зарегистрирован, ссылка для сброса отправлена.'
      });
    }

    // Generate reset token valid for 1 hour
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await UserModel.setResetToken(email, resetToken, expiresAt);

    return res.status(200).json({
      success: true,
      message: 'Инструкции по восстановлению пароля сгенерированы.',
      // For development/testing ease:
      debugResetToken: resetToken,
      resetLink: `/password-reset?token=${resetToken}`
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    const user = await UserModel.findByResetToken(token);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Ссылка для сброса пароля недействительна или срок её действия истек.'
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await UserModel.updatePassword(user.id, passwordHash);

    return res.status(200).json({
      success: true,
      message: 'Пароль успешно изменен! Теперь вы можете войти с новым паролем.'
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await UserModel.findByEmailOrUsername(req.user.username);

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Неверный текущий пароль.'
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await UserModel.updatePassword(req.user.id, passwordHash);

    return res.status(200).json({
      success: true,
      message: 'Пароль успешно обновлен.'
    });
  } catch (error) {
    next(error);
  }
};
