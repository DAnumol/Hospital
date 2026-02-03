const { OpdVital, OpdVisit, Hospital } = require('../models');

class OpdVitalController {
  static async createVital(req, res) {
    try {
      const { visit_id, blood_pressure, pulse_rate, temperature, respiratory_rate, spo2, weight, height, hospital_id, recorded_at } = req.body;
      
      if (!visit_id || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'Visit and hospital are required' 
        });
      }

      const vital = await OpdVital.create({ 
        visit_id,
        blood_pressure,
        pulse_rate,
        temperature,
        respiratory_rate,
        spo2,
        weight,
        height,
        hospital_id,
        recorded_at: recorded_at || new Date()
      });

      const visit = await OpdVisit.findByPk(visit_id);
      const hospital = await Hospital.findByPk(hospital_id);

      res.status(201).json({ 
        success: true, 
        message: 'Vitals recorded successfully',
        data: {
          ...vital.toJSON(),
          visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllVitals(req, res) {
    try {
      const vitals = await OpdVital.findAll({
        where: { is_active: true }
      });

      const vitalsWithDetails = await Promise.all(
        vitals.map(async (vital) => {
          const visit = await OpdVisit.findByPk(vital.visit_id);
          const hospital = await Hospital.findByPk(vital.hospital_id);
          
          return {
            ...vital.toJSON(),
            visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: vitalsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getVitalById(req, res) {
    try {
      const vital = await OpdVital.findByPk(req.params.id);

      if (!vital) {
        return res.status(404).json({ success: false, message: 'Vitals not found' });
      }

      const visit = await OpdVisit.findByPk(vital.visit_id);
      const hospital = await Hospital.findByPk(vital.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...vital.toJSON(),
          visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateVital(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await OpdVital.update(
          { is_active: false },
          { where: { vitals_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Vitals not found' });
        }
        const deactivatedVital = await OpdVital.findByPk(req.params.id);
        return res.json({ success: true, message: 'Vitals deactivated successfully', data: deactivatedVital });
      }

      const [updated] = await OpdVital.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { vitals_id: req.params.id }, individualHooks: true }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Vitals not found' });
      }

      const updatedVital = await OpdVital.findByPk(req.params.id);
      const visit = await OpdVisit.findByPk(updatedVital.visit_id);
      const hospital = await Hospital.findByPk(updatedVital.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...updatedVital.toJSON(),
          visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteVital(req, res) {
    try {
      const deleted = await OpdVital.destroy({
        where: { vitals_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Vitals not found' });
      }

      res.json({ success: true, message: 'Vitals permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = OpdVitalController;
