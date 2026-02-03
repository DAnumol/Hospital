const { EmployeeAttendance, Employee } = require('../models');

class EmployeeAttendanceController {
  static async createEmployeeAttendance(req, res) {
    try {
      if (!req.body.employee_id) {
        return res.status(400).json({
          success: false,
          message: 'Employee ID is required'
        });
      }
      if (!req.body.attendance_date) {
        return res.status(400).json({
          success: false,
          message: 'Attendance date is required'
        });
      }

      const employeeAttendance = await EmployeeAttendance.create(req.body);
      const employee = await Employee.findByPk(req.body.employee_id);
     
      res.status(201).json({
        success: true,
        data: {
          ...employeeAttendance.toJSON(),
          employee: employee ? { id: employee.id, name: employee.name, employee_id: employee.employee_id } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllEmployeeAttendance(req, res) {
    try {
      const employeeAttendance = await EmployeeAttendance.findAll();
     
      const attendanceWithDetails = await Promise.all(
        employeeAttendance.map(async (attendance) => {
          const employee = await Employee.findByPk(attendance.employee_id);
          return {
            ...attendance.toJSON(),
            employee: employee ? { id: employee.id, name: employee.name, employee_id: employee.employee_id } : null
          };
        })
      );
     
      res.json({ success: true, data: attendanceWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getEmployeeAttendanceById(req, res) {
    try {
      const employeeAttendance = await EmployeeAttendance.findByPk(req.params.id);
      if (!employeeAttendance) {
        return res.status(404).json({ success: false, message: 'Employee attendance record not found' });
      }
     
      const employee = await Employee.findByPk(employeeAttendance.employee_id);
     
      res.json({
        success: true,
        data: {
          ...employeeAttendance.toJSON(),
          employee: employee ? { id: employee.id, name: employee.name, employee_id: employee.employee_id } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateEmployeeAttendance(req, res) {
    try {
      const [updated] = await EmployeeAttendance.update(req.body, {
        where: { attendance_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Employee attendance record not found' });
      }
      const updatedAttendance = await EmployeeAttendance.findByPk(req.params.id);
      const employee = await Employee.findByPk(updatedAttendance.employee_id);
     
      res.json({
        success: true,
        data: {
          ...updatedAttendance.toJSON(),
          employee: employee ? { id: employee.id, name: employee.name, employee_id: employee.employee_id } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteEmployeeAttendance(req, res) {
    try {
      const deleted = await EmployeeAttendance.destroy({
        where: { attendance_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Employee attendance record not found' });
      }
      res.json({ success: true, message: 'Employee attendance record deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = EmployeeAttendanceController;