// src/models/content.js
module.exports = (sequelize, DataTypes) => {
    const Content = sequelize.define('Content', {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      title: { type: DataTypes.STRING, allowNull: false },
      body: DataTypes.TEXT,
      courseId: { type: DataTypes.UUID },
      status: { type: DataTypes.ENUM('draft','pending','approved','published'), defaultValue: 'draft' },
      createdBy: { type: DataTypes.UUID },
      publishedAt: { type: DataTypes.DATE, allowNull: true }
    }, { tableName: 'contents' });
    return Content;
  };
  