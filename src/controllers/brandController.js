// src/controllers/brandController.js
const { Brand, Organization, Course } = require('../models');

exports.createBrand = async (req, res) => {
  const { name, organizationId } = req.body;
  try {
    if (!name || !organizationId) {
      return res.status(400).json({ message: 'Brand name and organizationId are required' });
    }

    // Verify organization exists
    const org = await Organization.findByPk(organizationId);
    if (!org) return res.status(400).json({ message: 'Invalid organization' });

    const brand = await Brand.create({ name, organizationId });
    res.status(201).json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBrands = async (req, res) => {
  try {
    const { scopedRoles } = req.user;
    let brands;

    // PRODUCT_ADMIN can see all brands
    if (scopedRoles.some(r => r.roleName === 'PRODUCT_ADMIN')) {
      brands = await Brand.findAll({
        include: [
          { model: Organization, attributes: ['id', 'name'] },
          { model: Course, attributes: ['id', 'title'] }
        ]
      });
    } else {
      // Filter based on user roles
      const orgIds = scopedRoles
        .filter(r => r.roleName === 'ORG_ADMIN' && r.organizationId)
        .map(r => r.organizationId);
      
      const brandIds = scopedRoles
        .filter(r => r.roleName === 'BRAND_ADMIN' && r.brandId)
        .map(r => r.brandId);

      const whereClause = {};
      if (orgIds.length > 0 || brandIds.length > 0) {
        whereClause.$or = [];
        if (orgIds.length > 0) whereClause.$or.push({ organizationId: orgIds });
        if (brandIds.length > 0) whereClause.$or.push({ id: brandIds });
      }

      brands = await Brand.findAll({
        where: whereClause,
        include: [
          { model: Organization, attributes: ['id', 'name'] },
          { model: Course, attributes: ['id', 'title'] }
        ]
      });
    }

    res.json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBrand = async (req, res) => {
  const { id } = req.params;
  try {
    const brand = await Brand.findByPk(id, {
      include: [
        { model: Organization, attributes: ['id', 'name'] },
        { model: Course, attributes: ['id', 'title'] }
      ]
    });
    
    if (!brand) return res.status(404).json({ message: 'Brand not found' });

    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateBrand = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const brand = await Brand.findByPk(id);
    if (!brand) return res.status(404).json({ message: 'Brand not found' });

    brand.name = name || brand.name;
    await brand.save();

    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteBrand = async (req, res) => {
  const { id } = req.params;
  try {
    const brand = await Brand.findByPk(id);
    if (!brand) return res.status(404).json({ message: 'Brand not found' });

    await brand.destroy();
    res.json({ message: 'Brand deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBrandCourses = async (req, res) => {
  const { id } = req.params;
  try {
    const courses = await Course.findAll({
      where: { brandId: id }
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};