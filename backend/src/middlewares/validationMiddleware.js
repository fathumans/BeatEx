// Helper validation functions
const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

const isValidUsername = (username) => {
  // Allow letters, numbers, underscores, min 3, max 30
  const re = /^[a-zA-Z0-9_]{3,30}$/;
  return re.test(username);
};

export const validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;
  const errors = [];

  if (!username || typeof username !== 'string' || !isValidUsername(username.trim())) {
    errors.push('Имя пользователя должно содержать от 3 до 30 символов (латинские буквы, цифры и знак подчеркивания).');
  }

  if (!email || typeof email !== 'string' || !isValidEmail(email.trim())) {
    errors.push('Укажите корректный адрес электронной почты.');
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    errors.push('Пароль должен содержать не менее 6 символов.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { identifier, email, username, password } = req.body;
  const loginField = identifier || email || username;

  if (!loginField || typeof loginField !== 'string' || loginField.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Укажите email или имя пользователя для входа.'
    });
  }

  if (!password || typeof password !== 'string' || password.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Введите пароль.'
    });
  }

  // Normalize request body so controller can rely on identifier
  req.body.identifier = loginField.trim();
  next();
};

export const validatePasswordResetRequest = (req, res, next) => {
  const { email } = req.body;
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Укажите корректный email для сброса пароля.'
    });
  }
  next();
};

export const validatePasswordResetConfirm = (req, res, next) => {
  const { token, newPassword } = req.body;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Токен сброса пароля обязателен.'
    });
  }
  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Новый пароль должен содержать минимум 6 символов.'
    });
  }
  next();
};
