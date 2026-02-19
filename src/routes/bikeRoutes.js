const express = require('express');
const router = express.Router();
const bikeController = require('../controllers/bikeController');

router.post('/', bikeController.create);
router.get('/', bikeController.list);
router.get('/:id', bikeController.getById);

module.exports = router;
