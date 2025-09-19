// src/models/brand.js
module.exports = (sequelize, DataTypes) => {
    const Brand = sequelize.define('Brand', {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      organizationId: { type: DataTypes.UUID },
    }, { tableName: 'brands' });
    return Brand;
  };
  