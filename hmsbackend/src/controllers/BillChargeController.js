const { BillCharge, BillingEpisode, Hospital } = require('../models');

class BillChargeController {
  static async create(req, res) {
    try {
      const { episode_id, service_type, rate, quantity, hospital_id, discount_percent, gst_percent, ...otherData } = req.body;
      
      if (!episode_id || !service_type || !rate || !hospital_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'episode_id, service_type, rate, and hospital_id are required' 
        });
      }

      const qty = quantity || 1;
      const amount = qty * rate;
      const disc_percent = discount_percent || 0;
      const discount_amount = (amount * disc_percent) / 100;
      const taxable_amount = amount - discount_amount;
      const gst_pct = gst_percent || 0;
      const gst_amount = (taxable_amount * gst_pct) / 100;
      const net_amount = taxable_amount + gst_amount;

      const billCharge = await BillCharge.create({
        episode_id,
        service_type,
        rate,
        hospital_id,
        ...otherData,
        quantity: qty,
        amount,
        discount_percent: disc_percent,
        discount_amount,
        taxable_amount,
        gst_percent: gst_pct,
        gst_amount,
        net_amount
      });

      const episode = await BillingEpisode.findByPk(episode_id);
      const hospital = await Hospital.findByPk(hospital_id);

      res.status(201).json({ 
        success: true, 
        message: 'Bill charge created successfully',
        data: {
          ...billCharge.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const { episode_id, service_type } = req.query;
      const where = { is_active: true };
      
      if (episode_id) where.episode_id = episode_id;
      if (service_type) where.service_type = service_type;

      const charges = await BillCharge.findAll({ 
        where,
        order: [['charge_date', 'DESC']]
      });

      const chargesWithDetails = await Promise.all(
        charges.map(async (charge) => {
          const episode = await BillingEpisode.findByPk(charge.episode_id);
          const hospital = await Hospital.findByPk(charge.hospital_id);
          
          return {
            ...charge.toJSON(),
            billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
            hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
          };
        })
      );

      res.json({ success: true, data: chargesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const billCharge = await BillCharge.findByPk(req.params.id);
      
      if (!billCharge) {
        return res.status(404).json({ success: false, message: 'Bill charge not found' });
      }

      const episode = await BillingEpisode.findByPk(billCharge.episode_id);
      const hospital = await Hospital.findByPk(billCharge.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...billCharge.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { is_active, quantity, rate, discount_percent, gst_percent, ...updateData } = req.body;

      if (is_active === 0 || is_active === false) {
        const [updated] = await BillCharge.update(
          { is_active: false },
          { where: { charge_id: req.params.id } }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Bill charge not found' });
        }
        const deactivatedCharge = await BillCharge.findByPk(req.params.id);
        return res.json({ success: true, message: 'Bill charge deactivated successfully', data: deactivatedCharge });
      }

      const existingCharge = await BillCharge.findByPk(req.params.id);
      if (!existingCharge) {
        return res.status(404).json({ success: false, message: 'Bill charge not found' });
      }

      const qty = quantity !== undefined ? quantity : existingCharge.quantity;
      const rateValue = rate !== undefined ? rate : existingCharge.rate;
      const amount = qty * rateValue;
      const disc_percent = discount_percent !== undefined ? discount_percent : existingCharge.discount_percent;
      const discount_amount = (amount * disc_percent) / 100;
      const taxable_amount = amount - discount_amount;
      const gst_pct = gst_percent !== undefined ? gst_percent : existingCharge.gst_percent;
      const gst_amount = (taxable_amount * gst_pct) / 100;
      const net_amount = taxable_amount + gst_amount;

      const [updated] = await BillCharge.update(
        { 
          ...updateData, 
          quantity: qty,
          rate: rateValue,
          amount,
          discount_percent: disc_percent,
          discount_amount,
          taxable_amount,
          gst_percent: gst_pct,
          gst_amount,
          net_amount,
          is_active: is_active !== undefined ? is_active : true 
        },
        { where: { charge_id: req.params.id } }
      );

      const updatedCharge = await BillCharge.findByPk(req.params.id);
      const episode = await BillingEpisode.findByPk(updatedCharge.episode_id);
      const hospital = await Hospital.findByPk(updatedCharge.hospital_id);

      res.json({ 
        success: true, 
        data: {
          ...updatedCharge.toJSON(),
          billingEpisode: episode ? { episode_id: episode.episode_id, episode_type: episode.episode_type, status: episode.status } : null,
          hospital: hospital ? { id: hospital.id, hospitalName: hospital.hospitalName } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const deleted = await BillCharge.destroy({
        where: { charge_id: req.params.id }
      });

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Bill charge not found' });
      }

      res.json({ success: true, message: 'Bill charge permanently deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = BillChargeController;
