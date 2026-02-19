const { Client, Bike } = require('../models');
const { Op } = require('sequelize');

const clientController = {
  // POST /api/clients
  create: async (req, res, next) => {
    try {
      const { name, phone, email } = req.body;
      const client = await Client.create({ name, phone, email });
      res.status(201).json(client);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/clients?search=
  list: async (req, res, next) => {
    try {
      const { search } = req.query;
      const where = {};

      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { phone: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } }
        ];
      }

      const clients = await Client.findAll({
        where,
        order: [['createdAt', 'DESC']]
      });

      res.json(clients);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/clients/:id
  getById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const client = await Client.findByPk(id, {
        include: [{
          model: Bike,
          as: 'bikes'
        }]
      });

      if (!client) {
        return res.status(404).json({ error: 'Cliente no encontrado' });
      }

      res.json(client);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = clientController;
