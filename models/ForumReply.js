const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ForumReply = sequelize.define('ForumReply', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  content: { type: DataTypes.TEXT, allowNull: false },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 }
});

module.exports = ForumReply;
