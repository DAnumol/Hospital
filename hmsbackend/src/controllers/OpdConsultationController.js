const { OpdConsultation, Hospital, Doctor, Patient ,OpdVisit} = require('../models');

class OpdConsultationController {
  static async createConsultation(req, res) {
    try {
      const { visit_id, patient_id, doctor_id, chief_complaints, clinical_notes, diagnosis_code, treatment_plan, follow_up_date, consultation_date, hospital_id } = req.body;
      
      if (!visit_id || !patient_id || !doctor_id || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'visit_id, patient_id, doctor_id, and hospital_id are required' 
        });
      }

      const consultation = await OpdConsultation.create({ 
        visit_id, 
        patient_id,
        doctor_id, 
        chief_complaints, 
        clinical_notes, 
        diagnosis_code, 
        treatment_plan, 
        follow_up_date, 
        consultation_date,
        hospital_id 
      });
      
      const hospital = await Hospital.findByPk(hospital_id);
      const doctor = await Doctor.findByPk(doctor_id);
      const patient = await Patient.findByPk(patient_id);
       const visit = await OpdVisit.findByPk(visit_id);

      res.status(201).json({ 
        success: true, 
        message: 'Consultation created successfully',
        data: {
          ...consultation.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
       visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllConsultations(req, res) {
    try {
      const consultations = await OpdConsultation.findAll({
        where: { is_active: true }
      });
      
      const consultationsWithDetails = await Promise.all(
        consultations.map(async (consultation) => {
          const hospital = await Hospital.findByPk(consultation.hospital_id);
          const doctor = await Doctor.findByPk(consultation.doctor_id);
          const patient = await Patient.findByPk(consultation.patient_id);
            const visit = await OpdVisit.findByPk(consultation.visit_id);
          return {
            ...consultation.toJSON(),
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
             visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
          };
        })
      );
      
      res.json({ success: true, data: consultationsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getConsultationById(req, res) {
    try {
      const consultation = await OpdConsultation.findByPk(req.params.id);
      if (!consultation) {
        return res.status(404).json({ success: false, message: 'Consultation not found' });
      }
      
      const hospital = await Hospital.findByPk(consultation.hospital_id);
      const doctor = await Doctor.findByPk(consultation.doctor_id);
      const patient = await Patient.findByPk(consultation.patient_id);
      const visit = await OpdVisit.findByPk(consultation.visit_id);
      res.json({ 
        success: true, 
        data: {
          ...consultation.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
           visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateConsultation(req, res) {
    try {
      const { is_active, ...updateData } = req.body;
      
      if (is_active === 0 || is_active === false) {
        const [updated] = await OpdConsultation.update(
          { is_active: false },
          { where: { consultation_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Consultation not found' });
        }
        const deactivatedConsultation = await OpdConsultation.findByPk(req.params.id);
        const hospital = await Hospital.findByPk(deactivatedConsultation.hospital_id);
        const doctor = await Doctor.findByPk(deactivatedConsultation.doctor_id);
        const patient = await Patient.findByPk(deactivatedConsultation.patient_id);
        const visit = await OpdVisit.findByPk(deactivatedConsultation.visit_id);
        return res.json({ 
          success: true, 
          message: 'Consultation deactivated successfully', 
          data: {
            ...deactivatedConsultation.toJSON(),
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
             visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
          }
        });
      }
      
      const [updated] = await OpdConsultation.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { consultation_id: req.params.id } }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Consultation not found' });
      }
      const updatedConsultation = await OpdConsultation.findByPk(req.params.id);
      const hospital = await Hospital.findByPk(updatedConsultation.hospital_id);
      const doctor = await Doctor.findByPk(updatedConsultation.doctor_id);
      const patient = await Patient.findByPk(updatedConsultation.patient_id);
      const visit = await OpdVisit.findByPk(updatedConsultation.visit_id);
      
      res.json({ 
        success: true, 
        data: {
          ...updatedConsultation.toJSON(),
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          doctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
           visit: visit ? { visit_id: visit.visit_id, visit_date: visit.visit_date, token_number: visit.token_number } : null,
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteConsultation(req, res) {
    try {
      const deleted = await OpdConsultation.destroy({
        where: { consultation_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Consultation not found' });
      }
      res.json({ success: true, message: 'Consultation permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = OpdConsultationController;
