const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Interview = sequelize.define('Interview', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'scheduled'
  },
  startTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endTime: {
    type: DataTypes.DATE
  },
  duration: {
    type: DataTypes.INTEGER, // in minutes
    defaultValue: 60
  },
  type: {
    type: DataTypes.ENUM('text', 'video', 'coding'),
    defaultValue: 'text'
  },
  settings: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  questions: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  responses: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  score: {
    type: DataTypes.FLOAT
  },
  feedback: {
    type: DataTypes.TEXT
  },
  recordingUrl: {
    type: DataTypes.STRING
  },
  transcriptUrl: {
    type: DataTypes.STRING
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  timestamps: true,
  tableName: 'interviews'
});

module.exports = Interview;
