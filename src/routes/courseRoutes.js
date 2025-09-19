// src/routes/courseRoutes.js
const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Create course (BRAND_ADMIN for the brand)
router.post('/', verifyToken, requireRole('BRAND_ADMIN', { brandBody: 'brandId' }), courseController.createCourse);

// Get all courses (filtered by user permissions)
router.get('/', verifyToken, courseController.getAllCourses);

// Get single course
router.get('/:id', verifyToken, courseController.getCourse);

// Update course (BRAND_ADMIN for this course's brand)
router.put('/:id', verifyToken, requireRole('BRAND_ADMIN'), courseController.updateCourse);

// Delete course (BRAND_ADMIN for this course's brand)
router.delete('/:id', verifyToken, requireRole('BRAND_ADMIN'), courseController.deleteCourse);

// Get contents under this course
router.get('/:id/contents', verifyToken, courseController.getCourseContents);

// Enroll user in course
router.post('/:id/enroll', verifyToken, courseController.enrollInCourse);

// Get enrolled users for a course (BRAND_ADMIN)
router.get('/:id/enrollments', verifyToken, requireRole('BRAND_ADMIN'), courseController.getCourseEnrollments);

module.exports = router;