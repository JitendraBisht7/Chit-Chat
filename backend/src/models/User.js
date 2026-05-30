const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: 'Username is already taken.'
    },
    validate: {
      notEmpty: { msg: 'Username cannot be empty.' },
      len: {
        args: [3, 30],
        msg: 'Username must be between 3 and 30 characters.'
      }
    }
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: 'Email is already registered.'
    },
    validate: {
      isEmail: { msg: 'Please enter a valid email address.' },
      notEmpty: { msg: 'Email cannot be empty.' }
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Password cannot be empty.' }
    }
  },
  discordId: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: {
      msg: 'This Discord account is already linked to another user.'
    }
  },
  discordUsername: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true,
  tableName: 'users'
});

module.exports = User;
