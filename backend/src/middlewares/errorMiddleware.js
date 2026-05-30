/**
 * Centralized error-handling middleware for Express.
 */
module.exports = (err, req, res, next) => {
  console.error('[Server Error Logger]:', err);

  // Check for Sequelize validation / constraint errors to format nicely
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      message: err.errors ? err.errors.map(e => e.message).join(' ') : err.message
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'An internal server error occurred.';

  return res.status(statusCode).json({
    success: false,
    message
  });
};
