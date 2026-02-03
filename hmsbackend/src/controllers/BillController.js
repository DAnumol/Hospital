const { Bill, BillingEpisode, Patient, Hospital, User } = require('../models');

class BillController {
  static async create(req, res) {
    try {
      const { episode_id, patient_id, bill_type, generated_by, hospital_id, gross_amount, discount_amount, tax_amount, advance_adjusted, paid_amount, ...otherData } = req.body;
      
      if (!episode_id || !patient_id || !bill_type || !generated_by || !hospital_id || gross_amount === undefined) {
        return res.status(400).json({ 
          success: false, 
          message: 'episode_id, patient_id, bill_type, generated_by, hospital_id, and gross_amount are required' 
        });
      }

      // Generate bill number
      const lastBill = await Bill.findOne({ 
        order: [['bill_id', 'DESC']] 
      });
      const year = new Date().getFullYear();
      const nextNumber = lastBill ? parseInt(lastBill.bill_number.split('-')[2]) + 1 : 1;
      const bill_number = `BILL-${year}-${String(nextNumber).padStart(5, '0')}`;

      // Calculate amounts
      const disc_amount = discount_amount || 0;
      const taxable_amount = gross_amount - disc_amount;
      const tax_amt = tax_amount || 0;
      const net_amount = taxable_amount + tax_amt;
      const adv_adjusted = advance_adjusted || 0;
      const paid_amt = paid_amount || 0;
      const balance_amount = net_amount - adv_adjusted - paid_amt;
      
      // Determine payment status
      let payment_status = 'Unpaid';
      if (balance_amount <= 0) payment_status = 'Paid';
      else if (paid_amt > 0 || adv_adjusted > 0) payment_status = 'Partial';

      const bill = await Bill.create({
        bill_number,
        episode_id,
        patient_id,
        bill_type,
        generated_by,
        hospital_id,
        ...otherData,
        gross_amount,
        discount_amount: disc_amount,
        taxable_amount,
        tax_amount: tax_amt,
        net_amount,
        advance_adjusted: adv_adjusted,
        paid_amount: paid_amt,
        balance_amount,
        payment_status
      });

      const episode = await BillingEpisode.findByPk(episode_id);
      const patient = await Patient.findByPk(patient_id);
      const hospital = await Hospital.findByPk(hospital_id);
      const user = await User.findByPk(generated_by, { attributes: { exclude: ['password'] } });

      res.status(201).json({ 
        success: true, 
        message: 'Bill created successfully',
        data: {
          ...bill.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          generatedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const { payment_status, bill_type, patient_id } = req.query;
      const where = { is_active: true };
      
      if (payment_status) where.payment_status = payment_status;
      if (bill_type) where.bill_type = bill_type;
      if (patient_id) where.patient_id = patient_id;

      const bills = await Bill.findAll({ 
        where,
        order: [['bill_date', 'DESC']]
      });

      const billsWithDetails = await Promise.all(
        bills.map(async (bill) => {
          const episode = await BillingEpisode.findByPk(bill.episode_id);
          const patient = await Patient.findByPk(bill.patient_id);
          const hospital = await Hospital.findByPk(bill.hospital_id);
          const user = await User.findByPk(bill.generated_by, { attributes: { exclude: ['password'] } });
          
          return {
            ...bill.toJSON(),
            billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
            patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            generatedBy: user ? { id: user.id, username: user.username } : null
          };
        })
      );

      res.json({ success: true, data: billsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const bill = await Bill.findByPk(req.params.id);
      
      if (!bill) {
        return res.status(404).json({ success: false, message: 'Bill not found' });
      }

      const episode = await BillingEpisode.findByPk(bill.episode_id);
      const patient = await Patient.findByPk(bill.patient_id);
      const hospital = await Hospital.findByPk(bill.hospital_id);
      const user = await User.findByPk(bill.generated_by, { attributes: { exclude: ['password'] } });

      res.json({ 
        success: true, 
        data: {
          ...bill.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          generatedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { is_active, gross_amount, discount_amount, tax_amount, advance_adjusted, paid_amount, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await Bill.update(
          { is_active: false },
          { where: { bill_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Bill not found' });
        }
        const deactivatedBill = await Bill.findByPk(req.params.id);
        return res.json({ success: true, message: 'Bill deactivated successfully', data: deactivatedBill });
      }

      const existingBill = await Bill.findByPk(req.params.id);
      if (!existingBill) {
        return res.status(404).json({ success: false, message: 'Bill not found' });
      }

      const gross_amt = gross_amount !== undefined ? gross_amount : existingBill.gross_amount;
      const disc_amount = discount_amount !== undefined ? discount_amount : existingBill.discount_amount;
      const taxable_amount = gross_amt - disc_amount;
      const tax_amt = tax_amount !== undefined ? tax_amount : existingBill.tax_amount;
      const net_amount = taxable_amount + tax_amt;
      const adv_adjusted = advance_adjusted !== undefined ? advance_adjusted : existingBill.advance_adjusted;
      const paid_amt = paid_amount !== undefined ? paid_amount : existingBill.paid_amount;
      const balance_amount = net_amount - adv_adjusted - paid_amt;
      
      let payment_status = 'Unpaid';
      if (balance_amount <= 0) payment_status = 'Paid';
      else if (paid_amt > 0 || adv_adjusted > 0) payment_status = 'Partial';

      const [updated] = await Bill.update(
        { 
          ...updateData,
          gross_amount: gross_amt,
          discount_amount: disc_amount,
          taxable_amount,
          tax_amount: tax_amt,
          net_amount,
          advance_adjusted: adv_adjusted,
          paid_amount: paid_amt,
          balance_amount,
          payment_status,
          is_active: is_active !== undefined ? is_active : true 
        },
        { where: { bill_id: req.params.id } }
      );

      const updatedBill = await Bill.findByPk(req.params.id);
      const episode = await BillingEpisode.findByPk(updatedBill.episode_id);
      const patient = await Patient.findByPk(updatedBill.patient_id);
      const hospital = await Hospital.findByPk(updatedBill.hospital_id);
      const user = await User.findByPk(updatedBill.generated_by, { attributes: { exclude: ['password'] } });

      res.json({ 
        success: true, 
        data: {
          ...updatedBill.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          patient: patient ? { patient_id: patient.patient_id, first_name: patient.first_name, last_name: patient.last_name, uhid: patient.uhid } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          generatedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const deleted = await Bill.destroy({
        where: { bill_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Bill not found' });
      }

      res.json({ success: true, message: 'Bill permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = BillController;
