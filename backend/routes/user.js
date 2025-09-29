import express from 'express';
import { getProfile, updateProfile, deleteAccount } from '../controllers/userController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// User routes
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', updateProfile);
router.delete('/account', authenticateToken, deleteAccount);

export default router;