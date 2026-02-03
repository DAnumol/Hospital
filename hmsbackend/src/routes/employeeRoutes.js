const express = require('express');
const EmployeeController = require('../controllers/EmployeeController');
const router = express.Router();

router.post('/', EmployeeController.createEmployee);
router.get('/', EmployeeController.getAllEmployees);
router.get('/:id', EmployeeController.getEmployeeById);
router.put('/:id', EmployeeController.updateEmployee);
router.delete('/:id', EmployeeController.deleteEmployee);
router.get('/department/:departmentId', EmployeeController.getEmployeesByDepartment);

module.exports = router;