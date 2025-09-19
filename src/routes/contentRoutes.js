const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.post('/', verifyToken, requireRole('BRAND_ADMIN', { brandBody: 'brandId' }), contentController.createContent);
router.put('/:id/submit', verifyToken, requireRole('BRAND_ADMIN'), contentController.submitForApproval);
router.post('/:id/approve', verifyToken, requireRole('ORG_ADMIN'), contentController.approveContent);
router.post('/:id/publish', verifyToken, requireRole('PRODUCT_ADMIN'), contentController.publishContent);

module.exports = router;
