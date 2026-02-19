const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

router.post('/', clientController.create);
router.get('/', clientController.list);
router.get('/:id', clientController.getById);

module.exports = router;
