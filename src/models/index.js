const sequelize = require('../config/database');
const Client = require('./Client');
const Bike = require('./Bike');
const WorkOrder = require('./WorkOrder');
const WorkOrderItem = require('./WorkOrderItem');

// Definir relaciones
Bike.belongsTo(Client, { foreignKey: 'clientId', as: 'client' });
Client.hasMany(Bike, { foreignKey: 'clientId', as: 'bikes' });

WorkOrder.belongsTo(Bike, { foreignKey: 'motoId', as: 'bike' });
Bike.hasMany(WorkOrder, { foreignKey: 'motoId', as: 'workOrders' });

WorkOrderItem.belongsTo(WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
WorkOrder.hasMany(WorkOrderItem, { foreignKey: 'workOrderId', as: 'items' });

module.exports = {
  sequelize,
  Client,
  Bike,
  WorkOrder,
  WorkOrderItem
};
