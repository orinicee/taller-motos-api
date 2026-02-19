const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const WORK_ORDER_STATUS = {
  RECIBIDA: 'RECIBIDA',
  DIAGNOSTICO: 'DIAGNOSTICO',
  EN_PROCESO: 'EN_PROCESO',
  LISTA: 'LISTA',
  ENTREGADA: 'ENTREGADA',
  CANCELADA: 'CANCELADA'
};

const WorkOrder = sequelize.define('WorkOrder', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  motoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'moto_id',
    references: {
      model: 'bikes',
      key: 'id'
    },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
    validate: {
      notNull: {
        msg: 'La moto es requerida'
      }
    }
  },
  entryDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'entry_date',
    defaultValue: DataTypes.NOW,
    validate: {
      notNull: {
        msg: 'La fecha de ingreso es requerida'
      }
    }
  },
  faultDescription: {
    type: DataTypes.TEXT,
    allowNull: false,
    field: 'fault_description',
    validate: {
      notEmpty: {
        msg: 'La descripción de la falla es requerida'
      }
    }
  },
  status: {
    type: DataTypes.ENUM(...Object.values(WORK_ORDER_STATUS)),
    allowNull: false,
    defaultValue: WORK_ORDER_STATUS.RECIBIDA,
    validate: {
      isIn: {
        args: [Object.values(WORK_ORDER_STATUS)],
        msg: 'Estado inválido'
      }
    }
  },
  total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
    validate: {
      min: {
        args: [0],
        msg: 'El total no puede ser negativo'
      }
    }
  }
}, {
  tableName: 'work_orders',
  timestamps: true,
  underscored: true
});

WorkOrder.WORK_ORDER_STATUS = WORK_ORDER_STATUS;

module.exports = WorkOrder;
