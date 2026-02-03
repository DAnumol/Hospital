const { Employee, Department, Hospital, User } = require('../models');

class EmployeeController {
  static async createEmployee(req, res) {
    try {
      console.log('=== EMPLOYEE DEBUG ===');
      console.log('Request body:', JSON.stringify(req.body, null, 2));
      console.log('Content-Type:', req.headers['content-type']);

      const { emp_code, full_name, gender, date_of_birth, mobile, email, address, role, qualification, joining_date, department_id, hospital_id } = req.body;

      console.log('Extracted hospital_id:', hospital_id, 'type:', typeof hospital_id);
      console.log('======================');

      if (!emp_code || !full_name || !hospital_id) {
        return res.status(400).json({
          success: false,
          message: `Missing required fields. Got: emp_code=${emp_code}, full_name=${full_name}, hospital_id=${hospital_id}`
        });
      }

      const employee = await Employee.create({
        emp_code,
        full_name,
        gender,
        date_of_birth,
        mobile,
        email,
        address,
        role,
        qualification,
        joining_date,
        department_id,
        hospital_id
      });

      // Auto-create User account
      const defaultPassword = 'password123'; // Default password
      // Generate a unique email if not provided or used by employee
      const userEmail = email || `${emp_code.toLowerCase()}@${hospital_id}.com`;

      try {
        await User.create({
          name: full_name,
          email: userEmail,
          password: defaultPassword,
          role: role || 'Staff',
          employee_id: employee.employee_id,
          hospital_id: hospital_id,
          isActive: true
        });
        console.log(`User account created for employee ${full_name} (${emp_code})`);
      } catch (userError) {
        console.error('Failed to auto-create user account:', userError);
        // We do not fail the employee creation if user creation fails, but we should log it.
        // Or should we fail? Better to log and maybe return a warning. 
        // For now, let's keep it non-blocking but logged.
      }

      const employeeWithDept = await Employee.findByPk(employee.employee_id, {
        include: [
          {
            model: Department,
            as: 'department'
          },
          {
            model: Hospital,
            as: 'hospital',
            attributes: ['id', 'hospitalName']
          }
        ]
      });

      res.status(201).json({
        success: true,
        message: 'Employee created successfully',
        data: employeeWithDept
      });
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
          success: false,
          message: 'Employee code, mobile, or email already exists'
        });
      }
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllEmployees(req, res) {
    try {
      const employees = await Employee.findAll({
        where: { is_active: true },
        include: [
          {
            model: Department,
            as: 'department'
          },
          {
            model: Hospital,
            as: 'hospital',
            attributes: ['id', 'hospitalName']
          }
        ]
      });
      res.json({ success: true, data: employees });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getEmployeeById(req, res) {
    try {
      const employee = await Employee.findByPk(req.params.id, {
        include: [
          {
            model: Department,
            as: 'department'
          },
          {
            model: Hospital,
            as: 'hospital',
            attributes: ['id', 'hospitalName']
          }
        ]
      });

      if (!employee) {
        return res.status(404).json({ success: false, message: 'Employee not found' });
      }

      res.json({ success: true, data: employee });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateEmployee(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await Employee.update(
          { is_active: false },
          { where: { employee_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Employee not found' });
        }
        const deactivatedEmployee = await Employee.findByPk(req.params.id, {
          include: [
            { model: Department, as: 'department' },
            { model: Hospital, as: 'hospital', attributes: ['id', 'hospitalName'] }
          ]
        });
        return res.json({ success: true, message: 'Employee deactivated successfully', data: deactivatedEmployee });
      }

      const [updated] = await Employee.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { employee_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Employee not found' });
      }

      const updatedEmployee = await Employee.findByPk(req.params.id, {
        include: [
          {
            model: Department,
            as: 'department'
          },
          {
            model: Hospital,
            as: 'hospital',
            attributes: ['id', 'hospitalName']
          }
        ]
      });

      res.json({ success: true, data: updatedEmployee });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteEmployee(req, res) {
    try {
      const deleted = await Employee.destroy({
        where: { employee_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Employee not found' });
      }

      res.json({ success: true, message: 'Employee permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getEmployeesByDepartment(req, res) {
    try {
      const employees = await Employee.findAll({
        where: { department_id: req.params.departmentId },
        include: [
          {
            model: Department,
            as: 'department'
          },
          {
            model: Hospital,
            as: 'hospital',
            attributes: ['id', 'hospitalName']
          }
        ]
      });

      res.json({ success: true, data: employees });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = EmployeeController;