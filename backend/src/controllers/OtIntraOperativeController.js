const { OtIntraOperative, OtBooking, Patient, User, Doctor } = require('../models');
 
class OtIntraOperativeController {
  static async createOtIntraOperative(req, res) {
    try {
      if (!req.body.booking_id) {
        return res.status(400).json({
          success: false,
          message: 'Booking ID is required'
        });
      }
      if (!req.body.patient_id) {
        return res.status(400).json({
          success: false,
          message: 'Patient ID is required'
        });
      }
 
      const otIntraOperative = await OtIntraOperative.create(req.body);
      const otBooking = await OtBooking.findByPk(req.body.booking_id);
      const patient = await Patient.findByPk(req.body.patient_id);
      const recordedBy = await User.findByPk(req.body.recorded_by);
      const surgeon = await Doctor.findByPk(req.body.surgeon_id);
     
      res.status(201).json({
        success: true,
        data: {
          ...otIntraOperative.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null,
          surgeon: surgeon ? { id: surgeon.id, first_name: surgeon.first_name, last_name: surgeon.last_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async getAllOtIntraOperatives(req, res) {
    try {
      const otIntraOperatives = await OtIntraOperative.findAll();
     
      const intraOperativesWithDetails = await Promise.all(
        otIntraOperatives.map(async (intraOp) => {
          const otBooking = await OtBooking.findByPk(intraOp.booking_id);
          const patient = await Patient.findByPk(intraOp.patient_id);
          const recordedBy = await User.findByPk(intraOp.recorded_by);
          const surgeon = await Doctor.findByPk(intraOp.surgeon_id);
          return {
            ...intraOp.toJSON(),
            otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
            recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null,
            surgeon: surgeon ? { id: surgeon.id, first_name: surgeon.first_name, last_name: surgeon.last_name } : null
          };
        })
      );
     
      res.json({ success: true, data: intraOperativesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async getOtIntraOperativeById(req, res) {
    try {
      const otIntraOperative = await OtIntraOperative.findByPk(req.params.id);
      if (!otIntraOperative) {
        return res.status(404).json({ success: false, message: 'OT intra-operative record not found' });
      }
     
      const otBooking = await OtBooking.findByPk(otIntraOperative.booking_id);
      const patient = await Patient.findByPk(otIntraOperative.patient_id);
      const recordedBy = await User.findByPk(otIntraOperative.recorded_by);
      const surgeon = await Doctor.findByPk(otIntraOperative.surgeon_id);
     
      res.json({
        success: true,
        data: {
          ...otIntraOperative.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null,
          surgeon: surgeon ? { id: surgeon.id, first_name: surgeon.first_name, last_name: surgeon.last_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async updateOtIntraOperative(req, res) {
    try {
      const [updated] = await OtIntraOperative.update(req.body, {
        where: { intra_op_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'OT intra-operative record not found' });
      }
      const updatedIntraOp = await OtIntraOperative.findByPk(req.params.id);
      const otBooking = await OtBooking.findByPk(updatedIntraOp.booking_id);
      const patient = await Patient.findByPk(updatedIntraOp.patient_id);
      const recordedBy = await User.findByPk(updatedIntraOp.recorded_by);
      const surgeon = await Doctor.findByPk(updatedIntraOp.surgeon_id);
     
      res.json({
        success: true,
        data: {
          ...updatedIntraOp.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null,
          surgeon: surgeon ? { id: surgeon.id, first_name: surgeon.first_name, last_name: surgeon.last_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
 
  static async deleteOtIntraOperative(req, res) {
    try {
      const deleted = await OtIntraOperative.destroy({
        where: { intra_op_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'OT intra-operative record not found' });
      }
      res.json({ success: true, message: 'OT intra-operative record deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
 
module.exports = OtIntraOperativeController;
 