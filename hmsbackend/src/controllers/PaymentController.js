const { Payment, Bill, Hospital, User } = require('../models');

class PaymentController {
  static async create(req, res) {
    try {
      const { payment_type, payment_mode, amount_paid, received_by, hospital_id, ...otherData } = req.body;
      
      if (!payment_type || !payment_mode || !amount_paid || !received_by || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'payment_type, payment_mode, amount_paid, received_by, and hospital_id are required' 
        });
      }

      // Generate receipt number
      const lastPayment = await Payment.findOne({ 
        order: [['payment_id', 'DESC']] 
      });
      const year = new Date().getFullYear();
      const nextNumber = lastPayment ? parseInt(lastPayment.receipt_number.split('-')[2]) + 1 : 1;
      const receipt_number = `RCPT-${year}-${String(nextNumber).padStart(5, '0')}`;

      const payment = await Payment.create({
        payment_type,
        payment_mode,
        amount_paid,
        received_by,
        hospital_id,
        ...otherData,
        receipt_number
      });

      const bill = payment.bill_id ? await Bill.findByPk(payment.bill_id) : null;
      const hospital = await Hospital.findByPk(hospital_id);
      const user = await User.findByPk(received_by, { attributes: { exclude: ['password'] } });

      res.status(201).json({ 
        success: true, 
        message: 'Payment created successfully',
        data: {
          ...payment.toJSON(),
          bill: bill ? { bill_id: bill.bill_id, bill_number: bill.bill_number, net_amount: bill.net_amount, balance_amount: bill.balance_amount } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          receivedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const { payment_type, payment_mode, bill_id } = req.query;
      const where = { is_active: true };
      
      if (payment_type) where.payment_type = payment_type;
      if (payment_mode) where.payment_mode = payment_mode;
      if (bill_id) where.bill_id = bill_id;

      const payments = await Payment.findAll({ 
        where,
        order: [['payment_date', 'DESC']]
      });

      const paymentsWithDetails = await Promise.all(
        payments.map(async (payment) => {
          const bill = payment.bill_id ? await Bill.findByPk(payment.bill_id) : null;
          const hospital = await Hospital.findByPk(payment.hospital_id);
          const user = await User.findByPk(payment.received_by, { attributes: { exclude: ['password'] } });
          
          return {
            ...payment.toJSON(),
            bill: bill ? { bill_id: bill.bill_id, bill_number: bill.bill_number, net_amount: bill.net_amount, balance_amount: bill.balance_amount } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
            receivedBy: user ? { id: user.id, username: user.username } : null
          };
        })
      );

      res.json({ success: true, data: paymentsWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const payment = await Payment.findByPk(req.params.id);
      
      if (!payment) {
        return res.status(404).json({ success: false, message: 'Payment not found' });
      }

      const bill = payment.bill_id ? await Bill.findByPk(payment.bill_id) : null;
      const hospital = await Hospital.findByPk(payment.hospital_id);
      const user = await User.findByPk(payment.received_by, { attributes: { exclude: ['password'] } });

      res.json({ 
        success: true, 
        data: {
          ...payment.toJSON(),
          bill: bill ? { bill_id: bill.bill_id, bill_number: bill.bill_number, net_amount: bill.net_amount, balance_amount: bill.balance_amount } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          receivedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { is_active, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await Payment.update(
          { is_active: false },
          { where: { payment_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Payment not found' });
        }
        const deactivatedPayment = await Payment.findByPk(req.params.id);
        return res.json({ success: true, message: 'Payment deactivated successfully', data: deactivatedPayment });
      }

      const [updated] = await Payment.update(
        { ...updateData, is_active: is_active !== undefined ? is_active : true },
        { where: { payment_id: req.params.id } }
      );

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Payment not found' });
      }

      const updatedPayment = await Payment.findByPk(req.params.id);
      const bill = updatedPayment.bill_id ? await Bill.findByPk(updatedPayment.bill_id) : null;
      const hospital = await Hospital.findByPk(updatedPayment.hospital_id);
      const user = await User.findByPk(updatedPayment.received_by, { attributes: { exclude: ['password'] } });

      res.json({ 
        success: true, 
        data: {
          ...updatedPayment.toJSON(),
          bill: bill ? { bill_id: bill.bill_id, bill_number: bill.bill_number, net_amount: bill.net_amount, balance_amount: bill.balance_amount } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null,
          receivedBy: user ? { id: user.id, username: user.username } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const deleted = await Payment.destroy({
        where: { payment_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Payment not found' });
      }

      res.json({ success: true, message: 'Payment permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = PaymentController;
