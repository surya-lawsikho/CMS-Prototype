// src/models/course.js
module.exports = (sequelize, DataTypes) => {
    const Course = sequelize.define('Course', {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      title: { type: DataTypes.STRING, allowNull: false },
      description: DataTypes.TEXT,
      brandId: { type: DataTypes.UUID },
    }, { tableName: 'courses' });
    return Course;
  };
  