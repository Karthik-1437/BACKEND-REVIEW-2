const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const SupportGroup = sequelize.define('SupportGroup', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  nextMeeting: { type: DataTypes.DATE },
  details: { type: DataTypes.STRING },
});

module.exports = SupportGroup;
