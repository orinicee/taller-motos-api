const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bike = sequelize.define('Bike', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  plate: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: {
      name: 'unique_plate',
      msg: 'La placa ya está registrada'
    },
    validate: {
      notEmpty: {
        msg: 'La placa es requerida'
      }
    }
  },
  brand: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'La marca es requerida'
      }
    }
  },
  model: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'El modelo es requerido'
      }
    }
  },
  cylinder: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: {
        args: [1],
        msg: 'El cilindraje debe ser mayor a 0'
      }
    }
  },
  clientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'client_id',
    references: {
      model: 'clients',
      key: 'id'
    },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
  }
}, {
  tableName: 'bikes',
  timestamps: true,
  underscored: true
});

module.exports = Bike;
