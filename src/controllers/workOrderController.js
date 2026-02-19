const { WorkOrder, Bike, WorkOrderItem, Client } = require('../models');
const { Op } = require('sequelize');
const { getStatusTransitionError } = require('../utils/workOrderStatus');
const sequelize = require('../config/database');

const workOrderController = {
  // POST /api/work-orders
  create: async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
      const { motoId, entryDate, faultDescription } = req.body;

      // Verificar que la moto existe
      const bike = await Bike.findByPk(motoId, { transaction });
      if (!bike) {
        await transaction.rollback();
        return res.status(404).json({ error: 'Moto no encontrada' });
      }

      const workOrder = await WorkOrder.create({
        motoId,
        entryDate: entryDate || new Date(),
        faultDescription,
        status: WorkOrder.WORK_ORDER_STATUS.RECIBIDA,
        total: 0.00
      }, { transaction });

      await transaction.commit();

      const workOrderWithRelations = await WorkOrder.findByPk(workOrder.id, {
        include: [
          { model: Bike, as: 'bike', include: [{ model: Client, as: 'client' }] },
          { model: WorkOrderItem, as: 'items' }
        ]
      });

      res.status(201).json(workOrderWithRelations);
    } catch (error) {
      await transaction.rollback();
      next(error);
    }
  },

  // GET /api/work-orders?status=&plate=&page=&pageSize=
  list: async (req, res, next) => {
    try {
      const { status, plate, page = 1, pageSize = 10 } = req.query;
      const where = {};
      const bikeWhere = {};

      if (status) {
        where.status = status;
      }

      if (plate) {
        bikeWhere.plate = { [Op.like]: `%${plate}%` };
      }

      const limit = parseInt(pageSize);
      const offset = (parseInt(page) - 1) * limit;

      const { count, rows } = await WorkOrder.findAndCountAll({
        where,
        include: [
          {
            model: Bike,
            as: 'bike',
            where: Object.keys(bikeWhere).length > 0 ? bikeWhere : undefined,
            include: [{ model: Client, as: 'client' }]
          },
          { model: WorkOrderItem, as: 'items' }
        ],
        order: [['createdAt', 'DESC']],
        limit,
        offset
      });

      res.json({
        data: rows,
        pagination: {
          page: parseInt(page),
          pageSize: limit,
          total: count,
          totalPages: Math.ceil(count / limit)
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/work-orders/:id
  getById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { Client } = require('../models');
      const workOrder = await WorkOrder.findByPk(id, {
        include: [
          {
            model: Bike,
            as: 'bike',
            include: [{ model: Client, as: 'client' }]
          },
          { model: WorkOrderItem, as: 'items' }
        ]
      });

      if (!workOrder) {
        return res.status(404).json({ error: 'Orden de trabajo no encontrada' });
      }

      res.json(workOrder);
    } catch (error) {
      next(error);
    }
  },

  // PATCH /api/work-orders/:id/status
  updateStatus: async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
      const { id } = req.params;
      const { status } = req.body;

      const workOrder = await WorkOrder.findByPk(id, { transaction });
      if (!workOrder) {
        await transaction.rollback();
        return res.status(404).json({ error: 'Orden de trabajo no encontrada' });
      }

      const error = getStatusTransitionError(workOrder.status, status);
      if (error) {
        await transaction.rollback();
        return res.status(400).json({ error });
      }

      workOrder.status = status;
      await workOrder.save({ transaction });
      await transaction.commit();

      const updatedOrder = await WorkOrder.findByPk(id, {
        include: [
          { model: Bike, as: 'bike', include: [{ model: require('../models').Client, as: 'client' }] },
          { model: WorkOrderItem, as: 'items' }
        ]
      });

      res.json(updatedOrder);
    } catch (error) {
      await transaction.rollback();
      next(error);
    }
  },

  // POST /api/work-orders/:id/items
  addItem: async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
      const { id } = req.params;
      const { type, description, count, unitValue } = req.body;

      // Validar cantidad y valor unitario
      if (!count || count <= 0) {
        await transaction.rollback();
        return res.status(400).json({ error: 'La cantidad debe ser mayor a 0' });
      }

      if (unitValue < 0) {
        await transaction.rollback();
        return res.status(400).json({ error: 'El valor unitario no puede ser negativo' });
      }

      // Verificar que la orden existe
      const workOrder = await WorkOrder.findByPk(id, { transaction });
      if (!workOrder) {
        await transaction.rollback();
        return res.status(404).json({ error: 'Orden de trabajo no encontrada' });
      }

      // Crear el ítem
      const item = await WorkOrderItem.create({
        workOrderId: id,
        type,
        description,
        count,
        unitValue
      }, { transaction });

      // Recalcular el total de la orden
      const items = await WorkOrderItem.findAll({
        where: { workOrderId: id },
        transaction
      });

      const total = items.reduce((sum, item) => {
        return sum + (parseFloat(item.count) * parseFloat(item.unitValue));
      }, 0);

      workOrder.total = total;
      await workOrder.save({ transaction });
      await transaction.commit();

      const updatedOrder = await WorkOrder.findByPk(id, {
        include: [
          { model: Bike, as: 'bike', include: [{ model: require('../models').Client, as: 'client' }] },
          { model: WorkOrderItem, as: 'items' }
        ]
      });

      res.status(201).json(updatedOrder);
    } catch (error) {
      await transaction.rollback();
      next(error);
    }
  },

  // DELETE /api/work-orders/items/:itemId
  deleteItem: async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
      const { itemId } = req.params;

      const item = await WorkOrderItem.findByPk(itemId, {
        include: [{ model: WorkOrder, as: 'workOrder' }],
        transaction
      });

      if (!item) {
        await transaction.rollback();
        return res.status(404).json({ error: 'Ítem no encontrado' });
      }

      const workOrderId = item.workOrderId;
      await item.destroy({ transaction });

      // Recalcular el total de la orden
      const items = await WorkOrderItem.findAll({
        where: { workOrderId },
        transaction
      });

      const total = items.reduce((sum, item) => {
        return sum + (parseFloat(item.count) * parseFloat(item.unitValue));
      }, 0);

      const workOrder = await WorkOrder.findByPk(workOrderId, { transaction });
      workOrder.total = total;
      await workOrder.save({ transaction });
      await transaction.commit();

      const updatedOrder = await WorkOrder.findByPk(workOrderId, {
        include: [
          { model: Bike, as: 'bike', include: [{ model: require('../models').Client, as: 'client' }] },
          { model: WorkOrderItem, as: 'items' }
        ]
      });

      res.json(updatedOrder);
    } catch (error) {
      await transaction.rollback();
      next(error);
    }
  }
};

module.exports = workOrderController;
