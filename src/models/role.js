// src/models/role.js
module.exports = (sequelize, DataTypes) => {
    const Role = sequelize.define('Role', {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false, unique: true }, // e.g. PRODUCT_ADMIN, ORG_ADMIN, BRAND_ADMIN, USER
      description: DataTypes.STRING,
    }, {
      tableName: 'roles'
    });
    return Role;
  };
  