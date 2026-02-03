const { Hospital } = require('../models');

class HospitalController {
  static async registerHospital(req, res) {
    try {
      const { hospitalName, licenseNumber, address, phone, hospitalEmail, hospitalType } = req.body;
      
      if (!hospitalName || !licenseNumber || !address || !phone || !hospitalEmail) {
        return res.status(400).json({ 
          success: false, 
          message: 'All fields are required' 
        });
      }

      const hospital = await Hospital.create({ 
        hospitalName, 
        licenseNumber, 
        address, 
        phone, 
        hospitalEmail, 
        hospitalType: hospitalType || 'general'
      });

      res.status(201).json({ 
        success: true, 
        message: 'Hospital registered successfully',
        data: hospital
      });
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ 
          success: false, 
          message: 'Hospital with this email or license number already exists' 
        });
      }
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllHospitals(req, res) {
    try {
      const hospitals = await Hospital.findAll({ where: { isActive: true } });
      res.json({ success: true, data: hospitals });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getHospitalById(req, res) {
    try {
      const hospital = await Hospital.findByPk(req.params.id);
      if (!hospital) {
        return res.status(404).json({ success: false, message: 'Hospital not found' });
      }
      res.json({ success: true, data: hospital });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateHospital(req, res) {
    try {
      const { isActive, ...updateData } = req.body;
      
      if (isActive === 0 || isActive === false) {
        const [updated] = await Hospital.update(
          { isActive: false },
          { where: { id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Hospital not found' });
        }
        const deactivatedHospital = await Hospital.findByPk(req.params.id);
        return res.json({ success: true, message: 'Hospital deactivated successfully', data: deactivatedHospital });
      }
      
      const [updated] = await Hospital.update(
        { ...updateData, isActive: isActive !== undefined ? isActive : true },
        { where: { id: req.params.id } }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Hospital not found' });
      }
      const updatedHospital = await Hospital.findByPk(req.params.id);
      res.json({ success: true, data: updatedHospital });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteHospital(req, res) {
    try {
      const deleted = await Hospital.destroy({
        where: { id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Hospital not found' });
      }
      res.json({ success: true, message: 'Hospital permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = HospitalController;