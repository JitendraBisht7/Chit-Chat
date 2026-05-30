const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const authMiddleware = require('../middlewares/authMiddleware');

// Secure all service endpoints
router.use(authMiddleware);

// POST /api/v1/services - Create service
router.post('/', serviceController.createService);

// GET /api/v1/services - Get user's services
router.get('/', serviceController.getServices);

// DELETE /api/v1/services/:id - Delete a service
router.delete('/:id', serviceController.deleteService);

module.exports = router;
