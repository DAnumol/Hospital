const { OtConsumablesUsed, OtBooking, InventoryItem, User } = require('../models');

class OtConsumablesUsedController {
  static async createOtConsumablesUsed(req, res) {
    try {
      if (!req.body.booking_id) {
        return res.status(400).json({
          success: false,
          message: 'Booking ID is required'
        });
      }
      if (!req.body.item_id) {
        return res.status(400).json({
          success: false,
          message: 'Item ID is required'
        });
      }

      const otConsumablesUsed = await OtConsumablesUsed.create(req.body);
      const otBooking = await OtBooking.findByPk(req.body.booking_id);
      const inventoryItem = await InventoryItem.findByPk(req.body.item_id);
      const recordedBy = await User.findByPk(req.body.recorded_by);
     
      res.status(201).json({
        success: true,
        data: {
          ...otConsumablesUsed.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          inventoryItem: inventoryItem ? { id: inventoryItem.id, name: inventoryItem.name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllOtConsumablesUsed(req, res) {
    try {
      const otConsumablesUsed = await OtConsumablesUsed.findAll();
     
      const consumablesWithDetails = await Promise.all(
        otConsumablesUsed.map(async (consumable) => {
          const otBooking = await OtBooking.findByPk(consumable.booking_id);
          const inventoryItem = await InventoryItem.findByPk(consumable.item_id);
          const recordedBy = await User.findByPk(consumable.recorded_by);
          return {
            ...consumable.toJSON(),
            otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
            inventoryItem: inventoryItem ? { id: inventoryItem.id, name: inventoryItem.name } : null,
            recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null
          };
        })
      );
     
      res.json({ success: true, data: consumablesWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getOtConsumablesUsedById(req, res) {
    try {
      const otConsumablesUsed = await OtConsumablesUsed.findByPk(req.params.id);
      if (!otConsumablesUsed) {
        return res.status(404).json({ success: false, message: 'OT consumables usage record not found' });
      }
     
      const otBooking = await OtBooking.findByPk(otConsumablesUsed.booking_id);
      const inventoryItem = await InventoryItem.findByPk(otConsumablesUsed.item_id);
      const recordedBy = await User.findByPk(otConsumablesUsed.recorded_by);
     
      res.json({
        success: true,
        data: {
          ...otConsumablesUsed.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          inventoryItem: inventoryItem ? { id: inventoryItem.id, name: inventoryItem.name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateOtConsumablesUsed(req, res) {
    try {
      const [updated] = await OtConsumablesUsed.update(req.body, {
        where: { usage_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'OT consumables usage record not found' });
      }
      const updatedConsumable = await OtConsumablesUsed.findByPk(req.params.id);
      const otBooking = await OtBooking.findByPk(updatedConsumable.booking_id);
      const inventoryItem = await InventoryItem.findByPk(updatedConsumable.item_id);
      const recordedBy = await User.findByPk(updatedConsumable.recorded_by);
     
      res.json({
        success: true,
        data: {
          ...updatedConsumable.toJSON(),
          otBooking: otBooking ? { booking_id: otBooking.booking_id, surgery_name: otBooking.surgery_name } : null,
          inventoryItem: inventoryItem ? { id: inventoryItem.id, name: inventoryItem.name } : null,
          recordedBy: recordedBy ? { id: recordedBy.id, name: recordedBy.name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteOtConsumablesUsed(req, res) {
    try {
      const deleted = await OtConsumablesUsed.destroy({
        where: { usage_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'OT consumables usage record not found' });
      }
      res.json({ success: true, message: 'OT consumables usage record deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = OtConsumablesUsedController;