const { Patient, Hospital } = require('../models');
 
class PatientController {
  static async createPatient(req, res) {
    try {
      console.log('Received data:', req.body);
     
      if (!req.body.first_name || !req.body.last_name || !req.body.hospital_id) {
        return res.status(400).json({
          success: false,
          message: 'First name, last name, and hospital_id are required'
        });
      }

      // Generate UHID if not provided
      if (!req.body.uhid) {
        const patientCount = await Patient.count();
        req.body.uhid = `UHID-2025-${String(patientCount + 1).padStart(5, '0')}`;
      }
 
      const patient = await Patient.create(req.body);
      const hospital = await Hospital.findByPk(req.body.hospital_id);
      
      res.status(201).json({ 
        success: true, 
        message: 'Patient registered successfully',
        data: {
          ...patient.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      console.error('Full error:', error);
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          details: error.errors.map(e => `${e.path}: ${e.message}`)
        });
      }
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
          success: false,
          message: 'Duplicate value',
          details: error.errors.map(e => `${e.path}: ${e.value} already exists`)
        });
      }
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async getAllPatients(req, res) {
    try {
      const patients = await Patient.findAll();
      
      const patientsWithHospital = await Promise.all(
        patients.map(async (patient) => {
          const hospital = await Hospital.findByPk(patient.hospital_id);
          return {
            ...patient.toJSON(),
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );
      
      res.json({ success: true, data: patientsWithHospital });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async getPatientById(req, res) {
    try {
      const patient = await Patient.findByPk(req.params.id);
      if (!patient) {
        return res.status(404).json({ success: false, message: 'Patient not found' });
      }
      
      const hospital = await Hospital.findByPk(patient.hospital_id);
      
      res.json({ 
        success: true, 
        data: {
          ...patient.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async updatePatient(req, res) {
    try {
      // Try to find by patient_id first, then by UHID
      let patient;
      if (isNaN(req.params.id)) {
        // If id is not a number, search by UHID
        patient = await Patient.findOne({ where: { uhid: req.params.id } });
        if (!patient) {
          return res.status(404).json({ success: false, message: 'Patient not found' });
        }
        
        const [updated] = await Patient.update(req.body, {
          where: { uhid: req.params.id }
        });
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Patient not found' });
        }
        patient = await Patient.findOne({ where: { uhid: req.params.id } });
      } else {
        // If id is a number, search by patient_id
        const [updated] = await Patient.update(req.body, {
          where: { patient_id: req.params.id }
        });
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Patient not found' });
        }
        patient = await Patient.findByPk(req.params.id);
      }
      
      const hospital = await Hospital.findByPk(patient.hospital_id);
      
      res.json({ 
        success: true,
        message: 'Patient updated successfully',
        data: {
          ...patient.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      console.error('Update error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async deletePatient(req, res) {
    try {
      let deleted;
      if (isNaN(req.params.id)) {
        // Delete by UHID
        deleted = await Patient.destroy({
          where: { uhid: req.params.id }
        });
      } else {
        // Delete by patient_id
        deleted = await Patient.destroy({
          where: { patient_id: req.params.id }
        });
      }
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Patient not found' });
      }
      res.json({ success: true, message: 'Patient deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
 
module.exports = PatientController;
 