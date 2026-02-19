const express = require('express');
const router = express.Router();
const clientRoutes = require('./clientRoutes');
const bikeRoutes = require('./bikeRoutes');
const workOrderRoutes = require('./workOrderRoutes');

router.use('/clients', clientRoutes);
router.use('/bikes', bikeRoutes);
router.use('/work-orders', workOrderRoutes);

module.exports = router;
