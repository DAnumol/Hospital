const { PharmacySale, Patient, OpdPrescription, User, Hospital } = require('../models');

class PharmacySaleController {
  static async createSale(req, res) {
    try {
      const { patient_id, uhid, visit_type, visit_id, prescription_id, sale_date, total_amount, discount_amount, tax_amount, net_amount, payment_mode, dispensed_by, hospital_id } = req.body;
      
      if (!hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'hospital_id is required' 
        });
      }

      const sale = await PharmacySale.create({ 
        patient_id,
        uhid,
        visit_type: visit_type || 'Walk-in',
        visit_id,
        prescription_id,
        sale_date: sale_date || new Date(),
        total_amount,
        discount_amount: discount_amount || 0,
        tax_amount,
        net_amount,
        payment_mode,
        dispensed_by,
        hospital_id
      });

      const patient = patient_id ? await Patient.findByPk(patient_id) : null;
      const prescription = prescription_id ? await OpdPrescription.findByPk(prescription_id) : null;
      const user = dispensed_by ? await User.findByPk(dispensed_by) : null;
      const hospital = await Hospital.findByPk(hospital_id);

      res.status(201).json({ 
        success: true, 
        message: 'Sale created successfully',
        data: {
          ...sale.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          prescription: prescription ? { prescription_id: prescription.prescription_id, medicine_name: prescription.medicine_name } : null,
          dispensedBy: user ? { id: user.id, name: user.name, email: user.email } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllSales(req, res) {
    try {
      const { patient_id, visit_type, prescription_id, payment_mode } = req.query;
      const where = { is_active: true };
      
      if (patient_id) where.patient_id = patient_id;
      if (visit_type) where.visit_type = visit_type;
      if (prescription_id) where.prescription_id = prescription_id;
      if (payment_mode) where.payment_mode = payment_mode;

      const sales = await PharmacySale.findAll({ where });

      const salesWithDetails = await Promise.all(
        sales.map(async (sale) => {
          const patient = sale.patient_id ? await Patient.findByPk(sale.patient_id) : null;
          const prescription = sale.prescription_id ? await OpdPrescription.findByPk(sale.prescription_id) : null;
          const user = sale.dispensed_by ? await User.findByPk(sale.dispensed_by) : null;
          const hospital = await Hospital.findByPk(sale.hospital_id);
          
          return {
            ...sale.toJSON(),
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
            prescription: prescription ? { prescription_id: prescription.prescription_id, medicine_name: prescription.medicine_name } : null,
            dispensedBy: user ? { id: user.id, username: user.username, email: user.email } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: salesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getSaleById(req, res) {
    try {
      const sale = await PharmacySale.findByPk(req.params.id);
      
      if (!sale) {
        return res.status(404).json({ success: false, message: 'Sale not found' });
      }

      const patient = sale.patient_id ? await Patient.findByPk(sale.patient_id) : null;
      const prescription = sale.prescription_id ? await OpdPrescription.findByPk(sale.prescription_id) : null;
      const user = sale.dispensed_by ? await User.findByPk(sale.dispensed_by) : null;
      const hospital = await Hospital.findByPk(sale.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...sale.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          prescription: prescription ? { prescription_id: prescription.prescription_id, medicine_name: prescription.medicine_name } : null,
          dispensedBy: user ? { id: user.id, username: user.username, email: user.email } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateSale(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await PharmacySale.update(
          { is_active: false },
          { where: { sale_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Sale not found' });
        }
        const deactivatedSale = await PharmacySale.findByPk(req.params.id);
        return res.json({ success: true, message: 'Sale deactivated successfully', data: deactivatedSale });
      }

      const [updated] = await PharmacySale.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { sale_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Sale not found' });
      }

      const updatedSale = await PharmacySale.findByPk(req.params.id);
      const patient = updatedSale.patient_id ? await Patient.findByPk(updatedSale.patient_id) : null;
      const prescription = updatedSale.prescription_id ? await OpdPrescription.findByPk(updatedSale.prescription_id) : null;
      const user = updatedSale.dispensed_by ? await User.findByPk(updatedSale.dispensed_by) : null;
      const hospital = await Hospital.findByPk(updatedSale.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...updatedSale.toJSON(),
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          prescription: prescription ? { prescription_id: prescription.prescription_id, medicine_name: prescription.medicine_name } : null,
          dispensedBy: user ? { id: user.id, username: user.username, email: user.email } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteSale(req, res) {
    try {
      const deleted = await PharmacySale.destroy({
        where: { sale_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Sale not found' });
      }

      res.json({ success: true, message: 'Sale permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = PharmacySaleController;
