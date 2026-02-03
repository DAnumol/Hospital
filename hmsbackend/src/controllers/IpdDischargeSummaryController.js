const { IpdDischargeSummary, IpdAdmission, Patient, Doctor, User, Hospital } = require('../models');

class IpdDischargeSummaryController {
  static async createDischargeSummary(req, res) {
    try {
      const { admission_id, patient_id, discharge_date, discharge_type, final_diagnosis, procedures_performed, clinical_summary, discharge_medications, follow_up_instructions, follow_up_date, diet_advice, activity_restrictions, discharged_by, discharge_summary_by, hospital_id } = req.body;
      
      if (!admission_id || !patient_id || !discharge_type || !discharged_by || !discharge_summary_by || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'admission_id, patient_id, discharge_type, discharged_by, discharge_summary_by, and hospital_id are required' 
        });
      }

      const dischargeSummary = await IpdDischargeSummary.create({ 
        admission_id,
        patient_id,
        discharge_date: discharge_date || new Date(),
        discharge_type,
        final_diagnosis,
        procedures_performed,
        clinical_summary,
        discharge_medications,
        follow_up_instructions,
        follow_up_date,
        diet_advice,
        activity_restrictions,
        discharged_by,
        discharge_summary_by,
        hospital_id
      });

      const admission = await IpdAdmission.findByPk(admission_id);
      const patient = await Patient.findByPk(patient_id);
      const doctor = await Doctor.findByPk(discharged_by);
      const user = await User.findByPk(discharge_summary_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(hospital_id);

      res.status(201).json({ 
        success: true, 
        message: 'Discharge summary created successfully',
        data: {
          ...dischargeSummary.toJSON(),
          admission: admission ? { admission_id: admission.admission_id, status: admission.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          dischargingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          summaryPreparedBy: user ? { id: user.id, name: user.name } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllDischargeSummaries(req, res) {
    try {
      const summaries = await IpdDischargeSummary.findAll({
        where: { is_active: true }
      });

      const summariesWithDetails = await Promise.all(
        summaries.map(async (summary) => {
          const admission = await IpdAdmission.findByPk(summary.admission_id);
          const patient = await Patient.findByPk(summary.patient_id);
          const doctor = await Doctor.findByPk(summary.discharged_by);
          const user = await User.findByPk(summary.discharge_summary_by, { attributes: { exclude: ['password'] } });
          const hospital = await Hospital.findByPk(summary.hospital_id);
          
          return {
            ...summary.toJSON(),
            admission: admission ? { admission_id: admission.admission_id, status: admission.status } : null,
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
            dischargingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            summaryPreparedBy: user ? { id: user.id, username: user.username } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: summariesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getDischargeSummaryById(req, res) {
    try {
      const summary = await IpdDischargeSummary.findByPk(req.params.id);

      if (!summary) {
        return res.status(404).json({ success: false, message: 'Discharge summary not found' });
      }

      const admission = await IpdAdmission.findByPk(summary.admission_id);
      const patient = await Patient.findByPk(summary.patient_id);
      const doctor = await Doctor.findByPk(summary.discharged_by);
      const user = await User.findByPk(summary.discharge_summary_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(summary.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...summary.toJSON(),
          admission: admission ? { admission_id: admission.admission_id, status: admission.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          dischargingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          summaryPreparedBy: user ? { id: user.id, username: user.username } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateDischargeSummary(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await IpdDischargeSummary.update(
          { is_active: false },
          { where: { discharge_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Discharge summary not found' });
        }
        const deactivatedSummary = await IpdDischargeSummary.findByPk(req.params.id);
        return res.json({ success: true, message: 'Discharge summary deactivated successfully', data: deactivatedSummary });
      }

      const [updated] = await IpdDischargeSummary.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { discharge_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Discharge summary not found' });
      }

      const updatedSummary = await IpdDischargeSummary.findByPk(req.params.id);
      const admission = await IpdAdmission.findByPk(updatedSummary.admission_id);
      const patient = await Patient.findByPk(updatedSummary.patient_id);
      const doctor = await Doctor.findByPk(updatedSummary.discharged_by);
      const user = await User.findByPk(updatedSummary.discharge_summary_by, { attributes: { exclude: ['password'] } });
      const hospital = await Hospital.findByPk(updatedSummary.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...updatedSummary.toJSON(),
          admission: admission ? { admission_id: admission.admission_id, status: admission.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          dischargingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          summaryPreparedBy: user ? { id: user.id, username: user.username } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteDischargeSummary(req, res) {
    try {
      const deleted = await IpdDischargeSummary.destroy({
        where: { discharge_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Discharge summary not found' });
      }

      res.json({ success: true, message: 'Discharge summary permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = IpdDischargeSummaryController;
