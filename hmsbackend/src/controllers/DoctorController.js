const { Doctor, Hospital } = require('../models');

class DoctorController {
  static async getAllDoctors(req, res) {
    try {
      const doctors = await Doctor.findAll({
        where: { is_active: true }
      });
      
      const doctorsWithHospital = await Promise.all(
        doctors.map(async (doctor) => {
          const hospital = await Hospital.findByPk(doctor.hospital_id);
          return {
            ...doctor.toJSON(),
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );
      
      res.json({ success: true, data: doctorsWithHospital });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getDoctorById(req, res) {
    try {
      const doctor = await Doctor.findByPk(req.params.id);
      if (!doctor) {
        return res.status(404).json({ success: false, message: 'Doctor not found' });
      }
      
      const hospital = await Hospital.findByPk(doctor.hospital_id);
      
      res.json({ 
        success: true, 
        data: {
          ...doctor.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async createDoctor(req, res) {
    try {
      console.log('Doctor request body:', req.body);
      const { name, specialization, email, phone, experience, schedule, hospital_id,registration_number } = req.body;
      
      if (!name || !specialization || !email || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'Name, specialization, email, and hospital_id are required' 
        });
      }

      const doctor = await Doctor.create({ 
        name, 
        specialization, 
        email, 
        phone, 
        experience, 
        schedule,
        registration_number, 
        hospital_id 
      });
      
      console.log('Doctor created:', doctor.toJSON());
      
      const hospital = await Hospital.findByPk(hospital_id);
      
      res.status(201).json({ 
        success: true, 
        message: 'Doctor created successfully',
        data: {
          ...doctor.toJSON(),
          hospital: hospital ? {
            id: hospital.id,
            hospitalName: hospital.hospitalName
          } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateDoctor(req, res) {
    try {
      const { is_active, ...updateData } = req.body;
      
      if (is_active === 0 || is_active === false) {
        const [updated] = await Doctor.update(
          { is_active: false },
          { where: { id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Doctor not found' });
        }
        const deactivatedDoctor = await Doctor.findByPk(req.params.id);
        const hospital = await Hospital.findByPk(deactivatedDoctor.hospital_id);
        return res.json({ 
          success: true, 
          message: 'Doctor deactivated successfully', 
          data: {
            ...deactivatedDoctor.toJSON(),
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          }
        });
      }
      
      const [updated] = await Doctor.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { id: req.params.id } }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Doctor not found' });
      }
      const updatedDoctor = await Doctor.findByPk(req.params.id);
      const hospital = await Hospital.findByPk(updatedDoctor.hospital_id);
      res.json({ 
        success: true, 
        data: {
          ...updatedDoctor.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteDoctor(req, res) {
    try {
      const deleted = await Doctor.destroy({
        where: { id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Doctor not found' });
      }
      res.json({ success: true, message: 'Doctor permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = DoctorController;