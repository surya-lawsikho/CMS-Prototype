// src/routes/roleRoutes.js
const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Create role (PRODUCT_ADMIN only)
router.post('/', verifyToken, requireRole('PRODUCT_ADMIN'), roleController.createRole);

// Get all roles
router.get('/', verifyToken, roleController.getAllRoles);

// Get single role
router.get('/:id', verifyToken, roleController.getRole);

// Update role (PRODUCT_ADMIN only)
router.put('/:id', verifyToken, requireRole('PRODUCT_ADMIN'), roleController.updateRole);

// Delete role (PRODUCT_ADMIN only)
router.delete('/:id', verifyToken, requireRole('PRODUCT_ADMIN'), roleController.deleteRole);

// Assign role to user
router.post('/assign', verifyToken, requireRole('ORG_ADMIN'), roleController.assignRole);

// Remove role from user
router.post('/remove', verifyToken, requireRole('ORG_ADMIN'), roleController.removeRole);

// Get user roles
router.get('/user/:userId', verifyToken, roleController.getUserRoles);

module.exports = router;