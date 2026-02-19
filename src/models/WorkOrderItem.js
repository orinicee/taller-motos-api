const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ITEM_TYPE = {
  MANO_OBRA: 'MANO_OBRA',
  REPUESTO: 'REPUESTO'
};

const WorkOrderItem = sequelize.define('WorkOrderItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  workOrderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'work_order_id',
    references: {
      model: 'work_orders',
      key: 'id'
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    validate: {
      notNull: {
        msg: 'La orden de trabajo es requerida'
      }
    }
  },
  type: {
    type: DataTypes.ENUM(...Object.values(ITEM_TYPE)),
    allowNull: false,
    validate: {
      isIn: {
        args: [Object.values(ITEM_TYPE)],
        msg: 'Tipo de ítem inválido. Debe ser MANO_OBRA o REPUESTO'
      }
    }
  },
  description: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'La descripción es requerida'
      }
    }
  },
  count: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: {
        args: [0.01],
        msg: 'La cantidad debe ser mayor a 0'
      }
    }
  },
  unitValue: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'unit_value',
    validate: {
      min: {
        args: [0],
        msg: 'El valor unitario no puede ser negativo'
      }
    }
  }
}, {
  tableName: 'work_order_items',
  timestamps: true,
  underscored: true
});

WorkOrderItem.ITEM_TYPE = ITEM_TYPE;

module.exports = WorkOrderItem;
