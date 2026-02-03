const express = require('express');
const router = express.Router();
const BillController = require('../controllers/BillController');

router.post('/', BillController.create);
router.get('/', BillController.getAll);
router.get('/:id', BillController.getById);
router.put('/:id', BillController.update);
router.delete('/:id', BillController.delete);

module.exports = router;
