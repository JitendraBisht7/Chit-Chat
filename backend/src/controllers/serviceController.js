const { Service } = require('../models');

/**
 * POST /api/v1/services
 * Create a new service for the authenticated user.
 */
exports.createService = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const userId = req.user.id;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Service name is required.'
      });
    }

    const service = await Service.create({
      name,
      description,
      userId
    });

    return res.status(201).json({
      success: true,
      message: 'Service created successfully.',
      service
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/v1/services
 * Fetch all services belonging to the authenticated user.
 */
exports.getServices = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const services = await Service.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      services
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/v1/services/:id
 * Delete a specific service owned by the authenticated user.
 */
exports.deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const service = await Service.findOne({
      where: { id, userId }
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found or unauthorized.'
      });
    }

    await service.destroy();

    return res.status(200).json({
      success: true,
      message: 'Service deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
