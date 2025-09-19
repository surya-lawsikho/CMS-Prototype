// src/controllers/courseController.js
const { Course, Brand, Content, Enrollment, User } = require('../models');

exports.createCourse = async (req, res) => {
  const { title, description, brandId } = req.body;
  try {
    if (!title || !brandId) {
      return res.status(400).json({ message: 'Course title and brandId are required' });
    }

    // Verify brand exists
    const brand = await Brand.findByPk(brandId);
    if (!brand) return res.status(400).json({ message: 'Invalid brand' });

    const course = await Course.create({ title, description, brandId });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const { scopedRoles } = req.user;
    let courses;

    // PRODUCT_ADMIN can see all courses
    if (scopedRoles.some(r => r.roleName === 'PRODUCT_ADMIN')) {
      courses = await Course.findAll({
        include: [
          { model: Brand, attributes: ['id', 'name'] },
          { model: Content, attributes: ['id', 'title', 'status'] }
        ]
      });
    } else {
      // Filter based on user roles
      const brandIds = scopedRoles
        .filter(r => r.roleName === 'BRAND_ADMIN' && r.brandId)
        .map(r => r.brandId);

      courses = await Course.findAll({
        where: brandIds.length > 0 ? { brandId: brandIds } : {},
        include: [
          { model: Brand, attributes: ['id', 'name'] },
          { model: Content, attributes: ['id', 'title', 'status'] }
        ]
      });
    }

    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCourse = async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByPk(id, {
      include: [
        { model: Brand, attributes: ['id', 'name'] },
        { model: Content, attributes: ['id', 'title', 'status'] }
      ]
    });
    
    if (!course) return res.status(404).json({ message: 'Course not found' });

    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  try {
    const course = await Course.findByPk(id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    course.title = title || course.title;
    course.description = description || course.description;
    await course.save();

    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByPk(id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    await course.destroy();
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCourseContents = async (req, res) => {
  const { id } = req.params;
  try {
    const contents = await Content.findAll({
      where: { courseId: id }
    });
    res.json(contents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.enrollInCourse = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    // Check if course exists
    const course = await Course.findByPk(id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      where: { userId, courseId: id }
    });
    
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const enrollment = await Enrollment.create({ userId, courseId: id });
    res.status(201).json(enrollment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCourseEnrollments = async (req, res) => {
  const { id } = req.params;
  try {
    const enrollments = await Enrollment.findAll({
      where: { courseId: id },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }]
    });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};