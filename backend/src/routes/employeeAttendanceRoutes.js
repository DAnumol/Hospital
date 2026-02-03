const express = require('express');
const EmployeeAttendanceController = require('../controllers/EmployeeAttendanceController');
const router = express.Router();

router.get('/', EmployeeAttendanceController.getAllEmployeeAttendance);
router.get('/:id', EmployeeAttendanceController.getEmployeeAttendanceById);
router.post('/', EmployeeAttendanceController.createEmployeeAttendance);
router.put('/:id', EmployeeAttendanceController.updateEmployeeAttendance);
router.delete('/:id', EmployeeAttendanceController.deleteEmployeeAttendance);

module.exports = router;