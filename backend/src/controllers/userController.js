import { UserModel } from '../models/userModel.js';

export const getProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден.'
      });
    }

    return res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { displayName, bio, avatarUrl, bannerUrl } = req.body;

    await UserModel.updateProfile(userId, {
      displayName,
      bio,
      avatarUrl,
      bannerUrl
    });

    const updatedUser = await UserModel.findById(userId);

    return res.status(200).json({
      success: true,
      message: 'Профиль успешно обновлен!',
      user: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

export const getArtists = async (req, res, next) => {
  try {
    const limit = req.query.limit || 12;
    const artists = await UserModel.getArtists(limit);

    return res.status(200).json({
      success: true,
      count: artists.length,
      artists
    });
  } catch (error) {
    next(error);
  }
};
