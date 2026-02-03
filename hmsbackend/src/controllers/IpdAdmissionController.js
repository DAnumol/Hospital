const { IpdAdmission, Patient, Doctor, Hospital, Department, Ward, Bed, User } = require('../models');

class IpdAdmissionController {
  static async createAdmission(req, res) {
    try {
      const { patient_id, uhid, admitting_doctor_id, department_id, ward_id, bed_id, room_number, bed_number, admission_date, admission_reason, provisional_diagnosis, admission_type, referred_by, advance_paid, status, admitted_by, hospital_id } = req.body;
      
      if (!patient_id || !admitting_doctor_id || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'Patient, admitting doctor, and hospital are required' 
        });
      }

      const admission = await IpdAdmission.create({ 
        patient_id,
        uhid,
        admitting_doctor_id,
        department_id,
        ward_id,
        bed_id,
        room_number,
        bed_number,
        admission_date: admission_date || new Date(),
        admission_reason,
        provisional_diagnosis,
        admission_type: admission_type || 'Planned',
        referred_by,
        advance_paid: advance_paid || 0,
        status: status || 'Admitted',
        admitted_by,
        hospital_id
      });

      const patient = await Patient.findByPk(patient_id);
      const doctor = await Doctor.findByPk(admitting_doctor_id);
      const hospital = await Hospital.findByPk(hospital_id);
      const department = department_id ? await Department.findByPk(department_id) : null;
      const ward = ward_id ? await Ward.findByPk(ward_id) : null;
      const bed = bed_id ? await Bed.findByPk(bed_id) : null;
      const admittedByUser = admitted_by ? await User.findByPk(admitted_by) : null;

      res.status(201).json({ 
        success: true, 
        message: 'Admission created successfully',
        data: {
          ...admission.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          admittingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          ward: ward ? { ward_id: ward.ward_id, ward_name: ward.ward_name, ward_type: ward.ward_type } : null,
          bed: bed ? { bed_id: bed.bed_id, bed_number: bed.bed_number, bed_type: bed.bed_type, status: bed.status } : null,
          admittedBy: admittedByUser ? { id: admittedByUser.id, name: admittedByUser.name, email: admittedByUser.email } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllAdmissions(req, res) {
    try {
      const admissions = await IpdAdmission.findAll({
        where: { is_active: true }
      });

      const admissionsWithDetails = await Promise.all(
        admissions.map(async (admission) => {
          const patient = await Patient.findByPk(admission.patient_id);
          const doctor = await Doctor.findByPk(admission.admitting_doctor_id);
          const hospital = await Hospital.findByPk(admission.hospital_id);
          const department = admission.department_id ? await Department.findByPk(admission.department_id) : null;
          const ward = admission.ward_id ? await Ward.findByPk(admission.ward_id) : null;
          const bed = admission.bed_id ? await Bed.findByPk(admission.bed_id) : null;
          const admittedByUser = admission.admitted_by ? await User.findByPk(admission.admitted_by) : null;
          
          return {
            ...admission.toJSON(),
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
            admittingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            department: department ? { id: department.id, department_name: department.department_name } : null,
            ward: ward ? { ward_id: ward.ward_id, ward_name: ward.ward_name, ward_type: ward.ward_type } : null,
            bed: bed ? { bed_id: bed.bed_id, bed_number: bed.bed_number, bed_type: bed.bed_type, status: bed.status } : null,
            admittedBy: admittedByUser ? { id: admittedByUser.id, name: admittedByUser.name, email: admittedByUser.email } : null
          };
        })
      );

      res.json({ success: true, data: admissionsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAdmissionById(req, res) {
    try {
      const admission = await IpdAdmission.findByPk(req.params.id);

      if (!admission) {
        return res.status(404).json({ success: false, message: 'Admission not found' });
      }

      const patient = await Patient.findByPk(admission.patient_id);
      const doctor = await Doctor.findByPk(admission.admitting_doctor_id);
      const hospital = await Hospital.findByPk(admission.hospital_id);
      const department = admission.department_id ? await Department.findByPk(admission.department_id) : null;
      const ward = admission.ward_id ? await Ward.findByPk(admission.ward_id) : null;
      const bed = admission.bed_id ? await Bed.findByPk(admission.bed_id) : null;
      const admittedByUser = admission.admitted_by ? await User.findByPk(admission.admitted_by) : null;

      res.json({ 
        success: true, 
        data: {
          ...admission.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          admittingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          ward: ward ? { ward_id: ward.ward_id, ward_name: ward.ward_name, ward_type: ward.ward_type } : null,
          bed: bed ? { bed_id: bed.bed_id, bed_number: bed.bed_number, bed_type: bed.bed_type, status: bed.status } : null,
          admittedBy: admittedByUser ? { id: admittedByUser.id, name: admittedByUser.name, email: admittedByUser.email } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateAdmission(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await IpdAdmission.update(
          { is_active: false },
          { where: { admission_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Admission not found' });
        }
        const deactivatedAdmission = await IpdAdmission.findByPk(req.params.id);
        return res.json({ success: true, message: 'Admission deactivated successfully', data: deactivatedAdmission });
      }

      const [updated] = await IpdAdmission.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { admission_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Admission not found' });
      }

      const updatedAdmission = await IpdAdmission.findByPk(req.params.id);
      const patient = await Patient.findByPk(updatedAdmission.patient_id);
      const doctor = await Doctor.findByPk(updatedAdmission.admitting_doctor_id);
      const hospital = await Hospital.findByPk(updatedAdmission.hospital_id);
      const department = updatedAdmission.department_id ? await Department.findByPk(updatedAdmission.department_id) : null;
      const ward = updatedAdmission.ward_id ? await Ward.findByPk(updatedAdmission.ward_id) : null;
      const bed = updatedAdmission.bed_id ? await Bed.findByPk(updatedAdmission.bed_id) : null;
      const admittedByUser = updatedAdmission.admitted_by ? await User.findByPk(updatedAdmission.admitted_by) : null;

      res.json({ 
        success: true, 
        data: {
          ...updatedAdmission.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          admittingDoctor: doctor ? { id: doctor.id, name: doctor.name, specialization: doctor.specialization } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          department: department ? { id: department.id, department_name: department.department_name } : null,
          ward: ward ? { ward_id: ward.ward_id, ward_name: ward.ward_name, ward_type: ward.ward_type } : null,
          bed: bed ? { bed_id: bed.bed_id, bed_number: bed.bed_number, bed_type: bed.bed_type, status: bed.status } : null,
          admittedBy: admittedByUser ? { id: admittedByUser.id, name: admittedByUser.name, email: admittedByUser.email } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteAdmission(req, res) {
    try {
      const deleted = await IpdAdmission.destroy({
        where: { admission_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Admission not found' });
      }

      res.json({ success: true, message: 'Admission permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = IpdAdmissionController;
