const { Op } = require('sequelize');
const { User, Service } = require('../models');

/**
 * GET /api/v1/users/me
 * Retrieves current logged-in user profile with linked services.
 */
exports.getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
      include: [{ model: Service, as: 'services' }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found.'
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

/**
 * POST /api/v1/users/link-discord
 * Explicitly links/maps a Discord profile to the logged-in user account.
 */
exports.linkDiscord = async (req, res, next) => {
  try {
    const { discordId, discordUsername } = req.body;
    const userId = req.user.id;

    if (!discordId || !discordUsername) {
      return res.status(400).json({
        success: false,
        message: 'discordId and discordUsername are required fields.'
      });
    }

    // Verify if another user has already linked this Discord ID
    const duplicateLink = await User.findOne({
      where: {
        discordId,
        id: { [Op.ne]: userId }
      }
    });

    if (duplicateLink) {
      return res.status(400).json({
        success: false,
        message: 'This Discord account is already linked to another registered user.'
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    user.discordId = discordId;
    user.discordUsername = discordUsername;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Discord integration linked successfully.',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        discordId: user.discordId,
        discordUsername: user.discordUsername
      }
    });
  } catch (error) {
    next(error);
  }
};
