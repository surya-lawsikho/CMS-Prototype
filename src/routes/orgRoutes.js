// src/routes/orgRoutes.js
const express = require('express');
const router = express.Router();
const orgController = require('../controllers/orgController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Create organization (PRODUCT_ADMIN only)
router.post('/', verifyToken, requireRole('PRODUCT_ADMIN'), orgController.createOrganization);

// Get all organizations (PRODUCT_ADMIN or ORG_ADMIN)
router.get('/', verifyToken, orgController.getAllOrganizations);

// Get single organization
router.get('/:id', verifyToken, orgController.getOrganization);

// Update organization (PRODUCT_ADMIN or ORG_ADMIN for their org)
router.put('/:id', verifyToken, requireRole('ORG_ADMIN', { orgParam: 'id' }), orgController.updateOrganization);

// Delete organization (PRODUCT_ADMIN only)
router.delete('/:id', verifyToken, requireRole('PRODUCT_ADMIN'), orgController.deleteOrganization);

// Get brands under this organization
router.get('/:id/brands', verifyToken, orgController.getOrganizationBrands);

module.exports = router;