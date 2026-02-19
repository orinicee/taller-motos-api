const { Bike, Client } = require('../models');
const { Op } = require('sequelize');

const bikeController = {
  // POST /api/bikes
  create: async (req, res, next) => {
    try {
      const { plate, brand, model, cylinder, clientId } = req.body;

      // Verificar que el cliente existe
      const client = await Client.findByPk(clientId);
      if (!client) {
        return res.status(404).json({ error: 'Cliente no encontrado' });
      }

      const bike = await Bike.create({ plate, brand, model, cylinder, clientId });
      const bikeWithClient = await Bike.findByPk(bike.id, {
        include: [{ model: Client, as: 'client' }]
      });

      res.status(201).json(bikeWithClient);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ error: 'La placa ya está registrada' });
      }
      next(error);
    }
  },

  // GET /api/bikes?plate=
  list: async (req, res, next) => {
    try {
      const { plate } = req.query;
      const where = {};

      if (plate) {
        where.plate = { [Op.like]: `%${plate}%` };
      }

      const bikes = await Bike.findAll({
        where,
        include: [{ model: Client, as: 'client' }],
        order: [['createdAt', 'DESC']]
      });

      res.json(bikes);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/bikes/:id
  getById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { WorkOrder, WorkOrderItem } = require('../models');
      const bike = await Bike.findByPk(id, {
        include: [
          { model: Client, as: 'client' },
          {
            model: WorkOrder,
            as: 'workOrders',
            include: [{
              model: WorkOrderItem,
              as: 'items'
            }]
          }
        ]
      });

      if (!bike) {
        return res.status(404).json({ error: 'Moto no encontrada' });
      }

      res.json(bike);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = bikeController;
