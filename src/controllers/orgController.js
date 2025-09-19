// src/controllers/orgController.js
const { Organization, Brand } = require('../models');

exports.createOrganization = async (req, res) => {
  const { name } = req.body;
  try {
    if (!name) return res.status(400).json({ message: 'Organization name is required' });
    
    const org = await Organization.create({ name });
    res.status(201).json(org);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllOrganizations = async (req, res) => {
  try {
    const { scopedRoles } = req.user;
    let organizations;

    // PRODUCT_ADMIN can see all organizations
    if (scopedRoles.some(r => r.roleName === 'PRODUCT_ADMIN')) {
      organizations = await Organization.findAll({
        include: [{ model: Brand, attributes: ['id', 'name'] }]
      });
    } else {
      // ORG_ADMIN can only see their organizations
      const orgIds = scopedRoles
        .filter(r => r.roleName === 'ORG_ADMIN' && r.organizationId)
        .map(r => r.organizationId);
      
      organizations = await Organization.findAll({
        where: { id: orgIds },
        include: [{ model: Brand, attributes: ['id', 'name'] }]
      });
    }

    res.json(organizations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrganization = async (req, res) => {
  const { id } = req.params;
  try {
    const org = await Organization.findByPk(id, {
      include: [{ model: Brand, attributes: ['id', 'name'] }]
    });
    
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    // Check permissions
    const { scopedRoles } = req.user;
    const hasAccess = scopedRoles.some(r => 
      r.roleName === 'PRODUCT_ADMIN' || 
      (r.roleName === 'ORG_ADMIN' && r.organizationId === id)
    );

    if (!hasAccess) return res.status(403).json({ message: 'Access denied' });

    res.json(org);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateOrganization = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const org = await Organization.findByPk(id);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    org.name = name || org.name;
    await org.save();

    res.json(org);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteOrganization = async (req, res) => {
  const { id } = req.params;
  try {
    const org = await Organization.findByPk(id);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    await org.destroy();
    res.json({ message: 'Organization deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrganizationBrands = async (req, res) => {
  const { id } = req.params;
  try {
    const brands = await Brand.findAll({
      where: { organizationId: id }
    });
    res.json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};