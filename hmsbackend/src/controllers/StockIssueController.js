const { StockIssue, Department, User, Hospital, InventoryItem } = require('../models');

class StockIssueController {
  static async createStockIssue(req, res) {
    const transaction = await StockIssue.sequelize.transaction();
    try {
      const { issue_date, department_id, item_id, quantity, purpose, issued_by, hospital_id } = req.body;
      
      if (!issue_date || !department_id || !item_id || !quantity || !issued_by || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'issue_date, department_id, item_id, quantity, issued_by, and hospital_id are required' 
        });
      }

      // Check inventory availability
      const item = await InventoryItem.findByPk(item_id);
      if (!item) {
        await transaction.rollback();
        return res.status(404).json({ success: false, message: 'Inventory item not found' });
      }
      if (item.current_stock < quantity) {
        await transaction.rollback();
        return res.status(400).json({ 
          success: false, 
          message: `Insufficient stock. Available: ${item.current_stock}` 
        });
      }

      // Reduce inventory stock
      await item.update({
        current_stock: item.current_stock - quantity
      }, { transaction });

      const stockIssue = await StockIssue.create({ 
        issue_date, 
        department_id, 
        item_id, 
        quantity, 
        purpose, 
        issued_by, 
        hospital_id 
      }, { transaction });

      await transaction.commit();
      
      const department = await Department.findByPk(department_id);
      const user = await User.findByPk(issued_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(hospital_id);
      const updatedItem = await InventoryItem.findByPk(item_id);
      
      res.status(201).json({ 
        success: true, 
        message: 'Stock issue created successfully',
        data: {
          ...stockIssue.toJSON(),
          department: department ? { id: department.id, department_name: department.department_name } : null,
          issuedBy: user ? { id: user.id, username: user.username } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          item: updatedItem ? { item_id: updatedItem.item_id, item_name: updatedItem.item_name, current_stock: updatedItem.current_stock } : null
        }
      });
    } catch (error) {
      await transaction.rollback();
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllStockIssues(req, res) {
    try {
      const stockIssues = await StockIssue.findAll({
        where: { is_active: true }
      });
      
      const issuesWithDetails = await Promise.all(
        stockIssues.map(async (issue) => {
          const department = await Department.findByPk(issue.department_id);
          const user = await User.findByPk(issue.issued_by, { attributes: { exclude: ['password'] } });
          const hospital = await Hospital.findByPk(issue.hospital_id);
          const item = await InventoryItem.findByPk(issue.item_id);
          return {
            ...issue.toJSON(),
            department: department ? { id: department.id, department_name: department.department_name } : null,
            issuedBy: user ? { id: user.id, name: user.name } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            item: item ? { item_id: item.item_id, item_name: item.item_name } : null
          };
        })
      );
      
      res.json({ success: true, data: issuesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getStockIssueById(req, res) {
    try {
      const stockIssue = await StockIssue.findByPk(req.params.id);
      if (!stockIssue) {
        return res.status(404).json({ success: false, message: 'Stock issue not found' });
      }
      
      const department = await Department.findByPk(stockIssue.department_id);
      const user = await User.findByPk(stockIssue.issued_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(stockIssue.hospital_id);
      const item = await InventoryItem.findByPk(stockIssue.item_id);
      
      res.json({ 
        success: true, 
        data: {
          ...stockIssue.toJSON(),
          department: department ? { id: department.id, department_name: department.department_name } : null,
          issuedBy: user ? { id: user.id, username: user.username } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          item: item ? { item_id: item.item_id, item_name: item.item_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateStockIssue(req, res) {
    try {
      const { is_active, ...updateData } = req.body;
      
      if (is_active === 0 || is_active === false) {
        const [updated] = await StockIssue.update(
          { is_active: false },
          { where: { issue_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Stock issue not found' });
        }
        const deactivatedIssue = await StockIssue.findByPk(req.params.id);
        return res.json({ 
          success: true, 
          message: 'Stock issue deactivated successfully', 
          data: deactivatedIssue
        });
      }
      
      const [updated] = await StockIssue.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { issue_id: req.params.id } }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Stock issue not found' });
      }
      const updatedIssue = await StockIssue.findByPk(req.params.id);
      const department = await Department.findByPk(updatedIssue.department_id);
      const user = await User.findByPk(updatedIssue.issued_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(updatedIssue.hospital_id);
      const item = await InventoryItem.findByPk(updatedIssue.item_id);
      
      res.json({ 
        success: true, 
        data: {
          ...updatedIssue.toJSON(),
          department: department ? { id: department.id, department_name: department.department_name } : null,
          issuedBy: user ? { id: user.id, username: user.username } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          item: item ? { item_id: item.item_id, item_name: item.item_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteStockIssue(req, res) {
    try {
      const deleted = await StockIssue.destroy({
        where: { issue_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Stock issue not found' });
      }
      res.json({ success: true, message: 'Stock issue permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = StockIssueController;
