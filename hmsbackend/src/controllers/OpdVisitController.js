const { OpdVisit, OpdAppointment, Patient, Doctor, Department, Hospital } = require('../models');

class OpdVisitController {
  static async createVisit(req, res) {
    try {
      const { appointment_id, patient_id, doctor_id, department_id, visit_date, token_number, visit_type, hospital_id } = req.body;
      
      if (!patient_id || !visit_date || !token_number || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'Patient, visit date, token number, and hospital are required' 
        });
      }

      const patient = await Patient.findByPk(patient_id);
      const visit = await OpdVisit.create({ 
        appointment_id: appointment_id || null,
        patient_id,
        uhid: patient?.uhid || null,
        doctor_id: doctor_id || null,
        department_id: department_id || null,
        visit_date,
        token_number,
        visit_type: visit_type || 'Walk-in',
        status: 'Checked-in',
        checked_in_at: new Date(),
        hospital_id
      });

      const doctor = doctor_id ? await Doctor.findByPk(doctor_id) : null;
      const department = department_id ? await Department.findByPk(department_id) : null;
      const hospital = await Hospital.findByPk(hospital_id);
      let appointment = null;
      if (appointment_id) {
        appointment = await OpdAppointment.findByPk(appointment_id);
      }

      res.status(201).json({ 
        success: true, 
        message: 'Visit created successfully',
        data: {
          ...visit.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          appointment: appointment ? { appointment_id: appointment.appointment_id, appointment_date: appointment.appointment_date } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllVisits(req, res) {
    try {
      const visits = await OpdVisit.findAll({
        where: { is_active: true }
      });

      const visitsWithDetails = await Promise.all(
        visits.map(async (visit) => {
          const patient = await Patient.findByPk(visit.patient_id);
          const doctor = visit.doctor_id ? await Doctor.findByPk(visit.doctor_id) : null;
          const department = visit.department_id ? await Department.findByPk(visit.department_id) : null;
          const hospital = await Hospital.findByPk(visit.hospital_id);
          let appointment = null;
          if (visit.appointment_id) {
            appointment = await OpdAppointment.findByPk(visit.appointment_id);
          }
          
          return {
            ...visit.toJSON(),
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
            doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            department: department ? { id: department.id, department_name: department.department_name } : null,
            appointment: appointment ? { appointment_id: appointment.appointment_id, appointment_date: appointment.appointment_date } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: visitsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getVisitById(req, res) {
    try {
      const visit = await OpdVisit.findByPk(req.params.id);

      if (!visit) {
        return res.status(404).json({ success: false, message: 'Visit not found' });
      }

      const patient = await Patient.findByPk(visit.patient_id);
      const doctor = visit.doctor_id ? await Doctor.findByPk(visit.doctor_id) : null;
      const department = visit.department_id ? await Department.findByPk(visit.department_id) : null;
      const hospital = await Hospital.findByPk(visit.hospital_id);
      let appointment = null;
      if (visit.appointment_id) {
        appointment = await OpdAppointment.findByPk(visit.appointment_id);
      }

      res.json({ 
        success: true, 
        data: {
          ...visit.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          appointment: appointment ? { appointment_id: appointment.appointment_id, appointment_date: appointment.appointment_date } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateVisit(req, res) {
    try {
      const { is_active, status, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await OpdVisit.update(
          { is_active: false },
          { where: { visit_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Visit not found' });
        }
        const deactivatedVisit = await OpdVisit.findByPk(req.params.id);
        return res.json({ success: true, message: 'Visit deactivated successfully', data: deactivatedVisit });
      }

      const updateFields = { ...updateData };
      if (status) {
        updateFields.status = status;
        if (status === 'In-consultation' && !updateData.consultation_start) {
          updateFields.consultation_start = new Date();
        }
        if (status === 'Completed' && !updateData.consultation_end) {
          updateFields.consultation_end = new Date();
        }
      }

      const [updated] = await OpdVisit.update(
        updateFields,
        { where: { visit_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Visit not found' });
      }

      const updatedVisit = await OpdVisit.findByPk(req.params.id);
      const patient = await Patient.findByPk(updatedVisit.patient_id);
      const doctor = updatedVisit.doctor_id ? await Doctor.findByPk(updatedVisit.doctor_id) : null;
      const department = updatedVisit.department_id ? await Department.findByPk(updatedVisit.department_id) : null;
      const hospital = await Hospital.findByPk(updatedVisit.hospital_id);
      let appointment = null;
      if (updatedVisit.appointment_id) {
        appointment = await OpdAppointment.findByPk(updatedVisit.appointment_id);
      }

      res.json({ 
        success: true, 
        data: {
          ...updatedVisit.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          appointment: appointment ? { appointment_id: appointment.appointment_id, appointment_date: appointment.appointment_date } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteVisit(req, res) {
    try {
      const deleted = await OpdVisit.destroy({
        where: { visit_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Visit not found' });
      }

      res.json({ success: true, message: 'Visit permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = OpdVisitController;
