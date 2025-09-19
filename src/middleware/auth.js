// src/middleware/auth.js
const jwt = require('jsonwebtoken');
const { User, UserRole, Role } = require('../models');

async function loadUserRoles(userId) {
  return await UserRole.findAll({
    where: { userId },
    include: [{ model: Role, attributes: ['name'] }]
  });
}

exports.verifyToken = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.userId, { attributes: ['id','email','name'] });
    if (!user) return res.status(401).json({ message: 'Invalid token' });
    req.user = user;
    // load scoped roles
    const roles = await loadUserRoles(user.id);
    // map to useful shape: [{ roleName, organizationId, brandId }, ...]
    req.user.scopedRoles = roles.map(r => ({ roleName: r.Role.name, organizationId: r.organizationId, brandId: r.brandId }));
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Auth failed', err: err.message });
  }
};

// helper: check if user has role with optional scope
exports.requireRole = (roleName, options = {}) => {
  // options: { organizationIdFromParam: 'orgId', brandIdFromBody: 'brandId' } - you can pass param key to check against
  return (req, res, next) => {
    const { scopedRoles } = req.user || {};
    if (!scopedRoles) return res.status(403).json({ message: 'No roles' });

    const orgId = options.orgId || (options.orgParam && req.params[options.orgParam]) || (options.orgBody && req.body[options.orgBody]);
    const brandId = options.brandId || (options.brandParam && req.params[options.brandParam]) || (options.brandBody && req.body[options.brandBody]);

    const ok = scopedRoles.some(r => {
      if (r.roleName !== roleName) return false;
      // PRODUCT_ADMIN: global -> no orgId or brandId required
      if (roleName === 'PRODUCT_ADMIN') return true;
      // ORG_ADMIN: must have matching orgId if orgId provided, otherwise any org scope passes
      if (roleName === 'ORG_ADMIN') {
        if (!r.organizationId) return false;
        return !orgId || r.organizationId === orgId;
      }
      // BRAND_ADMIN: must have brandId optionally check organization too
      if (roleName === 'BRAND_ADMIN') {
        if (!r.brandId) return false;
        return !brandId || r.brandId === brandId;
      }
      return false;
    });

    if (!ok) return res.status(403).json({ message: 'Insufficient role/scope' });
    next();
  };
};
