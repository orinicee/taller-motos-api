const express = require('express');
const router = express.Router();
const workOrderController = require('../controllers/workOrderController');

router.post('/', workOrderController.create);
router.get('/', workOrderController.list);
router.get('/:id', workOrderController.getById);
router.patch('/:id/status', workOrderController.updateStatus);
router.post('/:id/items', workOrderController.addItem);
router.delete('/items/:itemId', workOrderController.deleteItem);

module.exports = router;
