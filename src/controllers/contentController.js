const { Content, Course, Brand } = require('../models');

exports.createContent = async (req, res) => {
  const { title, body, courseId } = req.body;
  // Optionally verify the user has BRAND_ADMIN for the brand of the course
  try {
    const course = await Course.findByPk(courseId, { include: [{ model: Brand }] });
    if (!course) return res.status(400).json({ message: 'Invalid course' });
    // check scope: user must be BRAND_ADMIN for course.Brand.id OR have ORG_ADMIN for the organization OR PRODUCT_ADMIN
    // (use requireRole middleware or custom check)
    const c = await Content.create({
      title, body, courseId, createdBy: req.user.id, status: 'draft'
    });
    res.json(c);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.submitForApproval = async (req, res) => {
  const { id } = req.params;
  const content = await Content.findByPk(id);
  if (!content) return res.status(404).json({ message: 'Not found' });
  if (content.status !== 'draft') return res.status(400).json({ message: 'Only draft can be submitted' });
  content.status = 'pending';
  await content.save();
  // TODO: trigger notification to OrgAdmin/ProductAdmin
  res.json(content);
};

exports.approveContent = async (req, res) => {
  const { id } = req.params;
  const content = await Content.findByPk(id);
  if (!content) return res.status(404).json({ message: 'Not found' });
  if (content.status !== 'pending') return res.status(400).json({ message: 'Only pending can be approved' });
  content.status = 'approved';
  await content.save();
  res.json(content);
};

exports.publishContent = async (req, res) => {
  const { id } = req.params;
  const content = await Content.findByPk(id);
  if (!content) return res.status(404).json({ message: 'Not found' });
  if (content.status !== 'approved') return res.status(400).json({ message: 'Only approved can be published' });
  content.status = 'published';
  content.publishedAt = new Date();
  await content.save();
  res.json(content);
};
