const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * Authentication middleware that protects endpoints using JWT.
 */
module.exports = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Unauthorized request (token missing).'
      });
    }

    // Decode and verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'chit_chat_super_secret_jwt_key_2026'
    );

    // Verify user still exists in database
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User associated with this token no longer exists.'
      });
    }

    // Bind authenticated user to request
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Authentication failed. Token is invalid or has expired.'
    });
  }
};
