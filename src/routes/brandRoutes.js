// src/routes/brandRoutes.js
const express = require('express');
const router = express.Router();
const brandController = require('../controllers/brandController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Create brand (ORG_ADMIN for the organization)
router.post('/', verifyToken, requireRole('ORG_ADMIN', { orgBody: 'organizationId' }), brandController.createBrand);

// Get all brands (filtered by user permissions)
router.get('/', verifyToken, brandController.getAllBrands);

// Get single brand
router.get('/:id', verifyToken, brandController.getBrand);

// Update brand (BRAND_ADMIN for this brand or ORG_ADMIN for the org)
router.put('/:id', verifyToken, requireRole('BRAND_ADMIN', { brandParam: 'id' }), brandController.updateBrand);

// Delete brand (ORG_ADMIN for the organization)
router.delete('/:id', verifyToken, requireRole('ORG_ADMIN'), brandController.deleteBrand);

// Get courses under this brand
router.get('/:id/courses', verifyToken, brandController.getBrandCourses);

module.exports = router;