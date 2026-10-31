import { Router } from 'express';
import { getProfile, updateProfile, getArtists } from '../controllers/userController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = Router();

// Public route to view artists
router.get('/artists', getArtists);

// Protected route to update own profile
router.put('/profile', authenticateToken, updateProfile);

// Public route to view specific user profile
router.get('/:id', getProfile);

export default router;
