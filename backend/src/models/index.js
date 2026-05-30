const User = require('./User');
const Service = require('./Service');
const { sequelize } = require('../config/db');

// Define Associations
User.hasMany(Service, {
  foreignKey: {
    name: 'userId',
    allowNull: false
  },
  as: 'services',
  onDelete: 'CASCADE'
});

Service.belongsTo(User, {
  foreignKey: {
    name: 'userId',
    allowNull: false
  },
  as: 'user'
});

module.exports = {
  sequelize,
  User,
  Service
};
