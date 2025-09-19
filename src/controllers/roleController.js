// src/controllers/roleController.js
const { Role, UserRole, User } = require('../models');

exports.createRole = async (req, res) => {
  const { name, description } = req.body;
  try {
    if (!name) return res.status(400).json({ message: 'Role name is required' });
    
    const role = await Role.create({ name, description });
    res.status(201).json(role);
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Role name already exists' });
    }
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRoles = async (req, res) => {
  try {
    const roles = await Role.findAll();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRole = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: 'Role not found' });
    
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRole = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  try {
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: 'Role not found' });

    role.name = name || role.name;
    role.description = description || role.description;
    await role.save();

    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRole = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: 'Role not found' });

    await role.destroy();
    res.json({ message: 'Role deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.assignRole = async (req, res) => {
  const { userId, roleId, organizationId, brandId } = req.body;
  try {
    if (!userId || !roleId) {
      return res.status(400).json({ message: 'userId and roleId are required' });
    }

    // Verify user and role exist
    const user = await User.findByPk(userId);
    const role = await Role.findByPk(roleId);
    
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (!role) return res.status(400).json({ message: 'Role not found' });

    // Check if assignment already exists
    const existing = await UserRole.findOne({
      where: { userId, roleId, organizationId, brandId }
    });

    if (existing) {
      return res.status(400).json({ message: 'Role already assigned to user' });
    }

    const userRole = await UserRole.create({
      userId, roleId, organizationId, brandId
    });

    res.status(201).json(userRole);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeRole = async (req, res) => {
  const { userId, roleId, organizationId, brandId } = req.body;
  try {
    const userRole = await UserRole.findOne({
      where: { userId, roleId, organizationId, brandId }
    });

    if (!userRole) {
      return res.status(404).json({ message: 'Role assignment not found' });
    }

    await userRole.destroy();
    res.json({ message: 'Role removed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserRoles = async (req, res) => {
  const { userId } = req.params;
  try {
    const userRoles = await UserRole.findAll({
      where: { userId },
      include: [{ model: Role, attributes: ['name', 'description'] }]
    });

    res.json(userRoles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};