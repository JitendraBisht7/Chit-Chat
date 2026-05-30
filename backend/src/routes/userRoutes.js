const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Secure all user endpoints
router.use(authMiddleware);

// GET /api/v1/users/me - Get profile and services
router.get('/me', userController.getProfile);

// POST /api/v1/users/link-discord - Link Discord user
router.post('/link-discord', userController.linkDiscord);

module.exports = router;
