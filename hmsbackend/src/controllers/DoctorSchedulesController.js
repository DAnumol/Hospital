const { DoctorSchedules, Doctor } = require('../models');

class DoctorSchedulesController {
  static async createDoctorSchedule(req, res) {
    try {
      if (!req.body.doctor_id) {
        return res.status(400).json({
          success: false,
          message: 'Doctor ID is required'
        });
      }
      if (!req.body.day_of_week) {
        return res.status(400).json({
          success: false,
          message: 'Day of week is required'
        });
      }

      const doctorSchedule = await DoctorSchedules.create(req.body);
      const doctor = await Doctor.findByPk(req.body.doctor_id);
     
      res.status(201).json({
        success: true,
        data: {
          ...doctorSchedule.toJSON(),
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllDoctorSchedules(req, res) {
    try {
      const doctorSchedules = await DoctorSchedules.findAll();
     
      const schedulesWithDetails = await Promise.all(
        doctorSchedules.map(async (schedule) => {
          const doctor = await Doctor.findByPk(schedule.doctor_id);
          return {
            ...schedule.toJSON(),
            doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null
          };
        })
      );
     
      res.json({ success: true, data: schedulesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getDoctorScheduleById(req, res) {
    try {
      const doctorSchedule = await DoctorSchedules.findByPk(req.params.id);
      if (!doctorSchedule) {
        return res.status(404).json({ success: false, message: 'Doctor schedule not found' });
      }
     
      const doctor = await Doctor.findByPk(doctorSchedule.doctor_id);
     
      res.json({
        success: true,
        data: {
          ...doctorSchedule.toJSON(),
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateDoctorSchedule(req, res) {
    try {
      const [updated] = await DoctorSchedules.update(req.body, {
        where: { schedule_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Doctor schedule not found' });
      }
      const updatedSchedule = await DoctorSchedules.findByPk(req.params.id);
      const doctor = await Doctor.findByPk(updatedSchedule.doctor_id);
     
      res.json({
        success: true,
        data: {
          ...updatedSchedule.toJSON(),
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteDoctorSchedule(req, res) {
    try {
      const deleted = await DoctorSchedules.destroy({
        where: { schedule_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Doctor schedule not found' });
      }
      res.json({ success: true, message: 'Doctor schedule deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = DoctorSchedulesController;