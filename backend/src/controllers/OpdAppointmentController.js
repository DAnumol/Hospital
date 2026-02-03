const { OpdAppointment, Patient, Doctor, Department, Hospital } = require('../models');

class OpdAppointmentController {
  static async createAppointment(req, res) {
    try {
      const { patient_id, doctor_id, department_id, hospital_id, appointment_date, appointment_time, visit_type } = req.body;
      
      if (!patient_id || !doctor_id || !department_id || !hospital_id || !appointment_date || !appointment_time) {
        return res.status(400).json({ 
          success: false, 
          message: 'Patient, doctor, department, hospital, date, and time are required' 
        });
      }

      const appointment = await OpdAppointment.create({ 
        patient_id,
        doctor_id,
        department_id,
        hospital_id,
        appointment_date,
        appointment_time,
        visit_type: visit_type || 'New'
      });

      const patient = await Patient.findByPk(patient_id);
      const doctor = await Doctor.findByPk(doctor_id);
      const department = await Department.findByPk(department_id);
      const hospital = await Hospital.findByPk(hospital_id);

      res.status(201).json({ 
        success: true, 
        message: 'Appointment created successfully',
        data: {
          ...appointment.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllAppointments(req, res) {
    try {
      const appointments = await OpdAppointment.findAll({
        where: { is_active: true }
      });

      const appointmentsWithDetails = await Promise.all(
        appointments.map(async (appointment) => {
          const patient = await Patient.findByPk(appointment.patient_id);
          const doctor = await Doctor.findByPk(appointment.doctor_id);
          const department = await Department.findByPk(appointment.department_id);
          const hospital = await Hospital.findByPk(appointment.hospital_id);
          
          return {
            ...appointment.toJSON(),
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
            doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            department: department ? { id: department.id, department_name: department.department_name } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: appointmentsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAppointmentById(req, res) {
    try {
      const appointment = await OpdAppointment.findByPk(req.params.id);

      if (!appointment) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
      }

      const patient = await Patient.findByPk(appointment.patient_id);
      const doctor = await Doctor.findByPk(appointment.doctor_id);
      const department = await Department.findByPk(appointment.department_id);
      const hospital = await Hospital.findByPk(appointment.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...appointment.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateAppointment(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await OpdAppointment.update(
          { is_active: false },
          { where: { appointment_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Appointment not found' });
        }
        const deactivatedAppointment = await OpdAppointment.findByPk(req.params.id);
        return res.json({ success: true, message: 'Appointment cancelled successfully', data: deactivatedAppointment });
      }

      const [updated] = await OpdAppointment.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { appointment_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
      }

      const updatedAppointment = await OpdAppointment.findByPk(req.params.id);
      const patient = await Patient.findByPk(updatedAppointment.patient_id);
      const doctor = await Doctor.findByPk(updatedAppointment.doctor_id);
      const department = await Department.findByPk(updatedAppointment.department_id);
      const hospital = await Hospital.findByPk(updatedAppointment.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...updatedAppointment.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteAppointment(req, res) {
    try {
      const deleted = await OpdAppointment.destroy({
        where: { appointment_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
      }

      res.json({ success: true, message: 'Appointment permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const [updated] = await OpdAppointment.update(
        { status },
        { where: { appointment_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
      }

      const updatedAppointment = await OpdAppointment.findByPk(req.params.id);
      res.json({ success: true, data: updatedAppointment });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = OpdAppointmentController;
