const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Session = sequelize.define('Session', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  therapistId: { type: DataTypes.STRING, allowNull: false },
  therapistName: { type: DataTypes.STRING, allowNull: false },
  userId: { type: DataTypes.UUID, allowNull: false },
  sessionDate: { type: DataTypes.DATEONLY, allowNull: false },
  sessionTime: { type: DataTypes.STRING, allowNull: false },
  sessionType: { type: DataTypes.STRING, defaultValue: 'individual' },
  topic: { type: DataTypes.STRING },
  notes: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'confirmed', 'rejected', 'cancelled'), defaultValue: 'pending' },
});

module.exports = Session;
