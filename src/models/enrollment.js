// src/models/enrollment.js
module.exports = (sequelize, DataTypes) => {
    const Enrollment = sequelize.define('Enrollment', {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID },
      courseId: { type: DataTypes.UUID },
      status: { type: DataTypes.STRING, defaultValue: 'enrolled' }
    }, { tableName: 'enrollments' });
    return Enrollment;
  };
  