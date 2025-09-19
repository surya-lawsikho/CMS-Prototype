// src/models/index.js
const Sequelize = require('sequelize');
const sequelize = require('../config/db');
const DataTypes = Sequelize.DataTypes;

const User = require('./user')(sequelize, DataTypes);
const Role = require('./role')(sequelize, DataTypes);
const UserRole = require('./userRole')(sequelize, DataTypes);
const Organization = require('./organization')(sequelize, DataTypes);
const Brand = require('./brand')(sequelize, DataTypes);
const Course = require('./course')(sequelize, DataTypes);
const Content = require('./content')(sequelize, DataTypes);
const Enrollment = require('./enrollment')(sequelize, DataTypes);

// Associations
Organization.hasMany(Brand, { foreignKey: 'organizationId' });
Brand.belongsTo(Organization, { foreignKey: 'organizationId' });

Brand.hasMany(Course, { foreignKey: 'brandId' });
Course.belongsTo(Brand, { foreignKey: 'brandId' });

Course.hasMany(Content, { foreignKey: 'courseId' });
Content.belongsTo(Course, { foreignKey: 'courseId' });

User.belongsToMany(Role, { through: UserRole, foreignKey: 'userId', otherKey: 'roleId' });
Role.belongsToMany(User, { through: UserRole, foreignKey: 'roleId', otherKey: 'userId' });

User.hasMany(UserRole, { foreignKey: 'userId' });
UserRole.belongsTo(User, { foreignKey: 'userId' });

Role.hasMany(UserRole, { foreignKey: 'roleId' });
UserRole.belongsTo(Role, { foreignKey: 'roleId' });

User.belongsToMany(Course, { through: Enrollment, foreignKey: 'userId' });
Course.belongsToMany(User, { through: Enrollment, foreignKey: 'courseId' });

module.exports = {
  sequelize,
  Sequelize,
  User, Role, UserRole, Organization, Brand, Course, Content, Enrollment
};
